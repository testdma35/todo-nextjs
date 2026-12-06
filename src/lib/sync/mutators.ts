import type { WriteTransaction } from "replicache";
import { getTodo, putTodo, type Todo, type TodoUpdate } from "./todo";

export type M = typeof mutators;

export const mutators = {
  async createTodo(tx: WriteTransaction, todo: Omit<Todo, "sort">) {
    const todos = await tx.scan({ prefix: "todo/" }).values().toArray();
    const sort = todos.length === 0 ? 0 : Math.max(...todos.map((t) => (t as Todo).sort)) + 1;
    await putTodo(tx, { ...todo, sort });
  },

  async updateTodo(tx: WriteTransaction, update: TodoUpdate) {
    const prev = await getTodo(tx, update.id);
    if (prev === undefined) {
      console.info(`Todo ${update.id} not found`);
      return;
    }
    await putTodo(tx, { ...prev, ...update });
  },

  async deleteTodo(tx: WriteTransaction, id: string) {
    await tx.del(`todo/${id}`);
  },

  async clearCompleted(tx: WriteTransaction, { listID }: { listID: string }) {
    for await (const todo of tx.scan({ prefix: "todo/" }).values()) {
      const t = todo as Todo;
      if (t.listID === listID && t.completed) await tx.del(`todo/${t.id}`);
    }
  },
};
