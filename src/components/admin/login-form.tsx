"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/admin";
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    startTransition(async () => {
      setError("");

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (!result || result.error) {
        setError("Invalid email or password.");
        return;
      }

      router.push(result.url ?? callbackUrl);
      router.refresh();
    });
  }

  return (
    <form action={handleSubmit} className="flex flex-col gap-5">
      <label className="flex flex-col gap-2 text-sm text-[color:var(--ink)]">
        <span>Email</span>
        <input
          name="email"
          type="email"
          required
          className="border border-[color:var(--border-ink)] bg-transparent px-4 py-3 outline-none placeholder:text-[color:var(--muted-ink)]"
          placeholder="admin@example.com"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-[color:var(--ink)]">
        <span>Password</span>
        <input
          name="password"
          type="password"
          required
          className="border border-[color:var(--border-ink)] bg-transparent px-4 py-3 outline-none placeholder:text-[color:var(--muted-ink)]"
          placeholder="Enter your password"
        />
      </label>

      {error ? (
        <p className="text-sm text-red-900">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="border border-[color:var(--border-ink)] bg-[color:var(--ink)] px-4 py-3 text-sm uppercase tracking-[0.2em] text-[color:var(--paper)] transition hover:opacity-90 disabled:opacity-70"
      >
        {isPending ? "Checking..." : "Enter Archive"}
      </button>
    </form>
  );
}
