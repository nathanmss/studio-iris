import { ReactNode } from "react";
import { Link } from "wouter";
import { Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white group-hover:shadow-lg group-hover:shadow-primary/30 transition-all">
              <Scissors className="w-5 h-5" />
            </div>
            <span className="font-serif text-xl font-bold text-foreground">Iris Damasceno</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground/80">
            <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
            <a href="#profissionais" className="hover:text-primary transition-colors">Equipe</a>
            <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <a href="/api/login" className="hidden sm:block text-sm font-medium hover:text-primary transition-colors">
              Área da Equipe
            </a>
            <Link href="/agendamento" className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Agendar
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1 pt-20">
        {children}
      </main>
      
      <footer className="bg-secondary/30 pt-16 pb-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
                  <Scissors className="w-4 h-4" />
                </div>
                <span className="font-serif text-xl font-bold">Iris Damasceno</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Realçando sua beleza natural com excelência e sofisticação. Seu momento de cuidado pessoal em um ambiente premium.
              </p>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-6">Contato</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>Av. Paulista, 1000 - Bela Vista</li>
                <li>São Paulo - SP</li>
                <li>(11) 99999-9999</li>
                <li>contato@irisdamasceno.com.br</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-6">Horário de Funcionamento</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex justify-between"><span>Terça a Sexta</span> <span>09:00 - 20:00</span></li>
                <li className="flex justify-between"><span>Sábado</span> <span>09:00 - 18:00</span></li>
                <li className="flex justify-between text-primary font-medium"><span>Domingo e Segunda</span> <span>Fechado</span></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground pt-8 border-t border-border/50">
            &copy; {new Date().getFullYear()} Studio Iris Damasceno. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
