# Sonoma AI Hub - Project Overview

Sonoma AI Hub is a full-stack web application designed as a multimodal AI platform. It allows users to interact with AI-powered tools for various tasks, including chatbot conversations, image captioning, video analysis, and audio transcription. The platform also offers premium AI features and subscription options.

## Key Features:

*   **AI Chat Widget:** An interactive chat interface for multimodal AI conversations, supporting text and file-based inputs (powered by Google Gemini).
*   **File Upload and Processing:** A secure file upload zone with tool tabs for handling various file types, processed via backend services for AI analysis or storage.
*   **Premium Preview:** Teaser components showcasing premium AI features and subscriptions.
*   **Responsive Layout:** A modern and responsive UI built with Shadcn UI components, ensuring accessibility and smooth animations.
*   **Authentication Context:** Basic authentication setup ready for user sessions (extendable for full auth flows).
*   **Error Handling and Toasts:** Built-in notifications and form handling with React Hook Form and Zod validation.
*   **Mobile Optimization:** Hooks for mobile detection and responsive design.

## Architecture:

The project follows a modern web application architecture with a clear separation between the frontend and backend.

*   **Frontend (Client):**
    *   Built with React and TypeScript for a component-based architecture.
    *   Vite is used for fast development and building.
    *   Tailwind CSS provides styling, with PostCSS configuration.
    *   Shadcn UI offers reusable UI components (e.g., buttons, dialogs, toasts, accordions).
    *   TanStack Query is used for data fetching, caching, and mutations.
    *   React Hook Form is used with resolvers for form management.
    *   Radix UI primitives are used for accessible interactions.
*   **Backend (Server):**
    *   Built with Node.js and Express.js for API routing and server logic.
    *   TypeScript ensures type safety.
    *   Drizzle ORM is used for database interactions, with the schema defined in `shared/schema.ts`.
    *   `tsx` is used for running TypeScript directly in development.
    *   Services are implemented for file processing and Google Gemini API integration.
*   **Database:**
    *   PostgreSQL is used as the database, with Drizzle Kit for migrations.
*   **Deployment:**
    *   The project is configured for deployment on both Vercel (using `vercel.json` and `build-vercel.js`) and Netlify (using `netlify.toml`).
    *   Storage is configured for file handling (e.g., via `server/storage.ts`).

## Technologies Used:

*   TypeScript
*   React
*   Express
*   Node.js
*   Tailwind CSS
*   Shadcn UI
*   Drizzle ORM
*   Google Gemini API
*   Vite
*   Netlify
*   Vercel
*   PostgreSQL