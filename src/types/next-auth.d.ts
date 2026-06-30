import type { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: "super_admin" | "admin";
    };
  }

  interface User extends DefaultUser {
    role?: "super_admin" | "admin";
  }
}
