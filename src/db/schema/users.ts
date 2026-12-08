import { pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const userEnum = pgEnum("user_role", ["user", "admin"]);

export const userTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  email: text().notNull().unique(),
  passwordHash: text().notNull(),
  role: userEnum().default("user"),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
