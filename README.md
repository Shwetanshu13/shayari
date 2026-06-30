# Shayari on Parchment

A minimal single-author shayari publishing site built with Next.js App Router, PostgreSQL, Drizzle ORM, Auth.js, and Tailwind CSS.

## Stack

- Next.js 16 App Router
- PostgreSQL
- Drizzle ORM
- Auth.js / NextAuth credentials auth with database sessions
- Tailwind CSS 4
- `pnpm`

## Features

- Public infinite-scroll shayari feed
- Keyword search that works against Hindi/Devanagari text via PostgreSQL `ILIKE`
- Medieval parchment-inspired reading experience
- Protected `/admin` area with custom login
- Shayari create, edit, and delete flows
- Super-admin-only admin account management
- Drizzle schema and generated SQL migration included

## Environment

Copy `.env.example` to `.env.local` and fill in real values:

```bash
DATABASE_URL=postgres://postgres:postgres@localhost:5432/shayari
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-with-a-long-random-secret
ADMIN_NAME=Head Poet
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace-with-a-strong-password
ADMIN_ROLE=super_admin
```

## Setup

```bash
pnpm install
pnpm db:migrate
pnpm db:seed-admin
pnpm dev
```

Open `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` for the admin panel.

## Useful Commands

```bash
pnpm lint
pnpm build
pnpm db:generate
pnpm db:migrate
pnpm db:push
pnpm db:studio
pnpm db:seed-admin
```

## Notes

- The codebase is implemented in TypeScript because your execution checklist explicitly asked for TypeScript project setup, even though the earlier stack line mentioned JavaScript.
- `/admin` route protection is handled with `proxy.ts`, while route handlers and server actions also perform server-side auth checks.
