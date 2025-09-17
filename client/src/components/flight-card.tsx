import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plane } from "lucide-react";
import { useLocation } from "wouter";
import type { FlightWithDetails } from "@shared/schema";

interface FlightCardProps {
  flight: FlightWithDetails;
}

export default function FlightCard({ flight }: FlightCardProps) {
  const [, setLocation] = useLocation();

  const formatTime = (dateTime: Date) => {
    return new Date(dateTime).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleSelectFlight = () => {
    setLocation(`/booking/${flight.id}`);
  };

  return (
    <Card className="hover:shadow-xl transition-shadow" data-testid={`card-flight-${flight.id}`}>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div className="flex items-center space-x-6 mb-4 md:mb-0">
            <img 
              src="https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=60&h=40&fit=crop" 
              alt={`${flight.airline.name} logo`} 
              className="w-12 h-8 object-contain"
              data-testid={`img-airline-${flight.id}`}
            />
            <div>
              <div className="font-semibold text-lg" data-testid={`text-airline-${flight.id}`}>
                {flight.airline.name}
              </div>
              <div className="text-sm text-muted-foreground" data-testid={`text-flight-number-${flight.id}`}>
                {flight.flightNumber}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-8 flex-1 justify-center">
            <div className="text-center">
              <div className="text-xl font-bold" data-testid={`text-departure-time-${flight.id}`}>
                {formatTime(flight.departureTime)}
              </div>
              <div className="text-sm text-muted-foreground" data-testid={`text-departure-code-${flight.id}`}>
                {flight.departureAirport.code}
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <span className="text-sm" data-testid={`text-duration-${flight.id}`}>
                  {formatDuration(flight.duration)}
                </span>
                <div className="flex-1 border-t border-dashed border-muted-foreground/30 relative">
                  <Plane className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primary bg-background px-1 h-4 w-4" />
                </div>
                <span className="text-sm" data-testid={`text-stops-${flight.id}`}>
                  Non-stop
                </span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold" data-testid={`text-arrival-time-${flight.id}`}>
                {formatTime(flight.arrivalTime)}
              </div>
              <div className="text-sm text-muted-foreground" data-testid={`text-arrival-code-${flight.id}`}>
                {flight.arrivalAirport.code}
              </div>
            </div>
          </div>
          
          <div className="text-center mt-4 md:mt-0">
            <div className="text-2xl font-bold text-primary" data-testid={`text-price-${flight.id}`}>
              ${flight.price}
            </div>
            <div className="text-xs text-muted-foreground">per person</div>
            <Button 
              onClick={handleSelectFlight}
              className="mt-2 bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              data-testid={`button-select-flight-${flight.id}`}
            >
              Select Flight
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
