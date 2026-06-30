import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import leadRoutes from "./routes/leadRoutes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import taskRoutes from "./routes/taskRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "Mini CRM API is running" }));
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/companies", companyRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
