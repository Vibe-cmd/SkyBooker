import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navigation from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SeatSelection from "@/components/seat-selection";
import PaymentForm from "@/components/payment-form";
import BookingConfirmation from "@/components/booking-confirmation";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { currentUser } from "@/lib/types";
import type { FlightWithDetails, InsertBooking, InsertPassenger, InsertPayment } from "@shared/schema";

const passengerSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(1, "Phone number is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
});

type PassengerForm = z.infer<typeof passengerSchema>;

export default function BookingFlow() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const flightId = params.flightId as string;

  const [currentStep, setCurrentStep] = useState(1);
  const [passengers, setPassengers] = useState<PassengerForm[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [bookingConfirmation, setBookingConfirmation] = useState<any>(null);

  const form = useForm<PassengerForm>({
    resolver: zodResolver(passengerSchema),
    defaultValues: {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@email.com",
      phone: "+1 (555) 123-4567",
      dateOfBirth: "1990-05-15",
    },
  });

  const { data: flight, isLoading } = useQuery<FlightWithDetails>({
    queryKey: ["/api/flights", flightId],
    enabled: !!flightId,
  });

  const bookingMutation = useMutation({
    mutationFn: async (bookingData: {
      booking: InsertBooking;
      passengers: InsertPassenger[];
      payment: InsertPayment;
    }) => {
      const response = await apiRequest("POST", "/api/bookings", bookingData);
      return response.json();
    },
    onSuccess: (data) => {
      setBookingConfirmation(data);
      setCurrentStep(4);
      queryClient.invalidateQueries({ queryKey: ["/api/flights"] });
    },
    onError: (error: any) => {
      toast({
        title: "Booking Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const steps = [
    { step: 1, title: "Passenger Details", completed: currentStep > 1 },
    { step: 2, title: "Seat Selection", completed: currentStep > 2 },
    { step: 3, title: "Payment", completed: currentStep > 3 },
  ];

  const handlePassengerSubmit = (data: PassengerForm) => {
    setPassengers([data]); // For now, handling single passenger
    setCurrentStep(2);
  };

  const handleSeatsSelected = (seats: string[]) => {
    setSelectedSeats(seats);
  };

  const handleSeatContinue = () => {
    if (selectedSeats.length === 0) {
      toast({
        title: "Select Seats",
        description: "Please select seats before continuing",
        variant: "destructive",
      });
      return;
    }
    setCurrentStep(3);
  };

  const handlePayment = (paymentData: any) => {
    if (!flight || passengers.length === 0) return;

    const totalAmount = parseFloat(flight.price) * passengers.length + 
                       (selectedSeats.some(seat => seat.startsWith("12")) ? 60 : 0) + 
                       120; // taxes

    const booking: InsertBooking = {
      userId: currentUser.id,
      flightId: flight.id,
      totalAmount: totalAmount.toString(),
      passengerCount: passengers.length,
    };

    const bookingPassengers: InsertPassenger[] = passengers.map((passenger, index) => ({
      ...passenger,
      bookingId: "", // Will be set by backend
      dateOfBirth: new Date(passenger.dateOfBirth),
      seatNumber: selectedSeats[index] || "",
    }));

    const payment: InsertPayment = {
      bookingId: "", // Will be set by backend
      amount: totalAmount.toString(),
      paymentMethod: "card",
      paymentDetails: {
        cardNumber: paymentData.cardNumber.replace(/\s/g, ''),
        cardholderName: paymentData.cardholderName,
      },
    };

    bookingMutation.mutate({ booking, passengers: bookingPassengers, payment });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="text-muted-foreground">Loading flight details...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!flight) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="text-destructive">Flight not found</div>
            <Button onClick={() => setLocation("/")} className="mt-4">
              Back to Search
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 4 && bookingConfirmation) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <BookingConfirmation
          bookingReference={bookingConfirmation.bookingReference}
          flightNumber={flight.flightNumber}
          route={`${flight.departureAirport.code} → ${flight.arrivalAirport.code}`}
          date={new Date(flight.departureTime).toLocaleDateString()}
          seats={selectedSeats.join(", ")}
          userEmail={currentUser.email}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Complete Your Booking</h2>
            <div className="flex justify-center items-center space-x-4 text-sm">
              {steps.map((step, index) => (
                <div key={step.step} className="flex items-center">
                  <div className="flex items-center space-x-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      currentStep >= step.step 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {step.step}
                    </div>
                    <span className={currentStep >= step.step ? "font-medium" : "text-muted-foreground"}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-8 border-t border-border ml-4" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Flight Summary */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg" data-testid="text-booking-flight">
                    {flight.airline.name} {flight.flightNumber}
                  </h3>
                  <div className="text-muted-foreground">
                    {flight.departureAirport.city} ({flight.departureAirport.code}) → {flight.arrivalAirport.city} ({flight.arrivalAirport.code})
                  </div>
                  <div className="text-muted-foreground">
                    {new Date(flight.departureTime).toLocaleDateString()} at {new Date(flight.departureTime).toLocaleTimeString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">${flight.price}</div>
                  <div className="text-sm text-muted-foreground">per person</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 1: Passenger Information */}
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Passenger Information</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handlePassengerSubmit)}>
                    <div className="space-y-6">
                      <h4 className="font-medium">Passenger 1 (Adult)</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter first name" 
                                  data-testid="input-passenger-first-name"
                                  {...field} 
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Enter last name" 
                                  data-testid="input-passenger-last-name"
                                  {...field} 
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="dateOfBirth"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Date of Birth</FormLabel>
                              <FormControl>
                                <Input 
                                  type="date" 
                                  data-testid="input-passenger-dob"
                                  {...field} 
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input 
                                  type="email" 
                                  placeholder="Enter email address" 
                                  data-testid="input-passenger-email"
                                  {...field} 
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input 
                                  type="tel" 
                                  placeholder="Enter phone number" 
                                  data-testid="input-passenger-phone"
                                  {...field} 
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-4 mt-8">
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setLocation("/")}
                        data-testid="button-passenger-back"
                      >
                        Back
                      </Button>
                      <Button 
                        type="submit"
                        data-testid="button-passenger-continue"
                      >
                        Continue to Seat Selection
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Seat Selection */}
          {currentStep === 2 && (
            <SeatSelection
              passengerCount={1}
              onSeatsSelected={handleSeatsSelected}
              onBack={() => setCurrentStep(1)}
              onContinue={handleSeatContinue}
            />
          )}

          {/* Step 3: Payment */}
          {currentStep === 3 && (
            <PaymentForm
              totalAmount={1020}
              currency="$"
              onBack={() => setCurrentStep(2)}
              onPayment={handlePayment}
            />
          )}
        </div>
      </section>
    </div>
  );
}
