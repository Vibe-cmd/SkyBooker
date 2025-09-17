import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import FlightSearchForm from "@/components/flight-search-form";
import FlightCard from "@/components/flight-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiRequest } from "@/lib/queryClient";
import type { FlightSearch, FlightWithDetails } from "@shared/schema";

export default function FlightSearch() {
  const [searchParams, setSearchParams] = useState<FlightSearch | null>(null);
  const [priceRange, setPriceRange] = useState([800]);

  const { data: flights, isLoading, error } = useQuery({
    queryKey: ["/api/flights/search", searchParams],
    enabled: !!searchParams,
    queryFn: async () => {
      if (!searchParams) return [];
      const response = await apiRequest("POST", "/api/flights/search", searchParams);
      return response.json();
    },
  });

  const handleSearch = async (data: FlightSearch) => {
    setSearchParams(data);
  };

  // Mock flight data for demo
  const mockFlights: FlightWithDetails[] = [
    {
      id: "flight-1",
      flightNumber: "AA 1234",
      airlineId: "airline-1",
      departureAirportId: "airport-1",
      arrivalAirportId: "airport-2",
      departureTime: new Date("2024-03-15T08:30:00"),
      arrivalTime: new Date("2024-03-15T11:45:00"),
      duration: 375, // 6h 15m
      price: "420",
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
        code: "JFK",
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
    {
      id: "flight-2",
      flightNumber: "DL 5678",
      airlineId: "airline-2",
      departureAirportId: "airport-1",
      arrivalAirportId: "airport-2",
      departureTime: new Date("2024-03-15T10:15:00"),
      arrivalTime: new Date("2024-03-15T13:00:00"),
      duration: 345, // 5h 45m
      price: "380",
      currency: "USD",
      availableSeats: 32,
      totalSeats: 160,
      aircraft: "Airbus A320",
      status: "scheduled",
      createdAt: new Date(),
      airline: {
        id: "airline-2",
        name: "Delta Airlines",
        code: "DL",
        logo: null,
      },
      departureAirport: {
        id: "airport-1",
        name: "John F. Kennedy International Airport",
        code: "JFK",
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
  ];

  const displayFlights = flights || [];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Search Form */}
          <div className="mb-8">
            <FlightSearchForm onSearch={handleSearch} />
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className="lg:w-1/4">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Filter Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Price Range */}
                  <div>
                    <h4 className="font-medium mb-3">Price Range</h4>
                    <div className="space-y-2">
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={2000}
                        min={100}
                        step={50}
                        className="w-full"
                        data-testid="slider-price-range"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>$100</span>
                        <span data-testid="text-price-max">${priceRange[0]}</span>
                        <span>$2000</span>
                      </div>
                    </div>
                  </div>

                  {/* Airlines */}
                  <div>
                    <h4 className="font-medium mb-3">Airlines</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="american" defaultChecked data-testid="checkbox-american" />
                        <Label htmlFor="american" className="text-sm cursor-pointer flex-1">
                          American Airlines
                        </Label>
                        <span className="text-xs text-muted-foreground">$420</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="delta" data-testid="checkbox-delta" />
                        <Label htmlFor="delta" className="text-sm cursor-pointer flex-1">
                          Delta Airlines
                        </Label>
                        <span className="text-xs text-muted-foreground">$380</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="united" data-testid="checkbox-united" />
                        <Label htmlFor="united" className="text-sm cursor-pointer flex-1">
                          United Airlines
                        </Label>
                        <span className="text-xs text-muted-foreground">$450</span>
                      </div>
                    </div>
                  </div>

                  {/* Stops */}
                  <div>
                    <h4 className="font-medium mb-3">Stops</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="nonstop" defaultChecked data-testid="checkbox-nonstop" />
                        <Label htmlFor="nonstop" className="text-sm cursor-pointer">
                          Non-stop
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="onestop" data-testid="checkbox-onestop" />
                        <Label htmlFor="onestop" className="text-sm cursor-pointer">
                          1 stop
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="twostops" data-testid="checkbox-twostops" />
                        <Label htmlFor="twostops" className="text-sm cursor-pointer">
                          2+ stops
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Departure Time */}
                  <div>
                    <h4 className="font-medium mb-3">Departure Time</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="text-xs h-auto p-2" data-testid="button-morning">
                        Morning<br />
                        <span className="text-muted-foreground">6AM-12PM</span>
                      </Button>
                      <Button variant="default" size="sm" className="text-xs h-auto p-2" data-testid="button-afternoon">
                        Afternoon<br />
                        <span className="text-muted-foreground">12PM-6PM</span>
                      </Button>
                      <Button variant="outline" size="sm" className="text-xs h-auto p-2" data-testid="button-evening">
                        Evening<br />
                        <span className="text-muted-foreground">6PM-12AM</span>
                      </Button>
                      <Button variant="outline" size="sm" className="text-xs h-auto p-2" data-testid="button-night">
                        Night<br />
                        <span className="text-muted-foreground">12AM-6AM</span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Flight Results */}
            <div className="lg:w-3/4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Available Flights</h2>
                <div className="flex items-center space-x-4">
                  <span className="text-muted-foreground" data-testid="text-results-count">
                    {displayFlights.length} flights found
                  </span>
                  <Select defaultValue="price">
                    <SelectTrigger className="w-48" data-testid="select-sort">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="price">Sort by Price</SelectItem>
                      <SelectItem value="duration">Sort by Duration</SelectItem>
                      <SelectItem value="departure">Sort by Departure Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Flight Cards */}
              <div className="space-y-4 mb-8">
                {isLoading ? (
                  <div className="text-center py-8">
                    <div className="text-muted-foreground">Searching flights...</div>
                  </div>
                ) : (
                  displayFlights.map((flight) => (
                    <FlightCard key={flight.id} flight={flight} />
                  ))
                )}
              </div>

              {/* Pagination */}
              <div className="flex justify-center items-center space-x-4">
                <Button variant="outline" disabled data-testid="button-previous-page">
                  Previous
                </Button>
                <div className="flex space-x-2">
                  <Button variant="default" size="sm" data-testid="button-page-1">1</Button>
                  <Button variant="outline" size="sm" data-testid="button-page-2">2</Button>
                  <Button variant="outline" size="sm" data-testid="button-page-3">3</Button>
                </div>
                <Button variant="outline" data-testid="button-next-page">
                  Next
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
