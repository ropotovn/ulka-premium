import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/** Заявки из анкеты «Попробуем?» — реально сохраняются для команды ULKA. */
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  contact: varchar("contact", { length: 200 }).notNull(),
  email: varchar("email", { length: 254 }),
  role: varchar("role", { length: 24 }).notNull().default("parent"),
  childAge: varchar("child_age", { length: 16 }),
  interests: text("interests"),
  goals: text("goals"),
  source: varchar("source", { length: 64 }).notNull().default("quiz"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
