import { AppLayout } from "@/components/layout/AppLayout";
import { useServices, useCreateService } from "@/hooks/use-services";
import { formatCurrency, formatDuration, parseCurrencyInput } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";

export function ServicesList() {
  const { data: services, isLoading } = useServices();
  const createService = useCreateService();
  const [isOpen, setIsOpen] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [priceStr, setPriceStr] = useState("");
  const [duration, setDuration] = useState("60");
  const [returnDays, setReturnDays] = useState("30");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createService.mutate({
      name,
      description,
      price: parseCurrencyInput(priceStr),
      durationMinutes: parseInt(duration),
      recommendedReturnDays: parseInt(returnDays),
      active: true,
    }, {
      onSuccess: () => {
        setIsOpen(false);
        setName(""); setDescription(""); setPriceStr("");
      }
    });
  };

  return (
    <AppLayout>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold">Serviços</h1>
          <p className="text-muted-foreground mt-1">Gerencie os serviços oferecidos e valores.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl px-6 shadow-md hover:shadow-lg transition-all">
              <Plus className="w-4 h-4 mr-2" /> Novo Serviço
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] rounded-3xl">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">Cadastrar Serviço</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label className="text-sm font-medium">Nome do Serviço</label>
                <Input value={name} onChange={e => setName(e.target.value)} required className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Descrição</label>
                <Textarea value={description} onChange={e => setDescription(e.target.value)} className="mt-1" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Valor (R$)</label>
                  <Input value={priceStr} onChange={e => setPriceStr(e.target.value)} placeholder="0,00" required className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Duração (min)</label>
                  <Input type="number" value={duration} onChange={e => setDuration(e.target.value)} required className="mt-1" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Retorno Recomendado (dias)</label>
                <Input type="number" value={returnDays} onChange={e => setReturnDays(e.target.value)} className="mt-1" />
              </div>
              <Button type="submit" disabled={createService.isPending} className="w-full mt-6 rounded-xl">
                {createService.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Salvar'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services?.map(service => (
            <div key={service.id} className="bg-card rounded-2xl p-6 border border-border shadow-sm hover-elevate">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-xl">{service.name}</h3>
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${service.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {service.active ? 'Ativo' : 'Inativo'}
                </span>
              </div>
              <p className="text-muted-foreground text-sm mb-6 line-clamp-2 min-h-[40px]">{service.description}</p>
              
              <div className="flex justify-between items-center pt-4 border-t border-border">
                <div className="font-bold text-primary text-xl">{formatCurrency(service.price)}</div>
                <div className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">
                  {formatDuration(service.durationMinutes)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
