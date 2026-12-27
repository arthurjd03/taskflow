import { AppError } from "../../errors/app.error";
import { taskRepository } from "./task.repository";
import type { CreateTaskInput, UpdateTaskInput } from "./task.schema";

export const taskService = {
  async getTaskById(id: number) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw new AppError("Task não encontrada!", 404);
    }
    return task;
  },

  async getAllTasks() {
    return await taskRepository.findAll();
  },

  async createTask(data: CreateTaskInput) {
    return await taskRepository.create(data);
  },

  async updateTask(id: number, data: UpdateTaskInput) {
    await this.getTaskById(id);
    return taskRepository.update(id, data);
  },

  async deleteTask(id: number) {
    await this.getTaskById(id);
    return await taskRepository.delete(id);
  },
};
