import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { db } from "@/db";
import { shayarisTable } from "@/db/schema";
import { requireAdminSession } from "@/lib/auth-helpers";
import { shayariSchema } from "@/lib/validations";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  await requireAdminSession();

  const { id } = await context.params;
  const shayariId = Number(id);
  const body = await request.json();
  const parsed = shayariSchema.safeParse(body);

  if (!parsed.success || Number.isNaN(shayariId)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const [shayari] = await db
    .update(shayarisTable)
    .set({ content: parsed.data.content, updatedAt: new Date() })
    .where(eq(shayarisTable.id, shayariId))
    .returning();

  if (!shayari) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  return NextResponse.json(shayari);
}

export async function DELETE(_: Request, context: RouteContext) {
  await requireAdminSession();

  const { id } = await context.params;
  const shayariId = Number(id);

  if (Number.isNaN(shayariId)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const [shayari] = await db
    .delete(shayarisTable)
    .where(eq(shayarisTable.id, shayariId))
    .returning();

  if (!shayari) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
