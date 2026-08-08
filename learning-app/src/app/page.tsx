import { prisma } from "@/lib/prisma";
import { createTask } from "./actions";
import { TaskFilter } from "./task-filter";

// This is a Server Component (the default in the App Router — no directive
// needed). It runs only on the server, can talk to the database directly,
// and never ships its own JS to the browser. It's the closest thing to a
// Razor Page's code-behind: render logic and data access live together,
// and the client just receives finished HTML.
export default async function Home() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col gap-8 px-6 py-16">
      <header>
        <h1 className="text-2xl font-semibold">Task Tracker</h1>
        <p className="text-sm text-zinc-500">
          A minimal Next.js + Prisma app for learning the App Router.
        </p>
      </header>

      {/* This form works even with JavaScript disabled: the browser submits
          it as a normal POST, and Next.js routes it to the createTask
          Server Action on the server — no client-side fetch required. */}
      <form action={createTask} className="flex gap-2">
        <input
          type="text"
          name="title"
          placeholder="Add a task..."
          required
          className="flex-1 rounded border border-black/10 px-3 py-2 dark:border-white/15 dark:bg-transparent"
        />
        <button
          type="submit"
          className="rounded bg-foreground px-4 py-2 text-sm font-medium text-background"
        >
          Add
        </button>
      </form>

      <TaskFilter tasks={tasks} />
    </div>
  );
}
