import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export function errorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Erro de validação",
      issues: err.issues,
    });
  }

  if (err instanceof Error && err.message === "Task não encontrada!") {
    return res.status(404).json({
      message: err.message,
    });
  }

  console.error(err);
  return res.status(500).json({
    message: "Erro interno do servidor",
  });
}
