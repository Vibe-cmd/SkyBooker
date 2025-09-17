import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, insertFlightSchema, insertBookingSchema, 
  insertPassengerSchema, insertPaymentSchema, flightSearchSchema 
} from "@shared/schema";
import bcrypt from "bcrypt";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });

      res.json({ user: { ...user, password: undefined } });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      res.json({ user: { ...user, password: undefined } });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Airport routes
  app.get("/api/airports", async (req, res) => {
    try {
      const airports = await storage.getAirports();
      res.json(airports);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/airports/search", async (req, res) => {
    try {
      const { q } = req.query;
      const airports = await storage.searchAirports(q as string);
      res.json(airports);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Flight routes
  app.post("/api/flights/search", async (req, res) => {
    try {
      const searchParams = flightSearchSchema.parse(req.body);
      
      // Find airports by city/code
      const airports = await storage.getAirports();
      const fromAirport = airports.find(a => 
        a.city.toLowerCase().includes(searchParams.from.toLowerCase()) || 
        a.code.toLowerCase().includes(searchParams.from.toLowerCase())
      );
      const toAirport = airports.find(a => 
        a.city.toLowerCase().includes(searchParams.to.toLowerCase()) || 
        a.code.toLowerCase().includes(searchParams.to.toLowerCase())
      );

      if (!fromAirport || !toAirport) {
        return res.status(400).json({ message: "Invalid airport selection" });
      }

      const flights = await storage.searchFlights({
        fromAirportId: fromAirport.id,
        toAirportId: toAirport.id,
        departureDate: searchParams.departureDate,
        passengers: searchParams.passengers,
      });

      res.json(flights);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/flights", async (req, res) => {
    try {
      const flights = await storage.getFlights();
      res.json(flights);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/flights/:id", async (req, res) => {
    try {
      const flight = await storage.getFlight(req.params.id);
      if (!flight) {
        return res.status(404).json({ message: "Flight not found" });
      }
      res.json(flight);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/flights", async (req, res) => {
    try {
      const flightData = insertFlightSchema.parse(req.body);
      const flight = await storage.createFlight(flightData);
      res.json(flight);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.put("/api/flights/:id", async (req, res) => {
    try {
      const flightData = insertFlightSchema.partial().parse(req.body);
      const flight = await storage.updateFlight(req.params.id, flightData);
      res.json(flight);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/flights/:id", async (req, res) => {
    try {
      await storage.deleteFlight(req.params.id);
      res.json({ message: "Flight deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Booking routes
  app.post("/api/bookings", async (req, res) => {
    try {
      const { booking: bookingData, passengers: passengersData, payment: paymentData } = req.body;
      
      const booking = await storage.createBooking(bookingData);
      
      // Create passengers
      const passengers = await Promise.all(
        passengersData.map((passengerData: any) => 
          storage.createPassenger({ ...passengerData, bookingId: booking.id })
        )
      );

      // Create payment
      const payment = await storage.createPayment({ 
        ...paymentData, 
        bookingId: booking.id,
        status: "completed",
        transactionId: `txn_${Math.random().toString(36).substr(2, 9)}`,
      });

      // Update flight available seats
      const flight = await storage.getFlight(booking.flightId);
      if (flight) {
        await storage.updateFlight(booking.flightId, {
          availableSeats: flight.availableSeats - booking.passengerCount,
        });
      }

      const bookingWithDetails = await storage.getBooking(booking.id);
      res.json(bookingWithDetails);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.getBooking(req.params.id);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/bookings/reference/:reference", async (req, res) => {
    try {
      const booking = await storage.getBookingByReference(req.params.reference);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/users/:userId/bookings", async (req, res) => {
    try {
      const bookings = await storage.getUserBookings(req.params.userId);
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Admin routes
  app.get("/api/admin/stats", async (req, res) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/admin/bookings/recent", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const bookings = await storage.getRecentBookings(limit);
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Seat update route
  app.put("/api/passengers/:id/seat", async (req, res) => {
    try {
      const { seatNumber } = req.body;
      await storage.updatePassengerSeat(req.params.id, seatNumber);
      res.json({ message: "Seat updated successfully" });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
