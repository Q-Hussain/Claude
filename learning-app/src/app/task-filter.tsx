"use client";

import { useState } from "react";
import { TaskItem } from "./task-item";

type Task = {
  id: number;
  title: string;
  done: boolean;
};

// The Server Component page fetches the full task list once from the
// database and hands it to this Client Component as a prop. Filtering then
// happens instantly in the browser with useState — no round trip, similar to
// filtering an already-loaded list client-side in a SPA rather than
// re-querying the server on every keystroke.
export function TaskFilter({ tasks }: { tasks: Task[] }) {
  const [query, setQuery] = useState("");

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-3">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter tasks..."
        className="rounded border border-black/10 px-3 py-2 dark:border-white/15 dark:bg-transparent"
      />

      {filtered.length === 0 ? (
        <p className="text-sm text-zinc-500">No tasks match.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {filtered.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  );
}
