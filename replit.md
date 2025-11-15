# Rimigo Travel Platform

## Overview

Rimigo is a travel experience discovery platform that connects travelers with curated, expert-guided adventures worldwide. The application features a visually-rich landing page showcasing featured travel experiences with search functionality, detailed experience cards, and trust-building elements. Built as a modern web application with a React frontend and Express backend, it emphasizes beautiful design inspired by hospitality platforms like Airbnb and Japanese minimalism.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing (alternative to React Router)
- Rationale: Vite provides significantly faster development experience compared to webpack-based solutions, while wouter keeps bundle size minimal for a landing page

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for component variant management
- Design system follows "New York" style with custom typography scale
- Rationale: shadcn/ui provides accessible, customizable components while maintaining full code ownership; Tailwind enables rapid UI development matching the design guidelines

**Design System**
- Primary font: Inter (UI, body text)
- Display font: Playfair Display (headlines)
- Custom spacing system using Tailwind units: 4, 6, 8, 12, 16, 20, 24, 32
- Responsive typography scale from base (16-18px) to 6xl (72px)
- Color system using CSS custom properties for theme flexibility
- Rationale: Typography-first approach creates visual hierarchy; spacing system ensures consistent vertical rhythm across all breakpoints

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- React hooks for local component state
- Rationale: React Query eliminates need for Redux by providing caching, background refetching, and optimistic updates out of the box

**Page Structure**
- Single-page application with `/` (Home) route
- Home page composed of four major sections: Hero, FeaturedExperiences, WhyRimigo, Footer
- Component-based architecture with reusable UI primitives
- Rationale: Landing page doesn't require complex routing; component composition allows easy section reordering

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Node.js runtime with ESM (ES Modules) support
- TypeScript for type safety across frontend and backend
- Rationale: Express provides minimal overhead for simple REST API; ESM enables code sharing between client and server

**API Design**
- RESTful endpoints under `/api` prefix
- `GET /api/experiences` - Fetch all featured experiences
- `GET /api/experiences/:id` - Fetch single experience by ID
- JSON response format with error handling
- Rationale: REST is simple and well-understood; flat API structure matches current application needs

**Data Layer**
- In-memory storage implementation (MemStorage class) for development
- IStorage interface abstracts storage mechanism for future database integration
- Sample data initialization with hardcoded travel experiences
- Rationale: Memory storage allows rapid development; interface enables swapping to database without changing API code

**Development Tools**
- Vite middleware mode for dev server integration
- Custom logging middleware for API request tracking
- Hot module replacement preserves application state during development
- Rationale: Integrated dev server eliminates CORS issues; HMR provides instant feedback loop

### External Dependencies

**Database**
- Drizzle ORM configured for PostgreSQL via `@neondatabase/serverless`
- Schema defines `users` and `experiences` tables
- Migration system via drizzle-kit
- Note: Database is configured but not currently connected; application uses in-memory storage
- Future integration path: Replace MemStorage with Drizzle queries to PostgreSQL

**UI Component Library**
- Radix UI primitives (@radix-ui/*) for accessible headless components
- Covers 25+ component types: dialogs, dropdowns, popovers, tooltips, etc.
- All components fully customizable and keyboard-navigable
- Rationale: Radix handles complex accessibility requirements (ARIA, focus management) that would be error-prone to implement manually

**Styling & Design Tools**
- Tailwind CSS v3 with PostCSS for processing
- Custom configuration extends default theme with design tokens
- Google Fonts integration for Inter and Playfair Display
- Rationale: Tailwind's utility classes match design system's spacing/color tokens; Google Fonts CDN provides optimized font delivery

**Development & Build Tools**
- tsx for running TypeScript files directly in development
- esbuild for production server bundling (fast compilation)
- Replit-specific plugins for error overlays and cartographer
- Rationale: tsx eliminates build step during development; esbuild bundles server code 10-100x faster than traditional tools

**Form & Validation**
- React Hook Form for form state management
- Zod for runtime type validation
- drizzle-zod bridges database schemas to validation schemas
- Rationale: React Hook Form minimizes re-renders; Zod provides type-safe validation that TypeScript can't catch at runtime

**Icons & Assets**
- Lucide React for consistent icon system
- Generated images stored in `/assets/generated_images/` for experience cards
- Rationale: Lucide provides tree-shakeable icons; single icon library ensures visual consistency

**Date Handling**
- date-fns for date manipulation and formatting
- Rationale: Smaller bundle size than moment.js; tree-shakeable functions

**Session Management**
- Express session with connect-pg-simple for PostgreSQL session store
- Cookie-based session tracking
- Note: Session infrastructure configured but authentication not implemented
- Rationale: Infrastructure ready for future user authentication features