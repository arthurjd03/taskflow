import cors from "cors"
import express from "express";
import { taskRoutes } from "./modules/tasks/task.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL ?? "http://localhost:3000"
  }))

app.use(express.json());
app.use("/tasks", taskRoutes);
app.use(errorMiddleware);

export { app };
