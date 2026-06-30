"use server";

import bcrypt from "bcryptjs";
import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { shayarisTable, usersTable } from "@/db/schema";
import {
  requireAdminSession,
  requireSuperAdminSession,
} from "@/lib/auth-helpers";
import { adminUserSchema, shayariSchema } from "@/lib/validations";

export async function createShayariAction(formData: FormData) {
  await requireAdminSession();

  const parsed = shayariSchema.safeParse({
    content: formData.get("content"),
  });

  if (!parsed.success) {
    redirect("/admin?error=invalid-shayari");
  }

  await db.insert(shayarisTable).values({
    content: parsed.data.content,
  });

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateShayariAction(id: number, formData: FormData) {
  await requireAdminSession();

  const parsed = shayariSchema.safeParse({
    content: formData.get("content"),
  });

  if (!parsed.success) {
    redirect(`/admin/shayaris/${id}?error=invalid-shayari`);
  }

  await db
    .update(shayarisTable)
    .set({
      content: parsed.data.content,
      updatedAt: new Date(),
    })
    .where(eq(shayarisTable.id, id));

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/admin/shayaris/${id}`);
  redirect("/admin");
}

export async function deleteShayariAction(formData: FormData) {
  await requireAdminSession();

  const id = Number(formData.get("id"));

  if (Number.isNaN(id)) {
    redirect("/admin?error=invalid-shayari");
  }

  await db.delete(shayarisTable).where(eq(shayarisTable.id, id));

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function createAdminAction(formData: FormData) {
  await requireSuperAdminSession();

  const parsed = adminUserSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });

  if (!parsed.success) {
    redirect("/admin/admins?error=invalid-admin");
  }

  const existing = await db.query.usersTable.findFirst({
    where: eq(usersTable.email, parsed.data.email),
  });

  if (existing) {
    redirect("/admin/admins?error=duplicate-email");
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);

  await db.insert(usersTable).values({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash,
    role: parsed.data.role,
  });

  revalidatePath("/admin/admins");
  redirect("/admin/admins");
}

export async function deleteAdminAction(formData: FormData) {
  const session = await requireSuperAdminSession();
  const id = String(formData.get("id") ?? "");

  if (!id) {
    redirect("/admin/admins?error=missing-admin");
  }

  if (id === session.user.id) {
    redirect("/admin/admins?error=self-delete");
  }

  const target = await db.query.usersTable.findFirst({
    where: eq(usersTable.id, id),
  });

  if (!target) {
    redirect("/admin/admins?error=missing-admin");
  }

  if (target.role === "super_admin") {
    const result = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(usersTable)
      .where(eq(usersTable.role, "super_admin"));

    if ((result[0]?.count ?? 0) <= 1) {
      redirect("/admin/admins?error=last-super-admin");
    }
  }

  await db.delete(usersTable).where(eq(usersTable.id, id));

  revalidatePath("/admin/admins");
  redirect("/admin/admins");
}
