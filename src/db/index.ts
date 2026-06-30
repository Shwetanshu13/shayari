import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";

import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL ??
  "postgres://postgres:postgres@localhost:5432/shayari";

declare global {
  var __shayari_db__:
    | {
        client: ReturnType<typeof postgres>;
        db: ReturnType<typeof drizzle<typeof schema>>;
      }
    | undefined;
}

const globalForDb = globalThis as typeof globalThis & {
  __shayari_db__?: {
    client: ReturnType<typeof postgres>;
    db: ReturnType<typeof drizzle<typeof schema>>;
  };
};

const cached = globalForDb.__shayari_db__;

const client =
  cached?.client ??
  postgres(connectionString, {
    prepare: false,
  });

export const db =
  cached?.db ??
  drizzle(client, {
    schema,
  });

if (!cached) {
  globalForDb.__shayari_db__ = { client, db };
}
