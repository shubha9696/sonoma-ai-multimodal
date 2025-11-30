# Sonoma AI Hub - Question Bank

1.  **What is Sonoma AI Hub?**
    *   Sonoma AI Hub is a full-stack web application designed as a multimodal AI platform. It allows users to interact with AI-powered tools for various tasks, including chatbot conversations, image captioning, video analysis, and audio transcription.
2.  **What are the key features of Sonoma AI Hub?**
    *   AI Chat Widget, File Upload and Processing, Premium Preview, Responsive Layout, Authentication Context, Error Handling and Toasts, Mobile Optimization.
3.  **What is the architecture of Sonoma AI Hub?**
    *   The project follows a modern web application architecture with a clear separation between the frontend and backend. The frontend is built with React, TypeScript, Tailwind CSS, and Shadcn UI. The backend is built with Node.js, Express.js, and TypeScript. The backend uses Drizzle ORM to interact with a PostgreSQL database.
4.  **What technologies are used in Sonoma AI Hub?**
    *   TypeScript, React, Express, Node.js, Tailwind CSS, Shadcn UI, Drizzle ORM, Google Gemini API, Vite, Netlify, Vercel, PostgreSQL.
5.  **How does the frontend communicate with the backend?**
    *   The frontend components communicate with the backend API to access AI-powered features.
6.  **What is the role of the `server/services/gemini.ts` file?**
    *   The `server/services/gemini.ts` file encapsulates the logic for interacting with the Google Gemini API.
7.  **What is Drizzle ORM used for?**
    *   Drizzle ORM is used for database interactions, with the schema defined in `shared/schema.ts`.
8.  **How is the application deployed?**
    *   The application is designed to be deployed on both Vercel (using `vercel.json` and `build-vercel.js`) and Netlify (using `netlify.toml`).
9.  **What is the purpose of the `vercel.json` and `netlify.toml` files?**
    *   The `vercel.json` and `netlify.toml` files contain the configuration for deploying the application on Vercel and Netlify, respectively.
10. **What is the role of the `file-processor.ts` file?**
    *   The `server/services/file-processor.ts` file handles the file processing logic.