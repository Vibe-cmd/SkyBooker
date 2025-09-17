export interface SeatInfo {
  id: string;
  number: string;
  status: 'available' | 'occupied' | 'selected' | 'premium';
  extraLegroom?: boolean;
}

export interface FlightFilters {
  priceRange: [number, number];
  airlines: string[];
  stops: string[];
  departureTime: string[];
}

export interface BookingStep {
  step: number;
  title: string;
  completed: boolean;
}

export interface MockUser {
  id: string;
  name: string;
  email: string;
  isAdmin?: boolean;
}

// Mock current user for demo purposes
export const currentUser: MockUser = {
  id: "user-1",
  name: "John Doe", 
  email: "john.doe@email.com",
  isAdmin: false,
};

export const adminUser: MockUser = {
  id: "admin-1",
  name: "Admin User",
  email: "admin@skybook.com", 
  isAdmin: true,
};
