import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { resources, type ResourceRow } from "@/db/schema";
import { RESOURCES } from "@/lib/resources";
import type { CategorySlug } from "@/lib/site";

let seedPromise: Promise<void> | null = null;

/** Idempotent: seeds the 24 Learning Hub resources the first time they are read. */
async function ensureSeeded() {
  const existing = await db.select({ slug: resources.slug }).from(resources).limit(1);
  if (existing.length > 0) return;

  await db.insert(resources).values(
    RESOURCES.map((r) => ({
      slug: r.slug,
      title: r.title,
      category: r.category,
      summary: r.summary,
      level: r.level,
      duration: r.duration,
    })),
  );
}

async function withSeed<T>(fn: () => Promise<T>): Promise<T> {
  if (!seedPromise) {
    seedPromise = ensureSeeded().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  await seedPromise;
  return fn();
}

export async function getResources(opts?: {
  q?: string;
  category?: string;
}): Promise<ResourceRow[]> {
  return withSeed(async () => {
    const rows = await db
      .select()
      .from(resources)
      .orderBy(asc(resources.category), asc(resources.title));

    const q = opts?.q?.trim().toLowerCase() ?? "";
    const category = opts?.category && opts.category !== "all" ? opts.category : "";

    return rows.filter((r) => {
      const matchesCategory = !category || r.category === category;
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  });
}

export async function countResources(): Promise<number> {
  return withSeed(async () => {
    const rows = await db.select({ slug: resources.slug }).from(resources);
    return rows.length;
  });
}

export async function getResource(slug: string): Promise<ResourceRow | undefined> {
  return withSeed(async () => {
    const rows = await db
      .select()
      .from(resources)
      .where(eq(resources.slug, slug))
      .limit(1);
    return rows[0];
  });
}
