import { db } from "./db";
import { eq, and, gte, lte } from "drizzle-orm";
import { 
  employees, services, clients, appointments, roles,
  type Employee, type InsertEmployee,
  type Service, type InsertService,
  type Client, type InsertClient,
  type Appointment, type InsertAppointment,
  type AppointmentWithDetails
} from "@shared/schema";

export interface IStorage {
  // Roles
  getRole(userId: string): Promise<string | undefined>;
  setRole(userId: string, role: string): Promise<void>;

  // Employees
  getEmployees(): Promise<Employee[]>;
  getEmployee(id: number): Promise<Employee | undefined>;
  getEmployeeByUserId(userId: string): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: number, updates: Partial<InsertEmployee>): Promise<Employee>;

  // Services
  getServices(): Promise<Service[]>;
  getService(id: number): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: number, updates: Partial<InsertService>): Promise<Service>;

  // Clients
  getClients(): Promise<Client[]>;
  getClient(id: number): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: number, updates: Partial<InsertClient>): Promise<Client>;

  // Appointments
  getAppointments(filters?: { startDate?: Date, endDate?: Date, employeeId?: number, clientId?: number }): Promise<AppointmentWithDetails[]>;
  getAppointment(id: number): Promise<AppointmentWithDetails | undefined>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointment(id: number, updates: Partial<InsertAppointment>): Promise<Appointment>;
}

export class DatabaseStorage implements IStorage {
  async getRole(userId: string): Promise<string | undefined> {
    const [row] = await db.select().from(roles).where(eq(roles.userId, userId));
    return row?.role;
  }

  async setRole(userId: string, role: string): Promise<void> {
    await db.insert(roles)
      .values({ userId, role })
      .onConflictDoUpdate({ target: roles.userId, set: { role } });
  }

  async getEmployees(): Promise<Employee[]> {
    return await db.select().from(employees);
  }

  async getEmployee(id: number): Promise<Employee | undefined> {
    const [employee] = await db.select().from(employees).where(eq(employees.id, id));
    return employee;
  }

  async getEmployeeByUserId(userId: string): Promise<Employee | undefined> {
    const [employee] = await db.select().from(employees).where(eq(employees.userId, userId));
    return employee;
  }

  async createEmployee(employee: InsertEmployee): Promise<Employee> {
    const [created] = await db.insert(employees).values(employee).returning();
    return created;
  }

  async updateEmployee(id: number, updates: Partial<InsertEmployee>): Promise<Employee> {
    const [updated] = await db.update(employees).set(updates).where(eq(employees.id, id)).returning();
    return updated;
  }

  async getServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async getService(id: number): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }

  async createService(service: InsertService): Promise<Service> {
    const [created] = await db.insert(services).values(service).returning();
    return created;
  }

  async updateService(id: number, updates: Partial<InsertService>): Promise<Service> {
    const [updated] = await db.update(services).set(updates).where(eq(services.id, id)).returning();
    return updated;
  }

  async getClients(): Promise<Client[]> {
    return await db.select().from(clients);
  }

  async getClient(id: number): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.id, id));
    return client;
  }

  async createClient(client: InsertClient): Promise<Client> {
    const [created] = await db.insert(clients).values(client).returning();
    return created;
  }

  async updateClient(id: number, updates: Partial<InsertClient>): Promise<Client> {
    const [updated] = await db.update(clients).set(updates).where(eq(clients.id, id)).returning();
    return updated;
  }

  async getAppointments(filters?: { startDate?: Date, endDate?: Date, employeeId?: number, clientId?: number }): Promise<AppointmentWithDetails[]> {
    let query = db.select({
      appointment: appointments,
      client: clients,
      employee: employees,
      service: services,
    }).from(appointments)
      .leftJoin(clients, eq(appointments.clientId, clients.id))
      .leftJoin(employees, eq(appointments.employeeId, employees.id))
      .leftJoin(services, eq(appointments.serviceId, services.id));

    const conditions = [];
    if (filters?.startDate) conditions.push(gte(appointments.startTime, filters.startDate));
    if (filters?.endDate) conditions.push(lte(appointments.startTime, filters.endDate));
    if (filters?.employeeId) conditions.push(eq(appointments.employeeId, filters.employeeId));
    if (filters?.clientId) conditions.push(eq(appointments.clientId, filters.clientId));

    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }

    const rows = await query;
    return rows.map(row => ({
      ...row.appointment,
      client: row.client!,
      employee: row.employee!,
      service: row.service!,
    }));
  }

  async getAppointment(id: number): Promise<AppointmentWithDetails | undefined> {
    const [row] = await db.select({
      appointment: appointments,
      client: clients,
      employee: employees,
      service: services,
    }).from(appointments)
      .leftJoin(clients, eq(appointments.clientId, clients.id))
      .leftJoin(employees, eq(appointments.employeeId, employees.id))
      .leftJoin(services, eq(appointments.serviceId, services.id))
      .where(eq(appointments.id, id));

    if (!row) return undefined;

    return {
      ...row.appointment,
      client: row.client!,
      employee: row.employee!,
      service: row.service!,
    };
  }

  async createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    const [created] = await db.insert(appointments).values(appointment).returning();
    return created;
  }

  async updateAppointment(id: number, updates: Partial<InsertAppointment>): Promise<Appointment> {
    const [updated] = await db.update(appointments).set(updates).where(eq(appointments.id, id)).returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
