import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
export const learners = sqliteTable("learners", {
  account: text("account").primaryKey(),
  progress: text("progress").notNull(),
  revision: integer("revision").notNull()
});
export const posts = sqliteTable("posts", {
  id: text("id").primaryKey(),
  account: text("account").notNull(),
  alias: text("alias").notNull(),
  topic: text("topic").notNull(),
  message: text("message").notNull(),
  created: integer("created").notNull()
});

// Identity keys use the provider and subject, never a user-supplied display name.
export const identities = sqliteTable("identities", {
  identity: text("identity").primaryKey(),
  account: text("account").notNull().unique(),
  passwordHash: text("password_hash"),
  created: integer("created").notNull()
});
export const sessions = sqliteTable("sessions", {
  digest: text("digest").primaryKey(),
  account: text("account").notNull().references(() => identities.account),
  expires: integer("expires").notNull()
});
export const authLimits = sqliteTable("auth_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  expires: integer("expires").notNull()
});
