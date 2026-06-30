import { and, desc, ilike, lt, sql } from "drizzle-orm";

import { db } from "@/db";
import { shayarisTable } from "@/db/schema";
import { normalizeSearchQuery } from "@/lib/utils";

const DEFAULT_LIMIT = 10;

function isMissingShayarisTable(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "cause" in error &&
    typeof error.cause === "object" &&
    error.cause !== null &&
    "code" in error.cause
  ) {
    return error.cause.code === "42P01";
  }

  return false;
}

export async function getShayarisPage(input?: {
  cursor?: number | null;
  limit?: number;
  query?: string;
}) {
  const limit = Math.min(Math.max(input?.limit ?? DEFAULT_LIMIT, 1), 20);
  const cursor = input?.cursor ?? null;
  const query = normalizeSearchQuery(input?.query ?? "");

  const filters = [];

  if (cursor) {
    filters.push(lt(shayarisTable.id, cursor));
  }

  if (query) {
    filters.push(ilike(shayarisTable.content, `%${query}%`));
  }

  let items;

  try {
    items = await db
      .select()
      .from(shayarisTable)
      .where(filters.length ? and(...filters) : undefined)
      .orderBy(desc(shayarisTable.id))
      .limit(limit + 1);
  } catch (error) {
    if (isMissingShayarisTable(error)) {
      return {
        items: [],
        nextCursor: null,
      };
    }

    throw error;
  }

  const hasMore = items.length > limit;
  const sliced = hasMore ? items.slice(0, limit) : items;

  return {
    items: sliced,
    nextCursor: hasMore ? sliced[sliced.length - 1]?.id ?? null : null,
  };
}

export async function getShayariCount() {
  try {
    const result = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(shayarisTable);

    return result[0]?.count ?? 0;
  } catch (error) {
    if (isMissingShayarisTable(error)) {
      return 0;
    }

    throw error;
  }
}

export async function getShayariById(id: number) {
  try {
    return await db.query.shayarisTable.findFirst({
      where: (shayari, { eq }) => eq(shayari.id, id),
    });
  } catch (error) {
    if (isMissingShayarisTable(error)) {
      return null;
    }

    throw error;
  }
}
