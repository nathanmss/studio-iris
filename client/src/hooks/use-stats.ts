import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useFinancialStats() {
  return useQuery({
    queryKey: [api.stats.financial.path],
    queryFn: async () => {
      const res = await fetch(api.stats.financial.path, { credentials: "include" });
      if (!res.ok) throw new Error("Falha ao buscar dados financeiros");
      return api.stats.financial.responses[200].parse(await res.json());
    },
  });
}

export function useAlertsStats() {
  return useQuery({
    queryKey: [api.stats.alerts.path],
    queryFn: async () => {
      const res = await fetch(api.stats.alerts.path, { credentials: "include" });
      if (!res.ok) throw new Error("Falha ao buscar alertas");
      return api.stats.alerts.responses[200].parse(await res.json());
    },
  });
}
