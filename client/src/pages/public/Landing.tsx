import { PublicLayout } from "@/components/layout/PublicLayout";
import { Link } from "wouter";
import { Scissors, Star, CalendarHeart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function LandingPage() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* landing page hero luxury salon interior */}
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=80" 
            alt="Interior do salão" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent dark:from-background dark:via-background/90" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20 backdrop-blur-sm">
              ✨ Experiência Premium em Beleza
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-[1.1] mb-6">
              Realce sua <br/>
              <span className="text-gradient">beleza natural</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl">
              Profissionais especializados, ambiente sofisticado e atendimento exclusivo. 
              Descubra a melhor versão de você mesma no Studio Iris Damasceno.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/agendamento" className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold shadow-xl shadow-primary/25 hover:shadow-2xl hover:-translate-y-1 transition-all text-center text-lg">
                Agendar Horário
              </Link>
              <a href="#servicos" className="px-8 py-4 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-md text-foreground font-semibold border border-border hover:bg-white dark:hover:bg-black transition-all text-center text-lg">
                Conheça os Serviços
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Star, title: "Qualidade Premium", desc: "Utilizamos apenas os melhores produtos do mercado mundial." },
              { icon: Scissors, title: "Profissionais de Elite", desc: "Nossa equipe está em constante especialização e treinamento." },
              { icon: CalendarHeart, title: "Atendimento Exclusivo", desc: "Cada cliente é única. Personalizamos cada etapa do serviço." }
            ].map((feature, i) => (
              <div key={i} className="text-center group hover-elevate p-8 rounded-3xl bg-background border border-border/50">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section id="servicos" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Nossos Serviços</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-16 text-lg">
            Um portfólio completo focado em trazer o melhor resultado para o seu cabelo e bem-estar.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Corte Feminino", price: "A partir de R$ 120", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80" },
              { name: "Mechas & Reflexos", price: "A partir de R$ 350", img: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=600&q=80" },
              { name: "Tratamentos", price: "A partir de R$ 180", img: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&w=600&q=80" },
              { name: "Penteados", price: "A partir de R$ 200", img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=600&q=80" }
            ].map((s, i) => (
              <div key={i} className="group relative overflow-hidden rounded-3xl aspect-[4/5] hover-elevate">
                {/* woman getting hair styled */}
                <img src={s.img} alt={s.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                  <h3 className="text-white font-serif text-2xl font-bold mb-1">{s.name}</h3>
                  <p className="text-white/80 font-medium">{s.price}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16">
            <Link href="/agendamento" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-accent transition-colors text-lg">
              Ver lista completa e agendar <Sparkles className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
