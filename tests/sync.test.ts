import { describe, expect, it } from "vitest";
import { mutators } from "../src/lib/sync/mutators";
import { fakeTx } from "./fake-tx";

describe("mutators", () => {
  it("appends a new todo at the end", async () => {
    const tx = fakeTx();
    await mutators.createTodo(tx, { id: "a", listID: "l", text: "first", completed: false });
    await mutators.createTodo(tx, { id: "b", listID: "l", text: "second", completed: false });
    expect(tx.get("todo/b").sort).toBe(1);
  });

  it("ignores an update to a missing todo", async () => {
    const tx = fakeTx();
    await mutators.updateTodo(tx, { id: "missing", text: "x" });
    expect(tx.size()).toBe(0);
  });
});
