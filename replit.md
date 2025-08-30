# Overview

This is a full-stack React application for SAFE, a child protection organization in Australia. The application provides information about their programs, resources, and allows users to submit contact forms. It features a modern, accessible design using a dark "ink" theme inspired by Linear, with comprehensive UI components and proper semantic markup.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **Styling**: TailwindCSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: TanStack Query for server state, React hooks for local state
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Server**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Validation**: Zod schemas shared between client and server
- **Development**: Hot module replacement with Vite middleware integration
- **Storage**: In-memory storage implementation with interface for easy database migration

## Data Storage
- **ORM**: Drizzle with PostgreSQL dialect
- **Schema**: Shared schema definitions in TypeScript using Drizzle and Zod
- **Migrations**: Drizzle Kit for database schema management
- **Tables**: Users and contact submissions with proper foreign key relationships

## Design System
- **Theme**: Dark "ink" theme with CSS custom properties
- **Typography**: Inter font family with semantic font sizes
- **Colors**: Semantic color tokens (primary, secondary, accent, etc.)
- **Components**: Atomic design with reusable UI components
- **Accessibility**: WCAG compliant with focus management, ARIA labels, and keyboard navigation

## Development Environment
- **TypeScript**: Strict type checking across the entire stack
- **Build**: Vite for frontend, esbuild for backend production builds
- **Hot Reload**: Development server with automatic reloading
- **Path Aliases**: Clean import paths using TypeScript path mapping

# External Dependencies

## Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection (Neon serverless)
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database schema management and migrations

## UI Framework
- **@radix-ui/***: Comprehensive collection of accessible UI primitives
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Zod resolver for form validation

## Styling & Design
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for components
- **clsx**: Conditional className utility
- **lucide-react**: Icon library with React components

## Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-***: Replit-specific development enhancements
- **eslint & prettier**: Code linting and formatting (configured but not explicitly listed)

## Fonts & Assets
- **Google Fonts**: Inter, DM Sans, Fira Code, Geist Mono, and Architects Daughter
- **Brand Assets**: SVG logos, wordmarks, and social preview images (placeholders configured)