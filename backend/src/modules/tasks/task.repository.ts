import { prisma } from "../../config/prisma";
import type { CreateTaskInput, UpdateTaskInput } from "./task.schema";

export const taskRepository = {
  async findAll() {
    return await prisma.task.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  },

  async findById(id: number) {
    return await prisma.task.findUnique({
      where: { id },
    });
  },

  async create(taskData: CreateTaskInput) {
    return await prisma.task.create({ data: taskData });
  },

  async update(id: number, updateData: UpdateTaskInput) {
    return await prisma.task.update({
      where: { id },
      data: updateData,
    });
  },

  async delete(id: number) {
    return await prisma.task.delete({
      where: { id },
    });
  },
};
