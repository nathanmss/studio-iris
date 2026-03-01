import { pgTable, text, serial, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";

export * from "./models/auth";

export const roles = pgTable("roles", {
  userId: varchar("user_id").primaryKey().references(() => users.id),
  role: text("role").notNull().default("employee"), // "master", "employee"
});

export const employees = pgTable("employees", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id), // Link to Replit Auth user
  name: text("name").notNull(),
  commissionPercentage: integer("commission_percentage").notNull().default(0),
  active: boolean("active").notNull().default(true),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  price: integer("price").notNull(), // in cents (R$ 10,00 = 1000)
  durationMinutes: integer("duration_minutes").notNull(),
  recommendedReturnDays: integer("recommended_return_days"),
  active: boolean("active").notNull().default(true),
});

export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  whatsapp: text("whatsapp").notNull(),
  hairType: text("hair_type"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").notNull().references(() => clients.id),
  employeeId: integer("employee_id").notNull().references(() => employees.id),
  serviceId: integer("service_id").notNull().references(() => services.id),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  status: text("status").notNull().default("scheduled"), // "scheduled", "completed", "cancelled"
  value: integer("value").notNull(), // snapshot of price at the time of appointment
  commissionPercentage: integer("commission_percentage").notNull(), // snapshot
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const employeeRelations = relations(employees, ({ one, many }) => ({
  user: one(users, { fields: [employees.userId], references: [users.id] }),
  appointments: many(appointments),
}));

export const clientRelations = relations(clients, ({ many }) => ({
  appointments: many(appointments),
}));

export const serviceRelations = relations(services, ({ many }) => ({
  appointments: many(appointments),
}));

export const appointmentRelations = relations(appointments, ({ one }) => ({
  client: one(clients, { fields: [appointments.clientId], references: [clients.id] }),
  employee: one(employees, { fields: [appointments.employeeId], references: [employees.id] }),
  service: one(services, { fields: [appointments.serviceId], references: [services.id] }),
}));

// Schemas
export const insertEmployeeSchema = createInsertSchema(employees).omit({ id: true });
export const insertServiceSchema = createInsertSchema(services).omit({ id: true });
export const insertClientSchema = createInsertSchema(clients).omit({ id: true, createdAt: true });
export const insertAppointmentSchema = createInsertSchema(appointments).omit({ id: true, createdAt: true });

// Explicit API Contract Types
export type Employee = typeof employees.$inferSelect;
export type InsertEmployee = z.infer<typeof insertEmployeeSchema>;

export type Service = typeof services.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;

export type Client = typeof clients.$inferSelect;
export type InsertClient = z.infer<typeof insertClientSchema>;

export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;

export type AppointmentWithDetails = Appointment & {
  client: Client;
  employee: Employee;
  service: Service;
};
