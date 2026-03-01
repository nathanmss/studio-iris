import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { LandingPage } from "./pages/public/Landing";
import { BookingPage } from "./pages/public/Booking";
import { DashboardOverview } from "./pages/dashboard/Overview";
import { ServicesList } from "./pages/dashboard/ServicesList";
import { ClientsList } from "./pages/dashboard/ClientsList";
import { StaffList } from "./pages/dashboard/StaffList";
import { Alerts } from "./pages/dashboard/Alerts";
import NotFound from "@/pages/not-found";

// App shell to handle global providers
function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={LandingPage} />
      <Route path="/agendamento" component={BookingPage} />
      
      {/* Dashboard Routes (Protected by AppLayout internally) */}
      <Route path="/app" component={DashboardOverview} />
      <Route path="/app/servicos" component={ServicesList} />
      <Route path="/app/clientes" component={ClientsList} />
      <Route path="/app/profissionais" component={StaffList} />
      <Route path="/app/alertas" component={Alerts} />
      <Route path="/app/financeiro" component={() => <div className="p-8">Financeiro (Módulo em construção)</div>} />
      <Route path="/app/agenda" component={() => <div className="p-8">Agenda Detalhada (Módulo em construção)</div>} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
