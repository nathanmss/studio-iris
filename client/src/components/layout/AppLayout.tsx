import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { 
  LayoutDashboard, CalendarDays, Users, Scissors, 
  UserCircle, DollarSign, Bell, LogOut, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { user, isLoading, isAuthenticated, isMaster } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    window.location.href = "/api/login";
    return null;
  }

  const menuItems = [
    { icon: LayoutDashboard, label: "Visão Geral", path: "/app", show: true },
    { icon: CalendarDays, label: "Agenda", path: "/app/agenda", show: true },
    { icon: Users, label: "Clientes", path: "/app/clientes", show: isMaster },
    { icon: Scissors, label: "Serviços", path: "/app/servicos", show: isMaster },
    { icon: UserCircle, label: "Profissionais", path: "/app/profissionais", show: isMaster },
    { icon: DollarSign, label: "Financeiro", path: "/app/financeiro", show: isMaster },
    { icon: Bell, label: "Alertas", path: "/app/alertas", show: isMaster },
  ].filter(item => item.show);

  return (
    <div className="min-h-screen flex bg-muted/30">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border hidden md:flex flex-col">
        <div className="h-20 flex items-center px-6 border-b border-border">
          <Link href="/app" className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white">
              <Scissors className="w-4 h-4" />
            </div>
            <span className="font-serif font-bold text-lg">Studio Iris</span>
          </Link>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link 
                key={item.path} 
                href={item.path}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-primary/10 text-primary font-semibold' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'}
                `}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold">
              {user?.firstName?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
            </div>
          </div>
          <a href="/api/logout" className="flex items-center justify-center gap-2 w-full py-2.5 text-sm text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
            <LogOut className="w-4 h-4" />
            Sair
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-card border-b border-border flex items-center px-8 md:hidden">
           <span className="font-serif font-bold text-lg">Studio Iris</span>
        </header>
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
