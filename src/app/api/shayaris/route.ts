import { NextResponse } from "next/server";

import { db } from "@/db";
import { shayarisTable } from "@/db/schema";
import { requireAdminSession } from "@/lib/auth-helpers";
import { getShayarisPage } from "@/lib/shayaris";
import { shayariSchema } from "@/lib/validations";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cursorValue = searchParams.get("cursor");
  const limitValue = searchParams.get("limit");
  const query = searchParams.get("q") ?? "";

  const data = await getShayarisPage({
    cursor: cursorValue ? Number(cursorValue) : null,
    limit: limitValue ? Number(limitValue) : 10,
    query,
  });

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  await requireAdminSession();

  const body = await request.json();
  const parsed = shayariSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const [shayari] = await db
    .insert(shayarisTable)
    .values({ content: parsed.data.content })
    .returning();

  return NextResponse.json(shayari, { status: 201 });
}
