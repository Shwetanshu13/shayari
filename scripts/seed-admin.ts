import { loadEnvConfig } from "@next/env";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";

import { db } from "../src/db";
import { usersTable } from "../src/db/schema";

loadEnvConfig(process.cwd());

async function seedAdmin() {
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD?.trim();
  const role =
    process.env.ADMIN_ROLE === "admin" ? "admin" : "super_admin";

  if (!name || !email || !password) {
    throw new Error(
      "Set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD before running the seed script.",
    );
  }

  const existingUser = await db.query.usersTable.findFirst({
    where: eq(usersTable.email, email),
  });

  if (existingUser) {
    console.log(`Admin already exists for ${email}.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await db.insert(usersTable).values({
    name,
    email,
    passwordHash,
    role,
  });

  console.log(`Created ${role} account for ${email}.`);
}

seedAdmin()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$client.end();
  });
