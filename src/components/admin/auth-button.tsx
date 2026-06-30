"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      type="button"
      className="border border-[color:var(--border-ink)] px-3 py-2 text-sm text-[color:var(--ink)] transition hover:bg-black/5 cursor-pointer"
      onClick={() => signOut({ callbackUrl: "/admin/login" })}
    >
      Sign out
    </button>
  );
}
