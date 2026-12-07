import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { db } from "../src/db";
import { runMigrations } from "../src/db/migrate";
import * as s from "../src/db/schema";
import { siteConfig } from "../src/config/site";
import { estimateReadingTime, normalizePersian } from "../src/lib/persian";
import {
  articlesSeed,
  authorsSeed,
  buildContent,
  categoryMeta,
  tagsSeed,
} from "./seed-data";

function coverSvg(hue: number, variant: number): string {
  const shapes = [
    `<circle cx="950" cy="150" r="260" fill="#fff" fill-opacity=".09"/><circle cx="200" cy="560" r="200" fill="#fff" fill-opacity=".07"/><circle cx="640" cy="360" r="90" fill="#fff" fill-opacity=".1"/>`,
    `<rect x="700" y="-60" width="360" height="360" rx="48" transform="rotate(25 880 120)" fill="#fff" fill-opacity=".09"/><rect x="80" y="380" width="300" height="300" rx="40" transform="rotate(-18 230 530)" fill="#fff" fill-opacity=".07"/>`,
    `<path d="M0 520 C300 420 500 640 800 520 S1100 440 1200 500 V675 H0Z" fill="#fff" fill-opacity=".1"/><path d="M0 580 C300 500 560 700 860 580 S1120 520 1200 560 V675 H0Z" fill="#fff" fill-opacity=".08"/><circle cx="980" cy="170" r="110" fill="#fff" fill-opacity=".12"/>`,
  ][variant - 1];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 65% 20%)"/><stop offset="1" stop-color="hsl(${(hue + 45) % 360} 75% 46%)"/></linearGradient></defs><rect width="1200" height="675" fill="url(#g)"/>${shapes}</svg>`;
}

function writeCovers() {
  const dir = path.join(process.cwd(), "public", "covers");
  fs.mkdirSync(dir, { recursive: true });
  for (const [slug, meta] of Object.entries(categoryMeta)) {
    for (const v of [1, 2, 3]) {
      fs.writeFileSync(
        path.join(dir, `${slug}-${v}.svg`),
        coverSvg(meta.hue, v),
      );
    }
  }
}

async function main() {
  if (
    process.env.NODE_ENV === "production" &&
    !process.argv.includes("--force")
  ) {
    console.error(
      "seed در حالت production همه داده‌ها را پاک می‌کند. برای اجرا --force بدهید.",
    );
    process.exit(1);
  }

  await runMigrations();
  writeCovers();

  await db.delete(s.comments);
  await db.delete(s.articleTags);
  await db.delete(s.articles);
  await db.delete(s.tags);
  await db.delete(s.authors);
  await db.delete(s.categories);
  await db.delete(s.admins);

  const categoryRows = await db
    .insert(s.categories)
    .values(
      siteConfig.categories.map((c, i) => ({
        slug: c.slug,
        title: c.title,
        description: categoryMeta[c.slug]?.description ?? "",
        sortOrder: i,
      })),
    )
    .returning({
      id: s.categories.id,
      slug: s.categories.slug,
      title: s.categories.title,
    });

  const authorRows = await db
    .insert(s.authors)
    .values(authorsSeed)
    .returning({ id: s.authors.id });
  const tagRows = await db
    .insert(s.tags)
    .values(tagsSeed)
    .returning({ id: s.tags.id, slug: s.tags.slug });

  const categoryBySlug = new Map(categoryRows.map((c) => [c.slug, c]));
  const tagIdBySlug = new Map(tagRows.map((t) => [t.slug, t.id]));

  const now = Date.now();
  const HOUR = 60 * 60 * 1000;

  for (const [i, a] of articlesSeed.entries()) {
    const category = categoryBySlug.get(a.category)!;
    const content = buildContent(i, a.excerpt, category.title);
    const views = 300 + ((i * 7919) % 9000);

    const [row] = await db
      .insert(s.articles)
      .values({
        slug: a.slug,
        title: a.title,
        excerpt: a.excerpt,
        content,
        coverImage: `/covers/${a.category}-${(i % 3) + 1}.svg`,
        coverAlt: a.title,
        categoryId: category.id,
        authorId: authorRows[i % authorRows.length].id,
        status: "published",
        isFeatured: i % 6 === 0,
        isBreaking: i % 7 === 0,
        views,
        readingTime: estimateReadingTime(content),
        searchText: normalizePersian(`${a.title} ${a.excerpt} ${content}`),
        publishedAt: new Date(now - i * 9 * HOUR),
      })
      .returning({ id: s.articles.id });

    await db
      .insert(s.articleTags)
      .values(
        a.tags.map((t) => ({ articleId: row.id, tagId: tagIdBySlug.get(t)! })),
      );
  }

  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@khabarnow.local";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "Admin@12345";
  await db.insert(s.admins).values({
    email,
    name: "مدیر سایت",
    passwordHash: await bcrypt.hash(password, 10),
  });

  await db.$client.execute("PRAGMA wal_checkpoint(TRUNCATE)");
  console.log(`✔ seeded ${articlesSeed.length} articles`);
  if (process.env.SEED_SKIP_ADMIN !== "1") {
    const email = process.env.SEED_ADMIN_EMAIL ?? "admin@khabarnow.local";
    const password = process.env.SEED_ADMIN_PASSWORD ?? "Admin@12345";
    await db.insert(s.admins).values({
      email,
      name: "مدیر سایت",
      passwordHash: await bcrypt.hash(password, 10),
    });
    console.log(`✔ admin: ${email}`);
  }
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
