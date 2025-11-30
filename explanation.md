# Sonoma AI Hub - Working Explanation

The Sonoma AI Hub project is a web application that combines a React-based frontend with an Express-based backend to provide a multimodal AI platform.

1.  **Frontend:** The frontend is responsible for providing the user interface and handling user interactions. It is built using React, TypeScript, Tailwind CSS, and Shadcn UI. The frontend components communicate with the backend API to access AI-powered features.
2.  **Backend:** The backend is responsible for handling API requests, processing data, and interacting with AI models. It is built using Node.js, Express.js, and TypeScript. The backend uses Drizzle ORM to interact with a PostgreSQL database.
3.  **AI Integration:** The backend integrates with the Google Gemini API to provide AI-powered features such as chatbot conversations and image captioning. The `server/services/gemini.ts` file encapsulates the logic for interacting with the Gemini API.
4.  **File Upload and Processing:** The application allows users to upload files for AI analysis. The `server/services/file-processor.ts` file handles the file processing logic.
5.  **Real-time Communication:** The application uses WebSockets for real-time communication, enabling features such as live chat.
6.  **Deployment:** The application is designed to be deployed on both Vercel and Netlify. The `vercel.json` and `netlify.toml` files contain the configuration for these platforms.

The user interacts with the frontend, which sends API requests to the backend. The backend processes these requests, interacts with the Google Gemini API or the database as needed, and returns the results to the frontend. The frontend then displays the results to the user.