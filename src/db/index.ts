import fs from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

const url = process.env.DATABASE_URL ?? "file:./data/khabarnow.db";

function createDb() {
  if (url.startsWith("file:")) {
    const file = url.slice("file:".length);
    fs.mkdirSync(path.dirname(path.resolve(/*turbopackIgnore: true*/ file)), {
      recursive: true,
    });
  }
  const client = createClient({ url });
  return drizzle({ client, schema });
}

const globalForDb = globalThis as unknown as {
  __khabarnowDb?: ReturnType<typeof createDb>;
};

export const db = globalForDb.__khabarnowDb ?? createDb();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__khabarnowDb = db;
}
