# Sonoma AI Hub

Sonoma AI Hub is an immersive full-stack web application designed as a multimodal AI platform. It provides users with AI-powered chat capabilities, file upload and processing features, and a modern, responsive interface for exploring AI tools and premium offerings.

## Features

- **AI Chat Widget**: Interactive chat interface integrated with OpenRouter for multimodal AI conversations, supporting text and potentially file-based inputs.
- **File Upload and Processing**: Secure file upload zone with tool tabs for handling various file types, processed via backend services for AI analysis or storage.
- **Premium Preview**: Teaser components showcasing premium AI features and subscriptions.
- **Responsive Layout**: Modern UI with navigation bar, footer, and pages for Home, About, and Contact. Built with shadcn/ui components for accessibility and animations.
- **Authentication Context**: Basic auth setup ready for user sessions (extendable for full auth flows).
- **Error Handling and Toasts**: Built-in notifications and form handling with React Hook Form and Zod validation.
- **Mobile Optimization**: Hooks for mobile detection and responsive design.

The app emphasizes an exceptional user experience with animated elements, carousels, charts, and immersive design elements tailored for AI exploration.

## Tech Stack

### Frontend
- **React** with TypeScript for component-based architecture.
- **Vite** for fast development and building.
- **Tailwind CSS** for styling, with PostCSS configuration.
- **shadcn/ui** for reusable UI components (e.g., buttons, dialogs, toasts, accordions).
- **TanStack Query** for data fetching, caching, and mutations.
- **React Hook Form** with resolvers for form management.
- **Radix UI** primitives for accessible interactions.

### Backend
- **Node.js** with Express.js for API routing and server logic.
- **TypeScript** for type safety.
- **Drizzle ORM** for database interactions (schema in `shared/schema.ts`).
- **tsx** for running TypeScript directly in development.
- Services for file processing and OpenRouter API integration.

### Database
- **PostgreSQL** (via Drizzle Kit for migrations).

### Deployment
- **Vercel** (with `vercel.json` and `build-vercel.js` for serverless functions).
- **Netlify** (with `netlify.toml` and edge functions for chat, upload, contact, health checks).
- **Storage**: Configured for file handling (e.g., via `server/storage.ts`).

### Other Tools
- **OpenRouter**: For AI model access and multimodal processing.
- **Cross-env**: For environment variable handling across platforms.

## Prerequisites

Before installing and running the app:

1. **Node.js**: Version 18+ (includes npm).
2. **PostgreSQL**: Set up a local or cloud instance (e.g., Supabase, Neon).
3. **Git**: For cloning the repository.
4. **Environment Variables**: API keys for OpenRouter and database connection.

## Installation

1. **Clone the Repository**:
   ```
   git clone <repository-url>
   cd SonomaAIHub
   ```

2. **Install Dependencies**:
   ```
   npm install
   ```
   This installs all frontend and backend dependencies from `package.json`.

3. **Set Up Environment Variables**:
   Create a `.env` file in the root directory with the following (replace placeholders):
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/sonoma_db"
   OPENROUTER_API_KEY="your_openrouter_api_key_here"
   NODE_ENV="development"
   # Add other vars as needed, e.g., for storage or auth
   ```
   - Get OpenRouter API key from [openrouter.ai](https://openrouter.ai).
   - Update `DATABASE_URL` for your Postgres setup.

4. **Database Setup**:
   - Run migrations to create tables:
     ```
     npm run db:push
     ```
   This uses Drizzle Kit to push schema changes from `shared/schema.ts`.

5. **Type Check** (Optional):
   ```
   npm run check
   ```
   Ensures TypeScript compiles without errors.

## Running the Application

### Development Mode
Start the development server (runs both frontend build and backend):
```
npm run dev
```
- Backend: Runs on `http://localhost:3000` (or configured port).
- Frontend: Vite dev server proxies API calls.
- Access the app at `http://localhost:5173` (default Vite port; check console for exact).

Hot reload enabled for both client and server changes.

### Production Build and Start
1. **Build the Project**:
   ```
   npm run build
   ```
   Outputs static assets to `public/` or dist (Vite config).

2. **Start Production Server**:
   ```
   npm run start
   ```
   Runs the built app via `api/index.js` on `http://localhost:3000`.

For Vercel-specific build:
```
npm run build:vercel
```

### Testing on Different PCs
The setup is cross-platform (Windows, macOS, Linux) thanks to `cross-env`. Follow the same installation steps:

1. Ensure Node.js and Postgres are installed on the target PC.
2. Clone the repo and run `npm install`.
3. Configure `.env` with PC-specific DB URL and API keys (e.g., use a cloud DB like Supabase for easy sharing).
4. Run `npm run db:push` if using a shared DB.
5. Start with `npm run dev` or build/start for prod.
6. If firewall issues, ensure ports 3000/5173 are open.
7. For cloud DB, no local Postgres needed—just update `DATABASE_URL`.

If deploying to Vercel/Netlify:
- Push to GitHub.
- Connect repo in Vercel/Netlify dashboard.
- Add env vars in platform settings (DATABASE_URL, OPENROUTER_API_KEY).
- Deploy automatically on push.

## Project Structure
```
SonomaAIHub/
├── client/          # React frontend (Vite + TS)
├── server/          # Node/Express backend (TS)
├── api/             # Production entry and Netlify functions
├── shared/          # Shared DB schema (Drizzle)
├── public/          # Built static assets
├── .env             # Environment variables
├── package.json     # Dependencies and scripts
├── vercel.json      # Vercel config
└── netlify.toml     # Netlify config
```

## Contributing
- Fork the repo and create a feature branch.
- Run `npm run dev` for local testing.
- Commit changes and push.
- Open a PR.

## License
MIT License. See the LICENSE file for details.

## Support
For issues, open a GitHub issue or contact via the app's contact page.
