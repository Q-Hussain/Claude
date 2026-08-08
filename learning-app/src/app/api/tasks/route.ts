import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// A Route Handler is the App Router's equivalent of an ASP.NET Web API
// controller action: one file, one route (here /api/tasks), one exported
// function per HTTP verb instead of one method per [HttpGet]/[HttpPost].
//
// The page itself uses Server Actions for its mutations (see actions.ts) —
// this route exists so you can compare the two styles and hit the same data
// from an external client (curl, a mobile app, Postman) the way you would
// with a traditional REST API.

export async function GET() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const title = String(body.title ?? "").trim();

  if (!title) {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }

  const task = await prisma.task.create({ data: { title } });
  return NextResponse.json(task, { status: 201 });
}
