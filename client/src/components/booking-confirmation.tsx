import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Download, Eye } from "lucide-react";
import { useLocation } from "wouter";

interface BookingConfirmationProps {
  bookingReference: string;
  flightNumber: string;
  route: string;
  date: string;
  seats: string;
  userEmail: string;
}

export default function BookingConfirmation({
  bookingReference,
  flightNumber,
  route,
  date,
  seats,
  userEmail,
}: BookingConfirmationProps) {
  const [, setLocation] = useLocation();

  const handleViewBookings = () => {
    setLocation("/bookings");
  };

  return (
    <section className="py-16 px-4 bg-green-50 dark:bg-green-900/20">
      <div className="max-w-2xl mx-auto text-center">
        <Card>
          <CardContent className="p-8">
            <div className="mb-6">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="text-white text-2xl h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold text-green-800 dark:text-green-400 mb-2">
                Booking Confirmed!
              </h2>
              <p className="text-muted-foreground">Your flight has been successfully booked</p>
            </div>

            <div className="bg-muted/30 rounded-lg p-6 mb-6">
              <div className="text-center mb-4">
                <div className="text-sm text-muted-foreground">Booking Reference</div>
                <div className="text-2xl font-bold text-primary" data-testid="text-booking-reference">
                  {bookingReference}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Flight</div>
                  <div className="font-semibold" data-testid="text-confirmation-flight">
                    {flightNumber}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Route</div>
                  <div className="font-semibold" data-testid="text-confirmation-route">
                    {route}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Date</div>
                  <div className="font-semibold" data-testid="text-confirmation-date">
                    {date}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Seats</div>
                  <div className="font-semibold" data-testid="text-confirmation-seats">
                    {seats}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Button 
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                data-testid="button-download-boarding-pass"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Boarding Pass
              </Button>
              <Button 
                variant="outline"
                onClick={handleViewBookings}
                className="w-full border border-input py-3 rounded-lg font-semibold hover:bg-accent transition-colors"
                data-testid="button-view-bookings"
              >
                <Eye className="mr-2 h-5 w-5" />
                View My Bookings
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground mt-6">
              A confirmation email has been sent to{" "}
              <span data-testid="text-user-email">{userEmail}</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
