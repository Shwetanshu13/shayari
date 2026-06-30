"use client";

import { Search, X } from "lucide-react";
import { useDeferredValue, useEffect, useRef, useState, useTransition } from "react";



type ShayariItem = {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
};

type FeedResponse = {
  items: ShayariItem[];
  nextCursor: number | null;
};

export function PublicFeed({
  initialItems,
  initialCursor,
}: {
  initialItems: ShayariItem[];
  initialCursor: number | null;
}) {
  const [items, setItems] = useState(initialItems);
  const [nextCursor, setNextCursor] = useState<number | null>(initialCursor);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const firstQueryRunRef = useRef(true);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    if (firstQueryRunRef.current) {
      firstQueryRunRef.current = false;
      if (!deferredQuery.trim()) {
        return;
      }
    }

    if (!searchOpen && !deferredQuery.trim()) {
      return;
    }

    startTransition(async () => {
      const params = new URLSearchParams({ limit: "10" });

      if (deferredQuery.trim()) {
        params.set("q", deferredQuery.trim());
      }

      const response = await fetch(`/api/shayaris?${params.toString()}`, {
        cache: "no-store",
      });

      if (!response.ok) {
        return;
      }

      const data: FeedResponse = await response.json();
      setItems(data.items);
      setNextCursor(data.nextCursor);
    });
  }, [deferredQuery, searchOpen]);

  useEffect(() => {
    const node = sentinelRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry?.isIntersecting || isLoadingMore || nextCursor === null) {
          return;
        }

        setIsLoadingMore(true);

        const params = new URLSearchParams({
          limit: "10",
          cursor: String(nextCursor),
        });

        if (deferredQuery.trim()) {
          params.set("q", deferredQuery.trim());
        }

        fetch(`/api/shayaris?${params.toString()}`, {
          cache: "no-store",
        })
          .then(async (response) => {
            if (!response.ok) {
              return null;
            }

            return (await response.json()) as FeedResponse;
          })
          .then((data) => {
            if (!data) {
              return;
            }

            setItems((current) => [...current, ...data.items]);
            setNextCursor(data.nextCursor);
          })
          .finally(() => {
            setIsLoadingMore(false);
          });
      },
      { rootMargin: "240px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [deferredQuery, isLoadingMore, nextCursor]);

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 pb-24 pt-8 sm:px-10">
      <div className="flex items-center justify-between border-b border-[color:var(--border-ink)] pb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted-ink)]">
            Shayari Archive
          </p>
          <h2 className="mt-2 font-display text-3xl text-[color:var(--ink)] sm:text-4xl">
            Alfaz on Parchment
          </h2>
        </div>

        <button
          type="button"
          aria-label={searchOpen ? "Close search" : "Open search"}
          className="border border-[color:var(--border-ink)] p-2 text-[color:var(--ink)] transition hover:bg-black/5"
          onClick={() => {
            setSearchOpen((value) => !value);
            if (searchOpen) {
              setQuery("");
            }
          }}
        >
          {searchOpen ? <X className="size-4" /> : <Search className="size-4" />}
        </button>
      </div>

      {searchOpen ? (
        <label className="block border-b border-[color:var(--border-ink)] pb-3">
          <span className="sr-only">Search shayari</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Hindi ya kisi lafz se talash kijiye..."
            className="w-full bg-transparent font-serif text-base text-[color:var(--ink)] outline-none placeholder:text-[color:var(--muted-ink)]"
          />
        </label>
      ) : null}

      <div className="flex flex-col gap-8">
        {items.map((shayari) => (
          <article
            key={shayari.id}
            className="archeological-paper relative p-8 sm:p-10"
          >
            <div className="absolute left-4 top-4 sm:left-6 sm:top-6 text-[color:var(--border-ink)] opacity-30 mix-blend-multiply">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 13.9111L11.0889 11.8222V7H6.2V11.8222H8.28889L6.2 13.9111H9ZM16.8 13.9111L18.8889 11.8222V7H14V11.8222H16.0889L14 13.9111H16.8Z" />
              </svg>
            </div>
            
            <pre className="archeological-ink relative z-10 mt-6 whitespace-pre-wrap break-words bg-transparent font-body text-xl leading-9">
              {shayari.content}
            </pre>
          </article>
        ))}
      </div>

      {!items.length ? (
        <div className="border border-[color:var(--border-ink)] p-6 text-center text-sm text-[color:var(--muted-ink)]">
          No shayari matched that search.
        </div>
      ) : null}

      <div ref={sentinelRef} className="h-8" />

      <div className="text-center text-xs uppercase tracking-[0.3em] text-[color:var(--muted-ink)]">
        {isPending || isLoadingMore
          ? "Ink is still settling..."
          : nextCursor === null
            ? "You have reached the end of the scroll."
            : "Continue reading"}
      </div>
    </section>
  );
}
