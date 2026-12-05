import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import organizationRoutes from "./routes/organizationRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";

const app = express();
const PORT = Number(process.env.PORT || 3001);

// Allow local and deployed frontend URLs
const allowedOrigins = [
  "http://localhost:5173",
];

if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL);
}

// Configure CORS
app.use(cors({
  origin: allowedOrigins
}));

// Allow the server to read JSON requests
app.use(express.json());

// Configure Clerk authentication
app.use(clerkMiddleware({
  authorizedParties: allowedOrigins
}));

// Organization and Employee API routes
app.use("/api/organization", organizationRoutes);
app.use("/api/employees", employeeRoutes);

// Test route
app.get("/", (_req, res) => {
  res.json({
    message: "Pixell River Financial API is running!"
  });
});

// Start the server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});