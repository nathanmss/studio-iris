import { AppLayout } from "@/components/layout/AppLayout";
import { useClients } from "@/hooks/use-clients";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MessageCircle, FileText, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export function ClientsList() {
  const { data: clients, isLoading } = useClients();

  return (
    <AppLayout>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold">Clientes</h1>
          <p className="text-muted-foreground mt-1">Histórico e CRM dos seus clientes.</p>
        </div>
      </div>

      <div className="bg-card rounded-3xl shadow-sm border border-border overflow-hidden">
        <div className="p-4 border-b border-border flex gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input placeholder="Buscar por nome ou telefone..." className="pl-10 h-12 rounded-xl bg-muted/50 border-transparent focus:bg-background" />
          </div>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-muted/30 text-muted-foreground text-sm font-medium">
                <tr>
                  <th className="px-6 py-4">Nome</th>
                  <th className="px-6 py-4">Contato</th>
                  <th className="px-6 py-4">Tipo Cabelo</th>
                  <th className="px-6 py-4">Cadastrado em</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {clients?.map((client: any) => (
                  <tr key={client.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-6 py-4 font-medium">{client.name}</td>
                    <td className="px-6 py-4">
                      <a href={`https://wa.me/55${client.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-green-600 hover:underline">
                        <MessageCircle className="w-4 h-4" /> {client.whatsapp}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{client.hairType || '-'}</td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {client.createdAt ? format(new Date(client.createdAt), 'dd/MM/yyyy', { locale: ptBR }) : '-'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="icon" className="rounded-xl">
                        <FileText className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
