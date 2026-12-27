import cors from "cors";
import express from "express";
import { env } from "./config/env";
import { taskRoutes } from "./modules/tasks/task.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL ?? "http://localhost:3001",
  }),
);

app.use(express.json());
app.use("/tasks", taskRoutes);
app.use(errorMiddleware);

export { app };
