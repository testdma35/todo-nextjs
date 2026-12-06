import { useSubscribe } from "replicache-react";
import type { Replicache } from "replicache";
import { TodoItem } from "./todo-item";
import type { M } from "../../lib/sync/mutators";
import { listTodos, type Todo } from "../../lib/sync/todo";

export function TodoList({ rep, listID }: { rep: Replicache<M>; listID: string }) {
  const todos = useSubscribe(rep, (tx) => listTodos(tx, listID), { default: [] as Todo[] });
  const remaining = todos.filter((t) => !t.completed).length;

  if (todos.length === 0) {
    return <p className="empty">Nothing to do yet.</p>;
  }

  return (
    <section aria-label="Todos">
      <header>
        <h2>{remaining} left</h2>
        <button onClick={() => rep.mutate.clearCompleted({ listID })}>Clear completed</button>
      </header>
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} rep={rep} todo={todo} />
        ))}
      </ul>
    </section>
  );
}
