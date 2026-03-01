import { AppLayout } from "@/components/layout/AppLayout";
import { useAlertsStats } from "@/hooks/use-stats";
import { Button } from "@/components/ui/button";
import { BellRing, MessageCircle, CalendarClock, Loader2 } from "lucide-react";

export function Alerts() {
  const { data: alerts, isLoading } = useAlertsStats();

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold">Alertas Inteligentes</h1>
        <p className="text-muted-foreground mt-1">Clientes que devem retornar para manutenção.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="space-y-4">
          {(!alerts || alerts.length === 0) ? (
            <div className="bg-card rounded-3xl p-12 text-center border border-border border-dashed">
              <BellRing className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-bold mb-2">Nenhum alerta pendente</h3>
              <p className="text-muted-foreground">Tudo em dia com os retornos dos clientes.</p>
            </div>
          ) : (
            alerts.map((alert: any, i: number) => (
              <div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover-elevate">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-50 text-red-500 rounded-2xl mt-1">
                    <CalendarClock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{alert.clientName}</h3>
                    <p className="text-muted-foreground text-sm mb-2">
                      Fez <strong>{alert.serviceName}</strong> há {alert.daysSince} dias.
                    </p>
                    <div className="p-3 bg-muted rounded-xl text-sm font-medium italic border-l-4 border-primary">
                      "{alert.suggestedMessage}"
                    </div>
                  </div>
                </div>
                
                <a 
                  href={`https://wa.me/55${alert.clientWhatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(alert.suggestedMessage)}`}
                  target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1DA851] text-white rounded-xl font-semibold shadow-lg shadow-[#25D366]/20 transition-all shrink-0"
                >
                  <MessageCircle className="w-5 h-5" /> Enviar Mensagem
                </a>
              </div>
            ))
          )}
        </div>
      )}
    </AppLayout>
  );
}
