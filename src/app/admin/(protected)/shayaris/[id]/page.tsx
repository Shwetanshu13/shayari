import Link from "next/link";
import { notFound } from "next/navigation";

import { updateShayariAction } from "@/app/admin/actions";
import { getShayariById } from "@/lib/shayaris";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditShayariPage({ params }: PageProps) {
  const { id } = await params;
  const shayariId = Number(id);

  if (Number.isNaN(shayariId)) {
    notFound();
  }

  const shayari = await getShayariById(shayariId);

  if (!shayari) {
    notFound();
  }

  const action = updateShayariAction.bind(null, shayari.id);

  return (
    <section className="mx-auto w-full max-w-3xl border border-[color:var(--border-ink)] p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-ink)]">
            Revision
          </p>
          <h2 className="mt-2 font-display text-2xl text-[color:var(--ink)]">
            Edit Shayari #{shayari.id}
          </h2>
        </div>

        <Link
          href="/admin"
          className="border border-[color:var(--border-ink)] px-3 py-2 text-sm text-[color:var(--ink)] transition hover:bg-black/5"
        >
          Back
        </Link>
      </div>

      <form action={action} className="mt-6 flex flex-col gap-4">
        <textarea
          name="content"
          defaultValue={shayari.content}
          required
          rows={16}
          className="w-full border border-[color:var(--border-ink)] bg-transparent px-4 py-4 font-body text-lg leading-8 text-[color:var(--ink)] outline-none"
        />

        <button
          type="submit"
          className="border border-[color:var(--border-ink)] bg-[color:var(--ink)] px-4 py-3 text-sm uppercase tracking-[0.2em] text-[color:var(--paper)] transition hover:opacity-90"
        >
          Update Shayari
        </button>
      </form>
    </section>
  );
}
