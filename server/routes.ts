import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import type { AppointmentWithDetails } from "@shared/schema";
import { z } from "zod";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { authStorage } from "./replit_integrations/auth/storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Setup Replit Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // Custom Auth user info route
  app.get(api.auth.me.path, async (req: any, res) => {
    if (!req.isAuthenticated() || !req.user?.claims?.sub) {
      return res.json(null);
    }
    const userId = req.user.claims.sub;
    const authUser = await authStorage.getUser(userId);
    if (!authUser) return res.json(null);

    let role = await storage.getRole(userId);
    let employeeId: number | undefined;

    if (!role) {
      // First user to login becomes master
      const employees = await storage.getEmployees();
      role = employees.length === 0 ? "master" : "employee";
      await storage.setRole(userId, role);
    }

    const employee = await storage.getEmployeeByUserId(userId);
    if (employee) {
      employeeId = employee.id;
    }

    res.json({
      id: userId,
      email: authUser.email || undefined,
      firstName: authUser.firstName || undefined,
      lastName: authUser.lastName || undefined,
      role: role as "master" | "employee",
      employeeId
    });
  });

  // Employees
  app.get(api.employees.list.path, async (req, res) => {
    const data = await storage.getEmployees();
    res.json(data);
  });

  app.get(api.employees.get.path, async (req, res) => {
    const data = await storage.getEmployee(Number(req.params.id));
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.post(api.employees.create.path, async (req, res) => {
    try {
      const input = api.employees.create.input.parse(req.body);
      const data = await storage.createEmployee(input);
      res.status(201).json(data);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      throw err;
    }
  });

  app.put(api.employees.update.path, async (req, res) => {
    try {
      const input = api.employees.update.input.parse(req.body);
      const data = await storage.updateEmployee(Number(req.params.id), input);
      res.json(data);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      throw err;
    }
  });

  // Services
  app.get(api.services.list.path, async (req, res) => {
    const data = await storage.getServices();
    res.json(data);
  });

  app.get(api.services.get.path, async (req, res) => {
    const data = await storage.getService(Number(req.params.id));
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.post(api.services.create.path, async (req, res) => {
    try {
      const input = api.services.create.input.parse(req.body);
      const data = await storage.createService(input);
      res.status(201).json(data);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      throw err;
    }
  });

  app.put(api.services.update.path, async (req, res) => {
    try {
      const input = api.services.update.input.parse(req.body);
      const data = await storage.updateService(Number(req.params.id), input);
      res.json(data);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      throw err;
    }
  });

  // Clients
  app.get(api.clients.list.path, async (req, res) => {
    const data = await storage.getClients();
    res.json(data);
  });

  app.get(api.clients.get.path, async (req, res) => {
    const data = await storage.getClient(Number(req.params.id));
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.post(api.clients.create.path, async (req, res) => {
    try {
      const input = api.clients.create.input.parse(req.body);
      const data = await storage.createClient(input);
      res.status(201).json(data);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      throw err;
    }
  });

  app.put(api.clients.update.path, async (req, res) => {
    try {
      const input = api.clients.update.input.parse(req.body);
      const data = await storage.updateClient(Number(req.params.id), input);
      res.json(data);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      throw err;
    }
  });

  // Appointments
  app.get(api.appointments.list.path, async (req, res) => {
    try {
      // Validate inputs properly since they come from query string
      const parsedQuery = api.appointments.list.input?.parse(req.query) || {};
      const filters = {
        startDate: parsedQuery.startDate ? new Date(parsedQuery.startDate) : undefined,
        endDate: parsedQuery.endDate ? new Date(parsedQuery.endDate) : undefined,
        employeeId: parsedQuery.employeeId ? Number(parsedQuery.employeeId) : undefined,
        clientId: parsedQuery.clientId ? Number(parsedQuery.clientId) : undefined,
      };
      
      const data = await storage.getAppointments(filters);
      res.json(data);
    } catch (err) {
      res.status(400).json({ message: "Invalid query parameters" });
    }
  });

  app.get(api.appointments.get.path, async (req, res) => {
    const data = await storage.getAppointment(Number(req.params.id));
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.post(api.appointments.create.path, async (req, res) => {
    try {
      const bodySchema = api.appointments.create.input.extend({
        clientId: z.coerce.number(),
        employeeId: z.coerce.number(),
        serviceId: z.coerce.number(),
        value: z.coerce.number(),
        commissionPercentage: z.coerce.number(),
        startTime: z.coerce.date(),
        endTime: z.coerce.date(),
      });
      const input = bodySchema.parse(req.body);
      const data = await storage.createAppointment(input);
      res.status(201).json(data);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      throw err;
    }
  });

  app.put(api.appointments.update.path, async (req, res) => {
    try {
      const bodySchema = api.appointments.update.input.extend({
        clientId: z.coerce.number().optional(),
        employeeId: z.coerce.number().optional(),
        serviceId: z.coerce.number().optional(),
        value: z.coerce.number().optional(),
        commissionPercentage: z.coerce.number().optional(),
        startTime: z.coerce.date().optional(),
        endTime: z.coerce.date().optional(),
      });
      const input = bodySchema.parse(req.body);
      const data = await storage.updateAppointment(Number(req.params.id), input);
      res.json(data);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      throw err;
    }
  });

  // Financial Stats
  app.get(api.stats.financial.path, async (req, res) => {
    const appointments = await storage.getAppointments();
    const completed = appointments.filter(a => a.status === "completed");
    
    let totalRevenue = 0;
    let professionalsShare = 0;
    
    completed.forEach(app => {
      totalRevenue += app.value;
      professionalsShare += Math.floor((app.value * app.commissionPercentage) / 100);
    });
    
    res.json({
      totalRevenue,
      professionalsShare,
      salonShare: totalRevenue - professionalsShare
    });
  });

  // Alerts
  app.get(api.stats.alerts.path, async (req, res) => {
    const appointments = await storage.getAppointments();
    const completed = appointments.filter(a => a.status === "completed").sort((a, b) => b.startTime.getTime() - a.startTime.getTime());
    
    const alerts: any[] = [];
    const now = new Date();
    
    // Group by client and service to find the latest
    const latestByClientService = new Map<string, AppointmentWithDetails>();
    
    completed.forEach(app => {
      const key = `${app.clientId}-${app.serviceId}`;
      if (!latestByClientService.has(key)) {
        latestByClientService.set(key, app);
      }
    });
    
    for (const app of Array.from(latestByClientService.values())) {
      if (app.service?.recommendedReturnDays) {
        const daysSince = Math.floor((now.getTime() - app.startTime.getTime()) / (1000 * 60 * 60 * 24));
        if (daysSince >= app.service.recommendedReturnDays) {
          alerts.push({
            clientId: app.client.id,
            clientName: app.client.name,
            clientWhatsapp: app.client.whatsapp,
            serviceName: app.service.name,
            daysSince,
            suggestedMessage: `Olá ${app.client.name}, tudo bem? Já faz ${daysSince} dias desde a sua última sessão de ${app.service.name}. Vamos agendar o seu retorno?`
          });
        }
      }
    }
    
    res.json(alerts);
  });

  seedDatabase().catch(console.error);

  return httpServer;
}

async function seedDatabase() {
  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    await storage.createService({
      name: "Mechas",
      description: "Técnica de clareamento capilar",
      price: 45000,
      durationMinutes: 180,
      recommendedReturnDays: 90,
      active: true,
    });
    await storage.createService({
      name: "Coloração",
      description: "Tingimento completo",
      price: 20000,
      durationMinutes: 90,
      recommendedReturnDays: 45,
      active: true,
    });
    await storage.createService({
      name: "Hidratação",
      description: "Tratamento profundo para cabelos ressecados",
      price: 12000,
      durationMinutes: 60,
      recommendedReturnDays: 30,
      active: true,
    });
    await storage.createService({
      name: "Escova",
      description: "Modelagem com secador",
      price: 8000,
      durationMinutes: 45,
      active: true,
    });
  }

  const existingEmployees = await storage.getEmployees();
  if (existingEmployees.length === 0) {
    await storage.createEmployee({
      name: "Iris Damasceno",
      commissionPercentage: 100,
      active: true,
    });
    await storage.createEmployee({
      name: "Ana Assistente",
      commissionPercentage: 40,
      active: true,
    });
  }
}
