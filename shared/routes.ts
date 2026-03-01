import { z } from "zod";
import { insertEmployeeSchema, insertServiceSchema, insertClientSchema, insertAppointmentSchema } from "./schema";

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
  unauthorized: z.object({ message: z.string() }),
};

export const api = {
  auth: {
    me: {
      method: "GET" as const,
      path: "/api/auth/me" as const,
      responses: {
        200: z.object({
          id: z.string(),
          email: z.string().optional(),
          firstName: z.string().optional(),
          lastName: z.string().optional(),
          role: z.enum(["master", "employee", "none"]),
          employeeId: z.number().optional(),
        }).nullable(),
      },
    },
  },
  employees: {
    list: {
      method: "GET" as const,
      path: "/api/employees" as const,
      responses: { 200: z.array(z.any()) },
    },
    get: {
      method: "GET" as const,
      path: "/api/employees/:id" as const,
      responses: { 200: z.any(), 404: errorSchemas.notFound },
    },
    create: {
      method: "POST" as const,
      path: "/api/employees" as const,
      input: insertEmployeeSchema,
      responses: { 201: z.any(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/employees/:id" as const,
      input: insertEmployeeSchema.partial(),
      responses: { 200: z.any(), 404: errorSchemas.notFound, 400: errorSchemas.validation },
    },
  },
  services: {
    list: {
      method: "GET" as const,
      path: "/api/services" as const,
      responses: { 200: z.array(z.any()) },
    },
    get: {
      method: "GET" as const,
      path: "/api/services/:id" as const,
      responses: { 200: z.any(), 404: errorSchemas.notFound },
    },
    create: {
      method: "POST" as const,
      path: "/api/services" as const,
      input: insertServiceSchema,
      responses: { 201: z.any(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/services/:id" as const,
      input: insertServiceSchema.partial(),
      responses: { 200: z.any(), 404: errorSchemas.notFound, 400: errorSchemas.validation },
    },
  },
  clients: {
    list: {
      method: "GET" as const,
      path: "/api/clients" as const,
      responses: { 200: z.array(z.any()) },
    },
    get: {
      method: "GET" as const,
      path: "/api/clients/:id" as const,
      responses: { 200: z.any(), 404: errorSchemas.notFound },
    },
    create: {
      method: "POST" as const,
      path: "/api/clients" as const,
      input: insertClientSchema,
      responses: { 201: z.any(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/clients/:id" as const,
      input: insertClientSchema.partial(),
      responses: { 200: z.any(), 404: errorSchemas.notFound, 400: errorSchemas.validation },
    },
  },
  appointments: {
    list: {
      method: "GET" as const,
      path: "/api/appointments" as const,
      input: z.object({
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        employeeId: z.coerce.number().optional(),
        clientId: z.coerce.number().optional(),
      }).optional(),
      responses: { 200: z.array(z.any()) },
    },
    get: {
      method: "GET" as const,
      path: "/api/appointments/:id" as const,
      responses: { 200: z.any(), 404: errorSchemas.notFound },
    },
    create: {
      method: "POST" as const,
      path: "/api/appointments" as const,
      input: insertAppointmentSchema,
      responses: { 201: z.any(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/appointments/:id" as const,
      input: insertAppointmentSchema.partial(),
      responses: { 200: z.any(), 404: errorSchemas.notFound, 400: errorSchemas.validation },
    },
  },
  stats: {
    financial: {
      method: "GET" as const,
      path: "/api/stats/financial" as const,
      responses: {
        200: z.object({
          totalRevenue: z.number(),
          salonShare: z.number(),
          professionalsShare: z.number(),
        })
      }
    },
    alerts: {
      method: "GET" as const,
      path: "/api/stats/alerts" as const,
      responses: {
        200: z.array(z.object({
          clientId: z.number(),
          clientName: z.string(),
          clientWhatsapp: z.string(),
          serviceName: z.string(),
          daysSince: z.number(),
          suggestedMessage: z.string()
        }))
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
