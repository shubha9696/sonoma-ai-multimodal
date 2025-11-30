# Sonoma AI Hub

## Overview

Sonoma AI Hub is a multimodal AI platform that provides free captioning tools and premium AI generation features. The application is built as a full-stack web platform with React frontend and Express backend, designed to democratize AI access through an intuitive user interface. The platform offers image, video, and audio processing capabilities with integrated chat functionality and premium features like text-to-image generation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming
- **State Management**: TanStack React Query for server state and React hooks for local state
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with rate limiting and file upload capabilities
- **File Processing**: Multer for multipart form handling with Sharp for image processing
- **WebSocket**: WebSocket server for real-time chat functionality
- **Error Handling**: Centralized error middleware with structured error responses

### Data Storage Solutions
- **Database**: PostgreSQL with Neon Database as the provider
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema generation
- **Storage Strategy**: In-memory storage for development with database persistence for production

### Authentication and Authorization
- **User Management**: Basic user schema with username/password authentication
- **Session Management**: Currently using in-memory storage (expandable to session stores)
- **Security**: Rate limiting implemented on API endpoints

### Design System
- **Color Palette**: Custom Sonoma AI Hub branding with primary (#EC4899), secondary (#8B5CF6), and accent (#A855F7) colors
- **Typography**: Inter font family with consistent sizing and spacing
- **Component Library**: Comprehensive UI component system with consistent theming
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

## External Dependencies

### Third-Party APIs
- **OpenRouter AI Service**: Primary AI provider for chat functionality using Llama 3.1 8B model
- **Rate Limiting**: Express rate limiting for API protection

### Database Services  
- **Neon Database**: Serverless PostgreSQL database with WebSocket support
- **Connection Pooling**: Connection pooling for database performance optimization

### Development Tools
- **Vite**: Development server and build tool with HMR support
- **ESBuild**: Production bundling for server-side code
- **Replit Integration**: Specialized plugins for Replit development environment

### UI and Styling Dependencies
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Icon library for consistent iconography

### File Processing
- **Sharp**: High-performance image processing library
- **Multer**: Multipart form data handling for file uploads
- **File Type Validation**: Support for images (jpg, png, gif), videos (mp4, mov), and audio (mp3, wav, m4a)

### Production Considerations
- **Environment Configuration**: Dotenv for environment variable management
- **Build Process**: Separate client and server build processes with optimized outputs
- **Asset Handling**: Attached assets directory for static file management