import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import tasksRouter from "./routes/tasks";
import { errorHandler } from "./middleware/errorHandler";

dotenv.config();

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(express.json());

const origin = process.env.ORIGIN || "*";
app.use(cors({ origin }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "todo-backend", time: new Date().toISOString() });
});

app.use("/tasks", tasksRouter);

// Global error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
