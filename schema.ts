import {
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/** Learning Hub resources — 24 rows, four per learning category. */
export const resources = pgTable("resources", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  title: varchar("title", { length: 160 }).notNull(),
  category: varchar("category", { length: 40 }).notNull(),
  summary: text("summary").notNull(),
  level: varchar("level", { length: 24 }).notNull(),
  duration: varchar("duration", { length: 40 }).notNull(),
});

/** Contact form submissions delivered through /api/contact. */
export const submissions = pgTable("submissions", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  subject: varchar("subject", { length: 200 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type ResourceRow = typeof resources.$inferSelect;
export type SubmissionRow = typeof submissions.$inferSelect;
