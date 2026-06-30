import { cache } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";

export const getCurrentSession = cache(() => getServerSession(authOptions));

export async function requireAdminSession() {
  const session = await getCurrentSession();

  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  return session;
}

export async function requireSuperAdminSession() {
  const session = await requireAdminSession();

  if (session.user.role !== "super_admin") {
    redirect("/admin");
  }

  return session;
}
