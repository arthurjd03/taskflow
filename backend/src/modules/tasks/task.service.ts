import { taskRepository } from "./task.repository";
import type { CreateTaskInput, UpdateTaskInput } from "./task.schema";

export const taskService = {
  async getTaskById(id: number) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw new Error("Task não encontrada!");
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
    this.getTaskById(id);
    return taskRepository.update(id, data);
  },

  async deleteTask(id: number) {
    this.getTaskById(id);
    return await taskRepository.delete(id);
  },
};
