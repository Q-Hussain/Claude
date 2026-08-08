# Task Tracker — a Next.js learning project

A small full-stack CRUD app built to learn the Next.js App Router,
written for someone coming from a .NET / ASP.NET background.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Prisma** + **SQLite** as the ORM/database (closest thing to EF Core + LocalDB)

## Getting started

```bash
npm install       # also runs `prisma generate`
cp .env.example .env
npm run dev        # also runs `prisma migrate deploy`, creating dev.db on first run
```

Open [http://localhost:3000](http://localhost:3000). Add, complete, filter, and
delete tasks — everything persists to `prisma/dev.db`.

Try the REST API directly too:

```bash
curl http://localhost:3000/api/tasks
curl -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d '{"title":"Learn Server Actions"}'
```

## Where to look, and the .NET equivalent of each piece

| File | What it demonstrates | Closest .NET/ASP.NET concept |
|---|---|---|
| `prisma/schema.prisma` | Declarative data model, migrations | EF Core `DbContext` model + `dotnet ef migrations` |
| `src/lib/prisma.ts` | A singleton client reused across hot reloads | A singleton service registered in DI (`AddSingleton`) |
| `src/app/page.tsx` | **Server Component** — runs only on the server, fetches from the DB directly in the component, no API call needed | A Razor Page/MVC view with data access in the code-behind |
| `src/app/actions.ts` | **Server Actions** (`"use server"`) — functions callable from a `<form>` or a button click that run on the server | Calling a C# method directly from a Blazor Server component; no hand-written endpoint |
| `src/app/api/tasks/route.ts` | **Route Handler** — one file, one route, one function per HTTP verb | An ASP.NET Web API controller action (`[HttpGet]`, `[HttpPost]`) |
| `src/app/task-item.tsx`, `task-filter.tsx` | **Client Components** (`"use client"`) — interactive, ship JS to the browser, use React state | A Blazor *interactive* (WASM/Server) component, as opposed to a static server-rendered page |
| `src/proxy.ts` | Runs before every matched request (Next.js 16's renamed successor to `middleware.ts`) | ASP.NET Core middleware in `Program.cs` (`app.Use(...)`) |
| File-based routes under `src/app/` | URL → file mapping by folder convention | Razor Pages' file-based routing (more so than attribute-routed MVC) |

## The one big mental shift

In ASP.NET you typically draw a hard line between server code (controllers,
services, EF) and client code (a separate SPA, or Razor views with sprinkles
of JS). In the Next.js App Router, **Server and Client Components live in the
same component tree**, and you choose the boundary per-file with the
`"use client"` directive. Everything is a Server Component by default —
you opt *into* client-side JS only where you need interactivity (forms with
local state, filters, buttons with `onClick`), not the other way around.

## Learn more

- [Next.js docs](https://nextjs.org/docs)
- [Next.js "Learn" course](https://nextjs.org/learn) — the official interactive tutorial
- [Prisma docs](https://www.prisma.io/docs)
