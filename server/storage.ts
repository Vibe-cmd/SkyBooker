import { 
  users, airlines, airports, flights, bookings, passengers, payments,
  type User, type InsertUser, type Airline, type InsertAirline, 
  type Airport, type InsertAirport, type Flight, type InsertFlight,
  type Booking, type InsertBooking, type Passenger, type InsertPassenger,
  type Payment, type InsertPayment, type FlightWithDetails, type BookingWithDetails
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, desc, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Airlines
  getAirlines(): Promise<Airline[]>;
  createAirline(airline: InsertAirline): Promise<Airline>;

  // Airports
  getAirports(): Promise<Airport[]>;
  searchAirports(query: string): Promise<Airport[]>;
  createAirport(airport: InsertAirport): Promise<Airport>;

  // Flights
  searchFlights(params: {
    fromAirportId: string;
    toAirportId: string;
    departureDate: string;
    passengers: number;
  }): Promise<FlightWithDetails[]>;
  getFlight(id: string): Promise<FlightWithDetails | undefined>;
  getFlights(): Promise<FlightWithDetails[]>;
  createFlight(flight: InsertFlight): Promise<Flight>;
  updateFlight(id: string, flight: Partial<InsertFlight>): Promise<Flight>;
  deleteFlight(id: string): Promise<void>;

  // Bookings
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBooking(id: string): Promise<BookingWithDetails | undefined>;
  getBookingByReference(reference: string): Promise<BookingWithDetails | undefined>;
  getUserBookings(userId: string): Promise<BookingWithDetails[]>;
  getRecentBookings(limit: number): Promise<BookingWithDetails[]>;
  updateBookingStatus(id: string, status: string): Promise<void>;

  // Passengers
  createPassenger(passenger: InsertPassenger): Promise<Passenger>;
  updatePassengerSeat(id: string, seatNumber: string): Promise<void>;

  // Payments
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePaymentStatus(id: string, status: string, transactionId?: string): Promise<void>;

  // Admin stats
  getAdminStats(): Promise<{
    totalBookings: number;
    activeFlights: number;
    revenue: string;
    occupancyRate: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAirlines(): Promise<Airline[]> {
    return await db.select().from(airlines);
  }

  async createAirline(airline: InsertAirline): Promise<Airline> {
    const [newAirline] = await db.insert(airlines).values(airline).returning();
    return newAirline;
  }

  async getAirports(): Promise<Airport[]> {
    return await db.select().from(airports);
  }

  async searchAirports(query: string): Promise<Airport[]> {
    return await db.select().from(airports)
      .where(sql`${airports.city} ILIKE ${`%${query}%`} OR ${airports.code} ILIKE ${`%${query}%`} OR ${airports.name} ILIKE ${`%${query}%`}`);
  }

  async createAirport(airport: InsertAirport): Promise<Airport> {
    const [newAirport] = await db.insert(airports).values(airport).returning();
    return newAirport;
  }

  async searchFlights(params: {
    fromAirportId: string;
    toAirportId: string;
    departureDate: string;
    passengers: number;
  }): Promise<FlightWithDetails[]> {
    const startDate = new Date(params.departureDate);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 1);

    return await db.select({
      id: flights.id,
      flightNumber: flights.flightNumber,
      airlineId: flights.airlineId,
      departureAirportId: flights.departureAirportId,
      arrivalAirportId: flights.arrivalAirportId,
      departureTime: flights.departureTime,
      arrivalTime: flights.arrivalTime,
      duration: flights.duration,
      price: flights.price,
      currency: flights.currency,
      availableSeats: flights.availableSeats,
      totalSeats: flights.totalSeats,
      aircraft: flights.aircraft,
      status: flights.status,
      createdAt: flights.createdAt,
      airline: airlines,
      departureAirport: {
        id: airports.id,
        name: airports.name,
        code: airports.code,
        city: airports.city,
        country: airports.country,
      },
      arrivalAirport: {
        id: sql`arrival_airport.id`,
        name: sql`arrival_airport.name`,
        code: sql`arrival_airport.code`,
        city: sql`arrival_airport.city`,
        country: sql`arrival_airport.country`,
      },
    })
    .from(flights)
    .leftJoin(airlines, eq(flights.airlineId, airlines.id))
    .leftJoin(airports, eq(flights.departureAirportId, airports.id))
    .leftJoin(sql`airports AS arrival_airport`, sql`${flights.arrivalAirportId} = arrival_airport.id`)
    .where(
      and(
        eq(flights.departureAirportId, params.fromAirportId),
        eq(flights.arrivalAirportId, params.toAirportId),
        gte(flights.departureTime, startDate),
        lte(flights.departureTime, endDate),
        gte(flights.availableSeats, params.passengers)
      )
    );
  }

  async getFlight(id: string): Promise<FlightWithDetails | undefined> {
    const [flight] = await db.select({
      id: flights.id,
      flightNumber: flights.flightNumber,
      airlineId: flights.airlineId,
      departureAirportId: flights.departureAirportId,
      arrivalAirportId: flights.arrivalAirportId,
      departureTime: flights.departureTime,
      arrivalTime: flights.arrivalTime,
      duration: flights.duration,
      price: flights.price,
      currency: flights.currency,
      availableSeats: flights.availableSeats,
      totalSeats: flights.totalSeats,
      aircraft: flights.aircraft,
      status: flights.status,
      createdAt: flights.createdAt,
      airline: airlines,
      departureAirport: {
        id: airports.id,
        name: airports.name,
        code: airports.code,
        city: airports.city,
        country: airports.country,
      },
      arrivalAirport: {
        id: sql`arrival_airport.id`,
        name: sql`arrival_airport.name`,
        code: sql`arrival_airport.code`,
        city: sql`arrival_airport.city`,
        country: sql`arrival_airport.country`,
      },
    })
    .from(flights)
    .leftJoin(airlines, eq(flights.airlineId, airlines.id))
    .leftJoin(airports, eq(flights.departureAirportId, airports.id))
    .leftJoin(sql`airports AS arrival_airport`, sql`${flights.arrivalAirportId} = arrival_airport.id`)
    .where(eq(flights.id, id));
    
    return flight || undefined;
  }

  async getFlights(): Promise<FlightWithDetails[]> {
    return await db.select({
      id: flights.id,
      flightNumber: flights.flightNumber,
      airlineId: flights.airlineId,
      departureAirportId: flights.departureAirportId,
      arrivalAirportId: flights.arrivalAirportId,
      departureTime: flights.departureTime,
      arrivalTime: flights.arrivalTime,
      duration: flights.duration,
      price: flights.price,
      currency: flights.currency,
      availableSeats: flights.availableSeats,
      totalSeats: flights.totalSeats,
      aircraft: flights.aircraft,
      status: flights.status,
      createdAt: flights.createdAt,
      airline: airlines,
      departureAirport: {
        id: airports.id,
        name: airports.name,
        code: airports.code,
        city: airports.city,
        country: airports.country,
      },
      arrivalAirport: {
        id: sql`arrival_airport.id`,
        name: sql`arrival_airport.name`,
        code: sql`arrival_airport.code`,
        city: sql`arrival_airport.city`,
        country: sql`arrival_airport.country`,
      },
    })
    .from(flights)
    .leftJoin(airlines, eq(flights.airlineId, airlines.id))
    .leftJoin(airports, eq(flights.departureAirportId, airports.id))
    .leftJoin(sql`airports AS arrival_airport`, sql`${flights.arrivalAirportId} = arrival_airport.id`)
    .orderBy(desc(flights.createdAt));
  }

  async createFlight(flight: InsertFlight): Promise<Flight> {
    const [newFlight] = await db.insert(flights).values(flight).returning();
    return newFlight;
  }

  async updateFlight(id: string, flight: Partial<InsertFlight>): Promise<Flight> {
    const [updatedFlight] = await db.update(flights).set(flight).where(eq(flights.id, id)).returning();
    return updatedFlight;
  }

  async deleteFlight(id: string): Promise<void> {
    await db.delete(flights).where(eq(flights.id, id));
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const bookingReference = `SKY${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    const [newBooking] = await db.insert(bookings).values({
      ...booking,
      bookingReference,
    }).returning();
    return newBooking;
  }

  async getBooking(id: string): Promise<BookingWithDetails | undefined> {
    const [booking] = await db.select({
      id: bookings.id,
      bookingReference: bookings.bookingReference,
      userId: bookings.userId,
      flightId: bookings.flightId,
      status: bookings.status,
      totalAmount: bookings.totalAmount,
      currency: bookings.currency,
      passengerCount: bookings.passengerCount,
      createdAt: bookings.createdAt,
      flight: {
        id: flights.id,
        flightNumber: flights.flightNumber,
        airlineId: flights.airlineId,
        departureAirportId: flights.departureAirportId,
        arrivalAirportId: flights.arrivalAirportId,
        departureTime: flights.departureTime,
        arrivalTime: flights.arrivalTime,
        duration: flights.duration,
        price: flights.price,
        currency: flights.currency,
        availableSeats: flights.availableSeats,
        totalSeats: flights.totalSeats,
        aircraft: flights.aircraft,
        status: flights.status,
        createdAt: flights.createdAt,
        airline: airlines,
        departureAirport: {
          id: airports.id,
          name: airports.name,
          code: airports.code,
          city: airports.city,
          country: airports.country,
        },
        arrivalAirport: {
          id: sql`arrival_airport.id`,
          name: sql`arrival_airport.name`,
          code: sql`arrival_airport.code`,
          city: sql`arrival_airport.city`,
          country: sql`arrival_airport.country`,
        },
      },
    })
    .from(bookings)
    .leftJoin(flights, eq(bookings.flightId, flights.id))
    .leftJoin(airlines, eq(flights.airlineId, airlines.id))
    .leftJoin(airports, eq(flights.departureAirportId, airports.id))
    .leftJoin(sql`airports AS arrival_airport`, sql`${flights.arrivalAirportId} = arrival_airport.id`)
    .where(eq(bookings.id, id));

    if (!booking) return undefined;

    const bookingPassengers = await db.select().from(passengers).where(eq(passengers.bookingId, id));
    const [bookingPayment] = await db.select().from(payments).where(eq(payments.bookingId, id));

    return {
      ...booking,
      passengers: bookingPassengers,
      payment: bookingPayment,
    };
  }

  async getBookingByReference(reference: string): Promise<BookingWithDetails | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.bookingReference, reference));
    if (!booking) return undefined;
    return this.getBooking(booking.id);
  }

  async getUserBookings(userId: string): Promise<BookingWithDetails[]> {
    const userBookings = await db.select().from(bookings).where(eq(bookings.userId, userId)).orderBy(desc(bookings.createdAt));
    
    const bookingsWithDetails = await Promise.all(
      userBookings.map(async (booking) => {
        const details = await this.getBooking(booking.id);
        return details!;
      })
    );

    return bookingsWithDetails;
  }

  async getRecentBookings(limit: number): Promise<BookingWithDetails[]> {
    const recentBookings = await db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(limit);
    
    const bookingsWithDetails = await Promise.all(
      recentBookings.map(async (booking) => {
        const details = await this.getBooking(booking.id);
        return details!;
      })
    );

    return bookingsWithDetails;
  }

  async updateBookingStatus(id: string, status: string): Promise<void> {
    await db.update(bookings).set({ status }).where(eq(bookings.id, id));
  }

  async createPassenger(passenger: InsertPassenger): Promise<Passenger> {
    const [newPassenger] = await db.insert(passengers).values(passenger).returning();
    return newPassenger;
  }

  async updatePassengerSeat(id: string, seatNumber: string): Promise<void> {
    await db.update(passengers).set({ seatNumber }).where(eq(passengers.id, id));
  }

  async createPayment(payment: InsertPayment): Promise<Payment> {
    const [newPayment] = await db.insert(payments).values(payment).returning();
    return newPayment;
  }

  async updatePaymentStatus(id: string, status: string, transactionId?: string): Promise<void> {
    await db.update(payments)
      .set({ status, transactionId })
      .where(eq(payments.id, id));
  }

  async getAdminStats(): Promise<{
    totalBookings: number;
    activeFlights: number;
    revenue: string;
    occupancyRate: number;
  }> {
    const [bookingStats] = await db.select({
      count: sql`count(*)`,
      revenue: sql`sum(${bookings.totalAmount})`,
    }).from(bookings);

    const [flightStats] = await db.select({
      count: sql`count(*)`,
    }).from(flights).where(eq(flights.status, 'scheduled'));

    const [occupancyStats] = await db.select({
      totalSeats: sql`sum(${flights.totalSeats})`,
      availableSeats: sql`sum(${flights.availableSeats})`,
    }).from(flights).where(eq(flights.status, 'scheduled'));

    const occupancyRate = occupancyStats.totalSeats ? 
      Math.round(((Number(occupancyStats.totalSeats) - Number(occupancyStats.availableSeats)) / Number(occupancyStats.totalSeats)) * 100) : 0;

    return {
      totalBookings: Number(bookingStats.count) || 0,
      activeFlights: Number(flightStats.count) || 0,
      revenue: bookingStats.revenue?.toString() || "0",
      occupancyRate,
    };
  }
}

export const storage = new DatabaseStorage();
