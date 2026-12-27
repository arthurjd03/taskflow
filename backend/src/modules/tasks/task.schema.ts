import z from "zod";

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Título é obrigatório"),
});

export const updateTaskSchema = z
  .object({
    title: z.string().trim().min(1, "Título não pode ficar vazio").optional(),
    completed: z.boolean().optional(),
  })
  .refine((data) => data.title !== undefined || data.completed !== undefined, {
    message: "Informe um novo titulo ou completo para atualizar",
  });

export const taskIdParamSchema = z.object({
  id: z.coerce
    .number()
    .int()
    .positive("ID deve ser um número inteiro positivo"),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type TaskIdParam = z.infer<typeof taskIdParamSchema>;
