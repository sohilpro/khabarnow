import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../src/db";
import { runMigrations } from "../src/db/migrate";
import { admins } from "../src/db/schema";

async function main() {
  const [rawEmail, password, ...nameParts] = process.argv.slice(2);
  const email = (rawEmail ?? "").trim().toLowerCase();
  const name = nameParts.join(" ").trim() || "مدیر سایت";

  if (!email || !password) {
    console.error('Usage: npm run admin:create -- <email> "<password>" [name]');
    process.exit(1);
  }
  if (password.length < 10 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    console.error("رمز باید حداقل ۱۰ کاراکتر و شامل حرف و عدد باشد.");
    process.exit(1);
  }

  await runMigrations();
  const passwordHash = await bcrypt.hash(password, 12);
  const [existing] = await db.select().from(admins).where(eq(admins.email, email)).limit(1);

  if (existing) {
    await db.update(admins).set({ passwordHash, name }).where(eq(admins.id, existing.id));
    console.log(`✔ updated admin: ${email}`);
  } else {
    await db.insert(admins).values({ email, name, passwordHash });
    console.log(`✔ created admin: ${email}`);
  }
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});