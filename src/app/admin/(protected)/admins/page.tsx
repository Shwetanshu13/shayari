import { desc } from "drizzle-orm";

import { createAdminAction, deleteAdminAction } from "@/app/admin/actions";
import { db } from "@/db";
import { usersTable } from "@/db/schema";
import { requireSuperAdminSession } from "@/lib/auth-helpers";
import { formatDisplayDate } from "@/lib/utils";

export default async function AdminUsersPage() {
  const session = await requireSuperAdminSession();
  const admins = await db.query.usersTable.findMany({
    orderBy: [desc(usersTable.createdAt)],
  });

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-ink)]">
            Keepers
          </p>
          <h2 className="mt-2 font-display text-2xl text-[color:var(--ink)]">
            Admin Accounts
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {admins.map((admin) => (
            <article
              key={admin.id}
              className="flex flex-col gap-3 border border-[color:var(--border-ink)] p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-display text-xl text-[color:var(--ink)]">
                  {admin.name}
                </h3>
                <p className="mt-1 text-sm text-[color:var(--muted-ink)]">
                  {admin.email}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[color:var(--muted-ink)]">
                  {admin.role} • {formatDisplayDate(admin.createdAt)}
                </p>
              </div>

              {admin.id !== session.user.id ? (
                <form action={deleteAdminAction}>
                  <input type="hidden" name="id" value={admin.id} />
                  <button
                    type="submit"
                    className="border border-[color:var(--border-ink)] px-3 py-2 text-sm text-[color:var(--ink)] transition hover:bg-black/5"
                  >
                    Remove
                  </button>
                </form>
              ) : (
                <div className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted-ink)]">
                  Current account
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <aside className="h-fit border border-[color:var(--border-ink)] p-5">
        <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-ink)]">
          Invite
        </p>
        <h2 className="mt-2 font-display text-2xl text-[color:var(--ink)]">
          Add Admin
        </h2>

        <form action={createAdminAction} className="mt-5 flex flex-col gap-4">
          <input
            name="name"
            required
            placeholder="Name"
            className="border border-[color:var(--border-ink)] bg-transparent px-4 py-3 text-sm text-[color:var(--ink)] outline-none placeholder:text-[color:var(--muted-ink)]"
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Email"
            className="border border-[color:var(--border-ink)] bg-transparent px-4 py-3 text-sm text-[color:var(--ink)] outline-none placeholder:text-[color:var(--muted-ink)]"
          />
          <input
            name="password"
            type="password"
            required
            placeholder="Password"
            className="border border-[color:var(--border-ink)] bg-transparent px-4 py-3 text-sm text-[color:var(--ink)] outline-none placeholder:text-[color:var(--muted-ink)]"
          />
          <select
            name="role"
            defaultValue="admin"
            className="border border-[color:var(--border-ink)] bg-transparent px-4 py-3 text-sm text-[color:var(--ink)] outline-none"
          >
            <option value="admin">Admin</option>
            <option value="super_admin">Super Admin</option>
          </select>

          <button
            type="submit"
            className="border border-[color:var(--border-ink)] bg-[color:var(--ink)] px-4 py-3 text-sm uppercase tracking-[0.2em] text-[color:var(--paper)] transition hover:opacity-90 cursor-pointer"
          >
            Create Admin
          </button>
        </form>
      </aside>
    </div>
  );
}
