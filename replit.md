# Overview

SkyBook is a comprehensive flight booking application built with a modern full-stack architecture. The system provides a complete airline reservation platform with flight search, booking management, payment processing, and administrative capabilities. It features a React-based frontend with TypeScript, an Express.js backend, and PostgreSQL database integration through Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend uses React with TypeScript and follows a component-based architecture:
- **UI Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
The backend implements a RESTful API using Express.js:
- **Framework**: Express.js with TypeScript for the API server
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: bcrypt for password hashing with session-based auth
- **Validation**: Zod schemas for request/response validation
- **File Structure**: Modular organization with separate routes, storage, and database layers

## Database Design
PostgreSQL database with Drizzle ORM schema definition:
- **Users**: Authentication and profile management
- **Airlines & Airports**: Reference data for flight operations
- **Flights**: Core flight information with scheduling and pricing
- **Bookings**: Reservation system with passenger and payment tracking
- **Relational Structure**: Proper foreign key relationships and data integrity

## Component Architecture
The frontend follows a layered component structure:
- **Pages**: Route-level components for major application sections
- **Components**: Reusable business logic components (flight cards, forms)
- **UI Components**: Design system components from shadcn/ui
- **Shared Types**: TypeScript interfaces shared between frontend and backend

## Development Tools
- **Development Server**: Vite with HMR for fast development iteration
- **Code Quality**: TypeScript for static type checking
- **Database Management**: Drizzle Kit for schema migrations
- **Build Process**: ESBuild for production server bundling

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL operations

## UI and Styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **shadcn/ui**: Pre-built component library with consistent design system
- **Lucide React**: Icon library for consistent iconography

## Development Infrastructure
- **Replit Platform**: Cloud development environment with integrated deployment
- **Vite Plugins**: Runtime error overlay and development banner for Replit integration

## Authentication and Security
- **bcrypt**: Password hashing library for secure user authentication
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation for runtime type checking
- **@hookform/resolvers**: Integration between React Hook Form and Zod

## State Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Router**: Client-side routing with Wouter for lightweight navigation