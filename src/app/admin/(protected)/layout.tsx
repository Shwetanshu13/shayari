import Link from "next/link";

import { SignOutButton } from "@/components/admin/auth-button";
import { requireAdminSession } from "@/lib/auth-helpers";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();

  return (
    <div className="min-h-screen bg-[color:var(--paper)]">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-8 sm:px-10">
        <header className="flex flex-col gap-5 border-b border-[color:var(--border-ink)] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted-ink)]">
              Rajiv Ranjan Sinha
            </p>
            <h1 className="mt-2 font-display text-3xl text-[color:var(--ink)]">
              Shayari Management
            </h1>
            <p className="mt-2 text-sm text-[color:var(--muted-ink)]">
              Signed in as {session.user.name} ({session.user.role})
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="border border-[color:var(--border-ink)] px-3 py-2 text-sm text-[color:var(--ink)] transition hover:bg-black/5"
            >
              View site
            </Link>
            <SignOutButton />
          </div>
        </header>

        <nav className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/admin"
            className="border border-[color:var(--border-ink)] px-3 py-2 text-[color:var(--ink)] transition hover:bg-black/5"
          >
            Shayaris
          </Link>
          <Link
            href="/admin/admins"
            className="border border-[color:var(--border-ink)] px-3 py-2 text-[color:var(--ink)] transition hover:bg-black/5"
          >
            Admins
          </Link>
        </nav>

        {children}
      </div>
    </div>
  );
}
