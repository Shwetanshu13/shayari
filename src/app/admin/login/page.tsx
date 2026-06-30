import { LoginForm } from "@/components/admin/login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-md border border-[color:var(--border-ink)] bg-[color:rgba(255,248,232,0.72)] p-8 shadow-[0_18px_55px_rgba(64,46,31,0.08)]">
        <p className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted-ink)]">
          Rajiv Ranjan Sinha
        </p>
        <h1 className="mt-3 font-display text-4xl text-[color:var(--ink)]">
          Admin Login
        </h1>
        <p className="mt-3 text-sm leading-7 text-[color:var(--muted-ink)]">
          Sign in to compose, revise, and manage the poetry archive.
        </p>

        <div className="mt-8">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
