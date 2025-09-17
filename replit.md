# Rajpurohit Events Website

## Overview

This is a responsive, animated React landing website for Rajpurohit Events, a family-run event management and catering business established in 1995. The website showcases their authentic Rajasthani cuisine and full-service event management capabilities across Gujarat, Rajasthan, and other Indian states. Built with React, TypeScript, and modern UI components, it features smooth animations, interactive galleries, and comprehensive contact forms to convert visitors into clients.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **Animations**: Framer Motion for smooth page transitions, scroll-triggered animations, and interactive elements
- **Routing**: Wouter for lightweight client-side routing with single-page application structure
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for robust form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Server**: Express.js with TypeScript for API endpoints and static file serving
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Development**: Hot module replacement with Vite middleware integration
- **Production**: Static file serving with Express for SPA fallback routing

### Component Structure
- **Layout Components**: Responsive navigation with scroll spy, sticky header behavior, and comprehensive footer
- **Section Components**: Modular sections (Hero, About, Services, Gallery, etc.) with lazy loading and intersection observer animations
- **UI Components**: Reusable shadcn/ui components with custom theming for consistent brand experience
- **Interactive Elements**: Lightbox gallery, accordion FAQ, animated counters, and carousel testimonials

### Data Management
- **Static Data**: TypeScript interfaces for services, testimonials, gallery items, and FAQ stored in data files
- **Form Handling**: Contact forms with validation, WhatsApp integration, and email functionality
- **Performance**: Image optimization with lazy loading and responsive image formats

### Styling and Theming
- **Design System**: Custom CSS variables for Rajasthani-themed color palette (saffron, gold, emerald, maroon)
- **Typography**: Google Fonts integration with Playfair Display (serif) for headings and Inter (sans-serif) for body text
- **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
- **Animations**: Custom CSS classes for gradients, glass effects, and scroll-triggered animations

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Neon Database PostgreSQL adapter for serverless deployments
- **drizzle-orm** and **drizzle-kit**: Type-safe ORM with PostgreSQL dialect for database operations
- **@tanstack/react-query**: Server state management and caching library
- **framer-motion**: Animation library for smooth transitions and interactive elements

### UI and Styling
- **@radix-ui/***: Comprehensive collection of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **tailwindcss**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Icon library for consistent iconography

### Form and Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod for schema validation

### Development Tools
- **vite**: Fast build tool with HMR support
- **typescript**: Static type checking for enhanced development experience
- **@replit/vite-plugin-***: Replit-specific plugins for development environment integration

### Production Considerations
- **esbuild**: Fast JavaScript bundler for server-side code compilation
- **connect-pg-simple**: PostgreSQL session store for production session management
- **date-fns**: Date utility library for event date handling and formatting