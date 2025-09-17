import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Edit, X, Mail, Star, Receipt, RotateCcw } from "lucide-react";
import { currentUser } from "@/lib/types";
import type { BookingWithDetails } from "@shared/schema";

export default function MyBookings() {
  // Mock data since we don't have user authentication system
  const mockBookings: BookingWithDetails[] = [
    {
      id: "booking-1",
      bookingReference: "SKY789XY2",
      userId: currentUser.id,
      flightId: "flight-1",
      status: "confirmed",
      totalAmount: "1020.00",
      currency: "USD",
      passengerCount: 2,
      createdAt: new Date("2024-03-10"),
      flight: {
        id: "flight-1",
        flightNumber: "AA 1234",
        airlineId: "airline-1",
        departureAirportId: "airport-1",
        arrivalAirportId: "airport-2",
        departureTime: new Date("2024-03-15T08:30:00"),
        arrivalTime: new Date("2024-03-15T11:45:00"),
        duration: 375,
        price: "420.00",
        currency: "USD",
        availableSeats: 45,
        totalSeats: 180,
        aircraft: "Boeing 737",
        status: "scheduled",
        createdAt: new Date(),
        airline: {
          id: "airline-1",
          name: "American Airlines",
          code: "AA",
          logo: null,
        },
        departureAirport: {
          id: "airport-1",
          name: "John F. Kennedy International Airport",
          code: "NYC",
          city: "New York",
          country: "USA",
        },
        arrivalAirport: {
          id: "airport-2",
          name: "Los Angeles International Airport",
          code: "LAX",
          city: "Los Angeles",
          country: "USA",
        },
      },
      passengers: [
        {
          id: "passenger-1",
          bookingId: "booking-1",
          firstName: "John",
          lastName: "Doe",
          email: "john.doe@email.com",
          phone: "+1 (555) 123-4567",
          dateOfBirth: new Date("1990-05-15"),
          seatNumber: "10C",
          seatClass: "economy",
        },
        {
          id: "passenger-2",
          bookingId: "booking-1",
          firstName: "Jane",
          lastName: "Doe",
          email: "jane.doe@email.com",
          phone: "+1 (555) 123-4568",
          dateOfBirth: new Date("1992-08-20"),
          seatNumber: "10D",
          seatClass: "economy",
        },
      ],
      payment: {
        id: "payment-1",
        bookingId: "booking-1",
        amount: "1020.00",
        currency: "USD",
        paymentMethod: "card",
        status: "completed",
        transactionId: "txn_abc123",
        paymentDetails: {},
        createdAt: new Date(),
      },
    },
    {
      id: "booking-2",
      bookingReference: "SKY456AB9",
      userId: currentUser.id,
      flightId: "flight-2",
      status: "completed",
      totalAmount: "890.00",
      currency: "USD",
      passengerCount: 1,
      createdAt: new Date("2024-02-01"),
      flight: {
        id: "flight-2",
        flightNumber: "DL 5678",
        airlineId: "airline-2",
        departureAirportId: "airport-2",
        arrivalAirportId: "airport-1",
        departureTime: new Date("2024-02-10T14:15:00"),
        arrivalTime: new Date("2024-02-10T22:30:00"),
        duration: 495,
        price: "750.00",
        currency: "USD",
        availableSeats: 32,
        totalSeats: 160,
        aircraft: "Airbus A320",
        status: "completed",
        createdAt: new Date(),
        airline: {
          id: "airline-2",
          name: "Delta Airlines",
          code: "DL",
          logo: null,
        },
        departureAirport: {
          id: "airport-2",
          name: "Los Angeles International Airport",
          code: "LAX",
          city: "Los Angeles",
          country: "USA",
        },
        arrivalAirport: {
          id: "airport-1",
          name: "John F. Kennedy International Airport",
          code: "NYC",
          city: "New York",
          country: "USA",
        },
      },
      passengers: [
        {
          id: "passenger-3",
          bookingId: "booking-2",
          firstName: "John",
          lastName: "Doe",
          email: "john.doe@email.com",
          phone: "+1 (555) 123-4567",
          dateOfBirth: new Date("1990-05-15"),
          seatNumber: "15A",
          seatClass: "economy",
        },
      ],
      payment: {
        id: "payment-2",
        bookingId: "booking-2",
        amount: "890.00",
        currency: "USD",
        paymentMethod: "card",
        status: "completed",
        transactionId: "txn_def456",
        paymentDetails: {},
        createdAt: new Date(),
      },
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-green-100 text-green-800" data-testid={`badge-status-confirmed`}>Confirmed</Badge>;
      case "completed":
        return <Badge variant="secondary" data-testid={`badge-status-completed`}>Completed</Badge>;
      case "cancelled":
        return <Badge variant="destructive" data-testid={`badge-status-cancelled`}>Cancelled</Badge>;
      default:
        return <Badge variant="outline" data-testid={`badge-status-${status}`}>{status}</Badge>;
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">My Bookings</h2>
            <Button 
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              data-testid="button-book-new-flight"
            >
              Book New Flight
            </Button>
          </div>

          <div className="space-y-6">
            {mockBookings.map((booking) => (
              <Card key={booking.id} className="shadow-lg border border-border" data-testid={`card-booking-${booking.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-semibold text-lg" data-testid={`text-route-${booking.id}`}>
                          {booking.flight.departureAirport.code} → {booking.flight.arrivalAirport.code}
                        </span>
                        {getStatusBadge(booking.status)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <span data-testid={`text-booking-reference-${booking.id}`}>
                          Booking Reference: {booking.bookingReference}
                        </span>
                      </div>
                    </div>
                    <div className="text-right mt-4 md:mt-0">
                      <div className="text-lg font-semibold" data-testid={`text-total-amount-${booking.id}`}>
                        ${booking.totalAmount}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-booking-date-${booking.id}`}>
                        Booked on {formatDate(booking.createdAt)}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Flight</div>
                      <div className="font-medium" data-testid={`text-flight-details-${booking.id}`}>
                        {booking.flight.airline.name} {booking.flight.flightNumber}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-flight-datetime-${booking.id}`}>
                        {formatDate(booking.flight.departureTime)} at {formatTime(booking.flight.departureTime)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Passengers</div>
                      <div className="font-medium" data-testid={`text-passenger-count-${booking.id}`}>
                        {booking.passengerCount} {booking.passengerCount === 1 ? "Adult" : "Adults"}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-passenger-names-${booking.id}`}>
                        {booking.passengers.map(p => `${p.firstName} ${p.lastName}`).join(", ")}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Seats</div>
                      <div className="font-medium" data-testid={`text-seat-numbers-${booking.id}`}>
                        {booking.passengers.map(p => p.seatNumber).join(", ")}
                      </div>
                      <div className="text-sm text-muted-foreground">Economy Class</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {booking.status === "confirmed" ? (
                      <>
                        <Button size="sm" className="text-sm" data-testid={`button-boarding-pass-${booking.id}`}>
                          <Download className="mr-2 h-4 w-4" />
                          Boarding Pass
                        </Button>
                        <Button variant="outline" size="sm" className="text-sm" data-testid={`button-modify-booking-${booking.id}`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Modify Booking
                        </Button>
                        <Button variant="outline" size="sm" className="text-sm" data-testid={`button-cancel-flight-${booking.id}`}>
                          <X className="mr-2 h-4 w-4" />
                          Cancel Flight
                        </Button>
                        <Button variant="outline" size="sm" className="text-sm" data-testid={`button-resend-email-${booking.id}`}>
                          <Mail className="mr-2 h-4 w-4" />
                          Resend Email
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="outline" size="sm" className="text-sm" data-testid={`button-rate-flight-${booking.id}`}>
                          <Star className="mr-2 h-4 w-4" />
                          Rate Flight
                        </Button>
                        <Button variant="outline" size="sm" className="text-sm" data-testid={`button-view-receipt-${booking.id}`}>
                          <Receipt className="mr-2 h-4 w-4" />
                          View Receipt
                        </Button>
                        <Button variant="outline" size="sm" className="text-sm" data-testid={`button-book-again-${booking.id}`}>
                          <RotateCcw className="mr-2 h-4 w-4" />
                          Book Again
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {mockBookings.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="text-muted-foreground mb-4">
                  You haven't made any bookings yet.
                </div>
                <Button>Book Your First Flight</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
