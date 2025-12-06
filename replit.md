# AA Japan Travel - Private Driver & Custom Travel Planner

## Overview

AA Japan Travel is a Tokyo-based private driver service and custom travel planning platform for English-speaking travelers. The application combines the convenience of a hire-car company with the flexibility of a travel agency, allowing users to plan and book customized trips to various Japanese destinations. The platform features an interactive trip planner, destination guides, and integrated Stripe payment processing for booking deposits.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR and optimized production builds
- Wouter for lightweight client-side routing instead of React Router

**UI Component Library**
- shadcn/ui components (Radix UI primitives) for accessible, customizable UI elements
- Tailwind CSS v4 for utility-first styling with custom design tokens
- Custom theme system supporting light/dark modes with CSS variables
- Framer Motion for page transitions and interactive animations

**State Management**
- React Context API for global trip configuration state (TripContext)
- TanStack Query (React Query) for server state management and data fetching
- React Hook Form with Zod validation for form handling

**Design System**
- Custom color palette with primary (Deep Navy), secondary (Warm Sand/Gold), and accent colors
- Typography using Lato (sans-serif) and Playfair Display (serif) fonts
- Component aliases configured for clean imports (@/components, @/lib, @/hooks)

### Backend Architecture

**Server Framework**
- Express.js HTTP server running on Node.js
- TypeScript for type safety across the entire backend
- ESBuild for production bundling with selective dependency bundling to optimize cold starts

**API Design**
- RESTful endpoints for trip inquiries and Stripe configuration
- JSON request/response format
- Express middleware for request parsing and static file serving

**Data Validation**
- Zod schemas for runtime type validation of incoming requests
- Shared schema definitions between frontend and backend via @shared directory
- Validation error formatting using zod-validation-error

### Data Storage

**Database**
- PostgreSQL via Neon serverless driver for scalable, connection-pooled database access
- Drizzle ORM for type-safe database queries and schema management
- Schema-first approach with migrations managed by Drizzle Kit

**Database Schema**
- `users` table: Basic user authentication (id, username, password)
- `trip_inquiries` table: Comprehensive trip booking data including:
  - Customer information (name, email)
  - Trip details (dates, location, number of guests)
  - Service selections (vehicle type, guide, cultural experiences)
  - Payment tracking (Stripe session ID, payment status, deposit amount)
  - Pricing calculations (estimated total, deposit amount)

**Storage Layer**
- Database abstraction via IStorage interface for testability and flexibility
- DatabaseStorage implementation using Drizzle ORM
- Centralized storage operations for trip inquiries and user management

### Authentication & Authorization

**Current Implementation**
- Basic user table structure exists but authentication is not actively enforced
- Password field present in schema (would require hashing in production)
- No session management or protected routes currently implemented

**Future Considerations**
- Authentication system is scaffolded but not utilized in current feature set
- Application focuses on public trip inquiry submission rather than user accounts

### Payment Processing

**Stripe Integration**
- Stripe Checkout for secure payment processing
- Managed webhooks via stripe-replit-sync package for automatic event handling
- 20% deposit payment model for trip bookings
- Webhook handlers for payment status updates

**Payment Flow**
1. User completes trip planner configuration
2. Backend creates Stripe Checkout session with deposit amount
3. User redirected to Stripe-hosted payment page
4. Webhook updates trip inquiry with payment status
5. User redirected to success/cancellation page

**Stripe Configuration**
- Environment-based credentials (production vs. development)
- Replit Connectors integration for secure credential management
- Publishable key exposed via API endpoint for frontend initialization

### Build & Deployment

**Development Workflow**
- Separate dev servers: Vite dev server (port 5000) for frontend, Express for backend
- TypeScript compilation checking without emit
- Hot module replacement for rapid development iteration

**Production Build**
- Frontend: Vite builds optimized static assets to dist/public
- Backend: ESBuild bundles server code to dist/index.cjs with selective dependency bundling
- Static file serving from built frontend assets

**Environment Configuration**
- DATABASE_URL for PostgreSQL connection
- Stripe credentials via Replit Connectors API
- Replit-specific environment variables for deployment detection

## External Dependencies

### Core Services

**Database**
- Neon Serverless PostgreSQL: Managed PostgreSQL database with HTTP-based connection pooling
- Drizzle ORM: Type-safe ORM for schema management and queries
- Connection via DATABASE_URL environment variable

**Payment Processing**
- Stripe: Payment infrastructure for checkout sessions and webhooks
- stripe-replit-sync: Automated webhook management and event processing
- Credentials managed via Replit Connectors API

### Third-Party Packages

**UI & Styling**
- Radix UI: Accessible component primitives (@radix-ui/* packages)
- Tailwind CSS: Utility-first CSS framework
- Lucide React: Icon library
- Framer Motion: Animation library

**Forms & Validation**
- React Hook Form: Form state management
- Zod: Schema validation library
- @hookform/resolvers: Integration between React Hook Form and Zod

**Development Tools**
- Vite: Frontend build tool with plugins for React, Tailwind, and Replit integration
- ESBuild: Fast JavaScript/TypeScript bundler for production builds
- TypeScript: Type checking and compilation

**Replit-Specific**
- @replit/vite-plugin-runtime-error-modal: Development error overlay
- @replit/vite-plugin-cartographer: Code navigation tooling
- @replit/vite-plugin-dev-banner: Development environment indicator

### Asset Management

**Images & Media**
- Static assets stored in attached_assets directory
- Generated images for destinations and cultural experiences
- Custom Vite plugin (metaImagesPlugin) for dynamic meta tag updates with correct Replit domains

### API Integration

**Replit Connectors**
- HTTP-based API for retrieving service credentials
- Environment-aware (production vs. development) credential selection
- Token-based authentication using REPL_IDENTITY or WEB_REPL_RENEWAL