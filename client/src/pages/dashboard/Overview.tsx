import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/use-auth";
import { useFinancialStats } from "@/hooks/use-stats";
import { useAppointments } from "@/hooks/use-appointments";
import { formatCurrency } from "@/lib/format";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { DollarSign, Users, Scissors, TrendingUp, Clock } from "lucide-react";

export function DashboardOverview() {
  const { user, isMaster } = useAuth();
  
  // Use today's date to fetch today's appointments
  const today = new Date().toISOString().split('T')[0];
  const { data: appointments } = useAppointments({ startDate: today, endDate: today });
  const { data: stats } = useFinancialStats();

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold">Olá, {user?.firstName}</h1>
        <p className="text-muted-foreground mt-1">Aqui está o resumo do seu dia no Studio Iris.</p>
      </div>

      {isMaster && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Faturamento (Mês)</p>
                <h3 className="text-2xl font-bold mt-2">{formatCurrency(stats?.totalRevenue || 0)}</h3>
              </div>
              <div className="p-3 bg-primary/10 text-primary rounded-xl"><DollarSign className="w-5 h-5" /></div>
            </div>
            <div className="mt-4 flex items-center text-sm text-green-600 font-medium">
              <TrendingUp className="w-4 h-4 mr-1" /> +12% em relação a ontem
            </div>
          </div>
          
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Lucro Salão</p>
                <h3 className="text-2xl font-bold mt-2">{formatCurrency(stats?.salonShare || 0)}</h3>
              </div>
              <div className="p-3 bg-accent/10 text-accent rounded-xl"><DollarSign className="w-5 h-5" /></div>
            </div>
          </div>
          
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Agendamentos Hoje</p>
                <h3 className="text-2xl font-bold mt-2">{appointments?.length || 0}</h3>
              </div>
              <div className="p-3 bg-secondary text-secondary-foreground rounded-xl"><Users className="w-5 h-5" /></div>
            </div>
          </div>
          
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Ticket Médio</p>
                <h3 className="text-2xl font-bold mt-2">{formatCurrency((stats?.totalRevenue || 0) / (appointments?.length || 1))}</h3>
              </div>
              <div className="p-3 bg-blue-500/10 text-blue-600 rounded-xl"><Scissors className="w-5 h-5" /></div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-card rounded-3xl shadow-sm border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h2 className="text-xl font-bold font-serif">Sua Agenda de Hoje</h2>
          <span className="text-sm text-muted-foreground">{format(new Date(), "EEEE, dd 'de' MMMM", { locale: ptBR })}</span>
        </div>
        <div className="p-0">
          {(!appointments || appointments.length === 0) ? (
            <div className="p-12 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium">Nenhum agendamento para hoje</p>
              <p className="text-muted-foreground mt-1 text-sm">Aproveite para organizar seus materiais.</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {appointments.map((apt: any) => (
                <div key={apt.id} className="p-6 flex items-center gap-6 hover:bg-muted/50 transition-colors">
                  <div className="w-20 text-center font-bold text-lg text-primary border-r border-border pr-6">
                    {format(new Date(apt.startTime), 'HH:mm')}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg">Cliente ID: {apt.clientId}</h4>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1"><Scissors className="w-4 h-4" /> Serv ID: {apt.serviceId}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-foreground">{formatCurrency(apt.value)}</div>
                    <div className={`text-xs mt-1 px-2 py-1 rounded-full inline-block ${
                      apt.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {apt.status === 'completed' ? 'Concluído' : 'Agendado'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
