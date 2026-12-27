import type { Request, Response } from "express";
import { taskService } from "./task.service";
import {
  taskIdParamSchema,
  createTaskSchema,
  updateTaskSchema,
} from "./task.schema";

export const taskController = {
  async getAll(req: Request, res: Response) {
    const tasks = await taskService.getAllTasks();

    return res.status(200).json(tasks);
  },

  async getById(req: Request, res: Response) {
    const { id } = taskIdParamSchema.parse(req.params);
    const task = await taskService.getTaskById(id);

    return res.json(task);
  },

  async create(req: Request, res: Response) {
    const data = createTaskSchema.parse(req.body);
    const task = await taskService.createTask(data);

    return res.status(201).json(task);
  },

  async update(req: Request, res: Response) {
    const { id } = taskIdParamSchema.parse(req.params);
    const data = updateTaskSchema.parse(req.body);

    const updatedTask = await taskService.updateTask(id, data);

    return res.json(updatedTask);
  },
  async delete(req: Request, res: Response) {
    const { id } = taskIdParamSchema.parse(req.params);
    await taskService.deleteTask(id);

    return res.status(204).send();
  },
};
