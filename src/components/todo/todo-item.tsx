import { useState } from "react";
import type { Replicache } from "replicache";
import type { M } from "../../lib/sync/mutators";
import type { Todo } from "../../lib/sync/todo";

export function TodoItem({ rep, todo }: { rep: Replicache<M>; todo: Todo }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const save = () => {
    setEditing(false);
    if (text.trim() === "") {
      void rep.mutate.deleteTodo(todo.id);
      return;
    }
    void rep.mutate.updateTodo({ id: todo.id, text: text.trim() });
  };

  return (
    <li className={todo.completed ? "completed" : undefined}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => rep.mutate.updateTodo({ id: todo.id, completed: !todo.completed })}
      />
      {editing ? (
        <input autoFocus value={text} onBlur={save} onChange={(e) => setText(e.target.value)} />
      ) : (
        <label onDoubleClick={() => setEditing(true)}>{todo.text}</label>
      )}
      <button aria-label="Delete todo" onClick={() => rep.mutate.deleteTodo(todo.id)}>
        <img alt="" src="/assets/icons/trash.svg" />
      </button>
    </li>
  );
}
