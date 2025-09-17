import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  Ticket, 
  Plane, 
  DollarSign, 
  TrendingUp, 
  Plus, 
  Edit, 
  Trash2,
  User,
  ArrowRight
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { FlightWithDetails, BookingWithDetails } from "@shared/schema";

export default function AdminDashboard() {
  const { toast } = useToast();
  const [isAddFlightOpen, setIsAddFlightOpen] = useState(false);

  // Mock data for demo - in real app, these would come from API
  const mockStats = {
    totalBookings: 1247,
    activeFlights: 86,
    revenue: "524790",
    occupancyRate: 84,
  };

  const mockFlights: FlightWithDetails[] = [
    {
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
    {
      id: "flight-2",
      flightNumber: "DL 5678",
      airlineId: "airline-2",
      departureAirportId: "airport-2",
      arrivalAirportId: "airport-1",
      departureTime: new Date("2024-03-16T14:15:00"),
      arrivalTime: new Date("2024-03-16T22:30:00"),
      duration: 495,
      price: "380.00",
      currency: "USD",
      availableSeats: 32,
      totalSeats: 160,
      aircraft: "Airbus A320",
      status: "delayed",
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
  ];

  const mockRecentBookings = [
    {
      id: "booking-1",
      customerName: "John Doe",
      bookingRef: "SKY789XY2",
      route: "NYC → LAX",
      amount: "$1,020.00",
      status: "confirmed",
      bookingTime: "2 hours ago",
    },
    {
      id: "booking-2",
      customerName: "Sarah Johnson",
      bookingRef: "SKY456MN8",
      route: "LAX → NYC",
      amount: "$850.00",
      status: "pending",
      bookingTime: "5 hours ago",
    },
  ];

  const deleteFlight = useMutation({
    mutationFn: async (flightId: string) => {
      await apiRequest("DELETE", `/api/flights/${flightId}`);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Flight deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/flights"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Badge className="bg-green-100 text-green-800">On Time</Badge>;
      case "delayed":
        return <Badge className="bg-yellow-100 text-yellow-800">Delayed</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getBookingStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-green-100 text-green-800">Confirmed</Badge>;
      case "pending":
        return <Badge className="bg-blue-100 text-blue-800">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleDeleteFlight = (flightId: string) => {
    if (confirm("Are you sure you want to delete this flight?")) {
      deleteFlight.mutate(flightId);
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Admin Dashboard</h2>
            <p className="text-muted-foreground">Manage flights, bookings, and system operations</p>
          </div>

          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Bookings</p>
                    <p className="text-2xl font-bold" data-testid="text-total-bookings">
                      {mockStats.totalBookings.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Ticket className="text-primary text-xl h-6 w-6" />
                  </div>
                </div>
                <div className="text-sm text-green-600 mt-2">
                  <TrendingUp className="inline h-4 w-4 mr-1" />
                  <span>+12% from last month</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Active Flights</p>
                    <p className="text-2xl font-bold" data-testid="text-active-flights">
                      {mockStats.activeFlights}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Plane className="text-blue-600 text-xl h-6 w-6" />
                  </div>
                </div>
                <div className="text-sm text-green-600 mt-2">
                  <TrendingUp className="inline h-4 w-4 mr-1" />
                  <span>+5% from last month</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Revenue</p>
                    <p className="text-2xl font-bold" data-testid="text-revenue">
                      ${parseInt(mockStats.revenue).toLocaleString()}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="text-green-600 text-xl h-6 w-6" />
                  </div>
                </div>
                <div className="text-sm text-green-600 mt-2">
                  <TrendingUp className="inline h-4 w-4 mr-1" />
                  <span>+18% from last month</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Occupancy Rate</p>
                    <p className="text-2xl font-bold" data-testid="text-occupancy-rate">
                      {mockStats.occupancyRate}%
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="text-purple-600 text-xl h-6 w-6" />
                  </div>
                </div>
                <div className="text-sm text-green-600 mt-2">
                  <TrendingUp className="inline h-4 w-4 mr-1" />
                  <span>+3% from last month</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Flight Management */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-semibold">Flight Management</CardTitle>
                <Dialog open={isAddFlightOpen} onOpenChange={setIsAddFlightOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-add-flight">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Flight
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Flight</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <Input placeholder="Flight Number (e.g., AA 1234)" />
                      <Input placeholder="Aircraft (e.g., Boeing 737)" />
                      <Input placeholder="Departure Airport" />
                      <Input placeholder="Arrival Airport" />
                      <Input type="datetime-local" placeholder="Departure Time" />
                      <Input type="datetime-local" placeholder="Arrival Time" />
                      <Input type="number" placeholder="Price" />
                      <Input type="number" placeholder="Total Seats" />
                      <Button onClick={() => setIsAddFlightOpen(false)}>
                        Add Flight
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Flight</TableHead>
                      <TableHead>Route</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockFlights.map((flight) => (
                      <TableRow key={flight.id} data-testid={`row-flight-${flight.id}`}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{flight.flightNumber}</div>
                            <div className="text-xs text-muted-foreground">{flight.aircraft}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {flight.departureAirport.code} → {flight.arrivalAirport.code}
                        </TableCell>
                        <TableCell>
                          <div>
                            <div>{formatDate(flight.departureTime)}</div>
                            <div className="text-xs text-muted-foreground">
                              {formatTime(flight.departureTime)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(flight.status)}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              variant="ghost"
                              data-testid={`button-edit-flight-${flight.id}`}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={() => handleDeleteFlight(flight.id)}
                              data-testid={`button-delete-flight-${flight.id}`}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Recent Bookings */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-semibold">Recent Bookings</CardTitle>
                <Button variant="ghost" className="text-primary hover:text-primary/80">
                  <span className="text-sm">View All</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentBookings.map((booking) => (
                    <div 
                      key={booking.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
                      data-testid={`card-recent-booking-${booking.id}`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="text-primary h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-medium" data-testid={`text-customer-name-${booking.id}`}>
                            {booking.customerName}
                          </div>
                          <div className="text-sm text-muted-foreground" data-testid={`text-booking-ref-${booking.id}`}>
                            {booking.bookingRef}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium" data-testid={`text-booking-route-${booking.id}`}>
                          {booking.route}
                        </div>
                        <div className="text-sm text-muted-foreground" data-testid={`text-booking-amount-${booking.id}`}>
                          {booking.amount}
                        </div>
                      </div>
                      <div className="text-right">
                        {getBookingStatusBadge(booking.status)}
                        <div className="text-xs text-muted-foreground mt-1" data-testid={`text-booking-time-${booking.id}`}>
                          {booking.bookingTime}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
