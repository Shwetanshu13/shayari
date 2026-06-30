import { Feather } from "lucide-react";

import { PublicFeed } from "@/components/public-feed";
import { getShayariCount, getShayarisPage } from "@/lib/shayaris";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [feed, totalShayaris] = await Promise.all([
    getShayarisPage({ limit: 10 }),
    getShayariCount(),
  ]);

  return (
    <main className="min-h-screen">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-6 pb-6 pt-16 text-center sm:px-10">
        <div className="mb-4 border border-[color:var(--border-ink)] p-3 text-[color:var(--ink)]">
          <Feather className="size-5" />
        </div>
        <p className="text-xs uppercase tracking-[0.45em] text-[color:var(--muted-ink)]">
          Single Author Collection
        </p>
        <h1 className="mt-5 font-display text-5xl leading-tight text-[color:var(--ink)] sm:text-6xl">
          Shayari on Parchment
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-[color:var(--muted-ink)] sm:text-lg">
          A quiet archive of Hindi and Urdu-flavored verse, arranged like hand-kept
          leaves in an old folio.
        </p>
        <p className="mt-8 border-y border-[color:var(--border-ink)] px-4 py-3 text-xs uppercase tracking-[0.3em] text-[color:var(--muted-ink)]">
          {totalShayaris} preserved entries
        </p>
      </section>

      <PublicFeed
        initialItems={feed.items.map((item) => ({
          ...item,
          createdAt: item.createdAt.toISOString(),
          updatedAt: item.updatedAt.toISOString(),
        }))}
        initialCursor={feed.nextCursor}
      />
    </main>
  );
}
