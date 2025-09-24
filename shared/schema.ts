import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const dashboardMetrics = pgTable("dashboard_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  metricType: text("metric_type").notNull(),
  title: text("title").notNull(),
  value: text("value").notNull(),
  change: real("change"),
  changeType: text("change_type").notNull(), // 'positive' | 'negative'
  icon: text("icon").notNull(),
  color: text("color").notNull(),
});

export const chartData = pgTable("chart_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  chartType: text("chart_type").notNull(), // 'budget', 'technology', 'status', 'spending', 'department'
  title: text("title").notNull(),
  data: jsonb("data").notNull(),
});

export const investments = pgTable("investments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  budget: real("budget").notNull(),
  status: text("status").notNull(),
  riskLevel: text("risk_level").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertMetricSchema = createInsertSchema(dashboardMetrics).omit({
  id: true,
});

export const insertChartDataSchema = createInsertSchema(chartData).omit({
  id: true,
});

export const insertInvestmentSchema = createInsertSchema(investments).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type DashboardMetric = typeof dashboardMetrics.$inferSelect;
export type ChartData = typeof chartData.$inferSelect;
export type Investment = typeof investments.$inferSelect;
export type InsertMetric = z.infer<typeof insertMetricSchema>;
export type InsertChartData = z.infer<typeof insertChartDataSchema>;
export type InsertInvestment = z.infer<typeof insertInvestmentSchema>;
