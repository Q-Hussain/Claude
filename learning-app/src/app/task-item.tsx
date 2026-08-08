"use client";

// Anything interactive (event handlers, state) needs "use client" at the top
// of the file. This opts the component (and its subtree) into shipping JS to
// the browser and rendering there, similar to reaching for a Blazor
// interactive component instead of a plain server-rendered Razor page.

import { useTransition } from "react";
import { toggleTask, deleteTask } from "./actions";

type Task = {
  id: number;
  title: string;
  done: boolean;
};

export function TaskItem({ task }: { task: Task }) {
  const [isPending, startTransition] = useTransition();

  return (
    <li
      className={`flex items-center gap-3 rounded border border-black/10 px-3 py-2 dark:border-white/15 ${
        isPending ? "opacity-50" : ""
      }`}
    >
      <input
        type="checkbox"
        checked={task.done}
        onChange={() =>
          startTransition(() => {
            toggleTask(task.id, !task.done);
          })
        }
        className="h-4 w-4"
      />
      <span className={`flex-1 ${task.done ? "line-through text-zinc-400" : ""}`}>
        {task.title}
      </span>
      <button
        onClick={() =>
          startTransition(() => {
            deleteTask(task.id);
          })
        }
        className="text-sm text-red-600 hover:underline dark:text-red-400"
      >
        Delete
      </button>
    </li>
  );
}
