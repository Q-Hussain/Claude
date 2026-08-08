"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

// Server Actions are plain async functions that run only on the server.
// Calling one from a <form action={...}> or an onClick handler in a Client
// Component is the closest Next.js equivalent to wiring a button straight to
// a C# method call, no hand-written API endpoint required.

export async function createTask(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return;

  await prisma.task.create({ data: { title } });

  // Server Components cache their rendered output; this tells Next.js the
  // "/" route's data is stale so it re-fetches and re-renders.
  revalidatePath("/");
}

export async function toggleTask(id: number, done: boolean) {
  await prisma.task.update({ where: { id }, data: { done } });
  revalidatePath("/");
}

export async function deleteTask(id: number) {
  await prisma.task.delete({ where: { id } });
  revalidatePath("/");
}
