import { AppLayout } from "@/components/layout/AppLayout";
import { useEmployees, useCreateEmployee } from "@/hooks/use-employees";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { Plus, Loader2, UserCircle } from "lucide-react";

export function StaffList() {
  const { data: employees, isLoading } = useEmployees();
  const createEmployee = useCreateEmployee();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [commission, setCommission] = useState("30");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createEmployee.mutate({
      name,
      commissionPercentage: parseInt(commission),
      active: true
    }, {
      onSuccess: () => { setIsOpen(false); setName(""); }
    });
  };

  return (
    <AppLayout>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold">Equipe</h1>
          <p className="text-muted-foreground mt-1">Gerencie os profissionais do salão.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl px-6 shadow-md">
              <Plus className="w-4 h-4 mr-2" /> Novo Profissional
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-3xl">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">Adicionar Profissional</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label className="text-sm font-medium">Nome</label>
                <Input value={name} onChange={e => setName(e.target.value)} required className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Comissão (%)</label>
                <Input type="number" value={commission} onChange={e => setCommission(e.target.value)} required className="mt-1" />
              </div>
              <Button type="submit" disabled={createEmployee.isPending} className="w-full mt-6 rounded-xl">
                {createEmployee.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Salvar'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {employees?.map(employee => (
            <div key={employee.id} className="bg-card rounded-2xl p-6 border border-border flex items-center gap-5 hover-elevate">
              <div className="w-16 h-16 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                <UserCircle className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{employee.name}</h3>
                <div className="text-sm text-primary font-medium mt-1">Comissão: {employee.commissionPercentage}%</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
