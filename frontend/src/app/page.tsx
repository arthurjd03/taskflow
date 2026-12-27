"use client";

import { useEffect, useState, FormEvent } from "react";
import {
  listTasks,
  createTask,
  toggleTask,
  deleteTask,
  type Task,
} from "@/services/tasks.service";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [filterQuery, setFilterQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const normalizedQuery = filterQuery.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    if (!normalizedQuery) return true;

    const isPureNumber = /^\d+$/.test(normalizedQuery);
    const matchesId = isPureNumber && task.id === Number(normalizedQuery);
    const matchesTitle = task.title.toLowerCase().includes(normalizedQuery);

    return matchesId || matchesTitle;
  });

  const completedCount = tasks.filter((task) => task.completed).length;

  async function loadTasks() {
    try {
      setError(null);
      setLoading(true);
      const data = await listTasks();
      setTasks(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro ao carregar tarefas.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    try {
      setError(null);
      setSubmitting(true);
      const created = await createTask(trimmed);
      setTasks((prev) => [created, ...prev]);
      setNewTitle("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao criar tarefa.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggle(task: Task) {
    try {
      setError(null);
      const updated = await toggleTask(task.id, !task.completed);
      setTasks((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro ao atualizar tarefa.",
      );
    }
  }

  async function handleDelete(id: number) {
    try {
      setError(null);
      await deleteTask(id);
      setTasks((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao excluir tarefa.");
    }
  }

  return (
    <main className="min-h-screen w-full px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      <div className="mx-auto w-full max-w-3xl">
        {/* Cabeçalho */}
        <header className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
              TaskFlow
            </h1>
            <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400 sm:text-base">
              Organize suas tarefas diárias com rapidez e foco.
            </p>
          </div>

          {!loading && tasks.length > 0 && (
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 sm:text-sm">
              <span>
                {completedCount} de {tasks.length} concluídas
              </span>
            </div>
          )}
        </header>

        {/* Formulário de criação (empilhado no mobile, lado a lado a partir de sm) */}
        <section className="mb-6 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-5">
          <form
            onSubmit={handleCreate}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="O que precisa ser feito?"
              disabled={submitting}
              className="w-full flex-1 rounded-lg border border-zinc-300 bg-transparent px-4 py-3 text-base text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-600 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-800"
            />
            <button
              type="submit"
              disabled={submitting || !newTitle.trim()}
              className="w-full rounded-lg bg-zinc-900 px-6 py-3 text-base font-medium text-white transition hover:bg-zinc-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 sm:w-auto sm:shrink-0"
            >
              {submitting ? "Salvando..." : "Adicionar"}
            </button>
          </form>
        </section>

        {/* Estado de Erro */}
        {error && (
          <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3.5 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between">
            <span>{error}</span>
            <button
              type="button"
              onClick={loadTasks}
              className="w-fit font-medium underline underline-offset-2 hover:text-red-900 dark:hover:text-red-100"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {/* Filtro por ID ou texto */}
        <div className="mb-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filtrar por ID (ex.: 3) ou texto..."
            className="w-full flex-1 rounded-lg border border-zinc-300 bg-transparent px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-600 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-800 sm:text-base"
          />
          {filterQuery && (
            <button
              type="button"
              onClick={() => setFilterQuery("")}
              className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:w-auto sm:shrink-0"
            >
              Limpar filtro
            </button>
          )}
        </div>

        {/* Estado de Loading */}
        {loading ? (
          <div className="rounded-xl border border-zinc-200 px-6 py-12 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400 sm:text-base">
            Carregando tarefas...
          </div>
        ) : tasks.length === 0 ? (
          /* Estado Vazio (sem tarefas no banco) */
          <div className="rounded-xl border border-dashed border-zinc-300 px-6 py-14 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400 sm:text-base">
            Nenhuma tarefa por aqui ainda. Crie a primeira acima!
          </div>
        ) : filteredTasks.length === 0 ? (
          /* Estado Vazio (filtro sem resultados) */
          <div className="rounded-xl border border-dashed border-zinc-300 px-6 py-14 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400 sm:text-base">
            Nenhuma tarefa encontrada para{" "}
            <span className="font-medium text-zinc-700 dark:text-zinc-200">
              &ldquo;{filterQuery}&rdquo;
            </span>
            .
          </div>
        ) : (
          /* Lista de Tarefas */
          <ul className="space-y-3">
            {filteredTasks.map((task) => (
              <li
                key={task.id}
                className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <label className="flex flex-1 cursor-pointer items-start gap-3.5 sm:items-center">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggle(task)}
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-zinc-900 dark:accent-zinc-100 sm:mt-0"
                  />
                  <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                    <span className="w-fit rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                      #{task.id}
                    </span>
                    <span
                      className={`wrap-break-words text-base leading-snug ${
                        task.completed
                          ? "text-zinc-400 line-through dark:text-zinc-500"
                          : "text-zinc-900 dark:text-zinc-100"
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>
                </label>

                <button
                  type="button"
                  onClick={() => handleDelete(task.id)}
                  className="self-end rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50 sm:self-center"
                >
                  Excluir
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
