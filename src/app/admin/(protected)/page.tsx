import Link from "next/link";
import { desc } from "drizzle-orm";

import { createShayariAction, deleteShayariAction } from "@/app/admin/actions";
import { db } from "@/db";
import { shayarisTable } from "@/db/schema";
import { formatDisplayDate } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const shayaris = await db.query.shayarisTable.findMany({
    orderBy: [desc(shayarisTable.id)],
  });

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-ink)]">
            Archive
          </p>
          <h2 className="mt-2 font-display text-2xl text-[color:var(--ink)]">
            Published Shayaris
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {shayaris.map((shayari) => (
            <article
              key={shayari.id}
              className="border border-[color:var(--border-ink)] p-5"
            >
              <div className="mb-3 text-xs uppercase tracking-[0.25em] text-[color:var(--muted-ink)]">
                {formatDisplayDate(shayari.createdAt)}
              </div>
              <pre className="line-clamp-5 whitespace-pre-wrap break-words font-body text-lg leading-8 text-[color:var(--ink)]">
                {shayari.content}
              </pre>
              <div className="mt-5 flex gap-3">
                <Link
                  href={`/admin/shayaris/${shayari.id}`}
                  className="border border-[color:var(--border-ink)] px-3 py-2 text-sm text-[color:var(--ink)] transition hover:bg-black/5 cursor-pointer"
                >
                  Edit
                </Link>
                <form action={deleteShayariAction}>
                  <input type="hidden" name="id" value={shayari.id} />
                  <button
                    type="submit"
                    className="border border-[color:var(--border-ink)] px-3 py-2 text-sm text-[color:var(--ink)] transition hover:bg-black/5 cursor-pointer"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className="h-fit border border-[color:var(--border-ink)] p-5">
        <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-ink)]">
          New Entry
        </p>
        <h2 className="mt-2 font-display text-2xl text-[color:var(--ink)]">
          Create Shayari
        </h2>

        <form action={createShayariAction} className="mt-5 flex flex-col gap-4">
          <textarea
            name="content"
            required
            rows={4}
            className="w-full border border-[color:var(--border-ink)] bg-transparent px-4 py-4 font-body text-lg leading-8 text-[color:var(--ink)] outline-none"
            placeholder="यहाँ अपनी शायरी लिखिए..."
          />

          <button
            type="submit"
            className="border border-[color:var(--border-ink)] bg-[color:var(--ink)] px-4 py-3 text-sm uppercase tracking-[0.2em] text-[color:var(--paper)] transition hover:opacity-90 cursor-pointer"
          >
            Save Shayari
          </button>
        </form>
      </aside>
    </div>
  );
}
