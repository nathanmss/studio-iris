import { useState } from "react";
import { Link } from "wouter";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { useServices } from "@/hooks/use-services";
import { useEmployees } from "@/hooks/use-employees";
import { useCreateAppointment } from "@/hooks/use-appointments";
import { formatCurrency, formatDuration } from "@/lib/format";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, CheckCircle2, ChevronRight, ChevronLeft, Star } from "lucide-react";
import { format, addDays } from "date-fns";
import { ptBR } from "date-fns/locale";

export function BookingPage() {
  const [step, setStep] = useState(1);
  const { data: services, isLoading: loadingServices } = useServices();
  const { data: employees, isLoading: loadingEmployees } = useEmployees();
  const createAppointment = useCreateAppointment();

  // Booking State
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  
  // Client Info State
  const [clientInfo, setClientInfo] = useState({
    name: "",
    whatsapp: "",
    hairType: "",
  });

  const selectedService = services?.find(s => s.id === selectedServiceId);
  const selectedEmployee = employees?.find(e => e.id === selectedEmployeeId);

  // Mock available times based on date
  const availableTimes = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"];

  const handleComplete = async () => {
    if (!selectedServiceId || !selectedEmployeeId || !selectedDate || !selectedTime) return;
    
    // In a real app, we would create the client first if they don't exist
    // For MVP, we simulate sending the data
    const [hours, minutes] = selectedTime.split(':');
    const startTime = new Date(selectedDate);
    startTime.setHours(parseInt(hours), parseInt(minutes), 0);
    
    const endTime = new Date(startTime.getTime() + (selectedService?.durationMinutes || 60) * 60000);

    const res = await fetch("/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(clientInfo),
    });
    
    if (!res.ok) {
      console.error("Failed to create client");
      return;
    }
    
    const client = await res.json();

    createAppointment.mutate({
      serviceId: selectedServiceId,
      employeeId: selectedEmployeeId,
      clientId: client.id,
      startTime,
      endTime,
      value: selectedService?.price || 0,
      commissionPercentage: selectedEmployee?.commissionPercentage || 0,
      notes: clientInfo.hairType,
      status: "scheduled"
    }, {
      onSuccess: () => setStep(5)
    });
  };

  const isStepValid = () => {
    if (step === 1) return !!selectedServiceId;
    if (step === 2) return !!selectedEmployeeId;
    if (step === 3) return !!selectedDate && !!selectedTime;
    if (step === 4) return clientInfo.name.length > 2 && clientInfo.whatsapp.length > 8;
    return true;
  };

  return (
    <PublicLayout>
      <div className="max-w-3xl mx-auto px-4 py-12 md:py-20">
        {step < 5 && (
          <div className="mb-12">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-muted -z-10 rounded-full">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-500" 
                  style={{ width: `${((step - 1) / 3) * 100}%` }}
                />
              </div>
              {[1, 2, 3, 4].map(num => (
                <div 
                  key={num}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    step >= num ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-card border-2 border-muted text-muted-foreground'
                  }`}
                >
                  {num}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3 text-xs font-medium text-muted-foreground px-1">
              <span>Serviço</span>
              <span>Profissional</span>
              <span>Data/Hora</span>
              <span>Seus Dados</span>
            </div>
          </div>
        )}

        <div className="bg-card rounded-3xl p-6 md:p-10 shadow-xl border border-border">
          {/* STEP 1: SERVICE */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-serif font-bold mb-6">Escolha o Serviço</h2>
              {loadingServices ? (
                <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services?.filter(s => s.active).map(service => (
                    <div 
                      key={service.id}
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`p-5 rounded-2xl cursor-pointer transition-all border-2 ${
                        selectedServiceId === service.id 
                        ? 'border-primary bg-primary/5' 
                        : 'border-transparent bg-muted hover:bg-muted/80'
                      }`}
                    >
                      <h3 className="font-bold text-lg">{service.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1 mb-3 line-clamp-2">{service.description}</p>
                      <div className="flex items-center justify-between text-sm font-medium">
                        <span className="text-primary">{formatCurrency(service.price)}</span>
                        <span>{formatDuration(service.durationMinutes)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STEP 2: EMPLOYEE */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-serif font-bold mb-6">Escolha o Profissional</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div 
                  onClick={() => setSelectedEmployeeId(0)} // 0 could mean "Anyone"
                  className={`p-5 rounded-2xl cursor-pointer transition-all border-2 flex items-center gap-4 ${
                    selectedEmployeeId === 0 ? 'border-primary bg-primary/5' : 'border-transparent bg-muted hover:bg-muted/80'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Star className="w-5 h-5 text-primary" /></div>
                  <div className="font-bold">Sem Preferência</div>
                </div>
                {employees?.filter(e => e.active).map(employee => (
                  <div 
                    key={employee.id}
                    onClick={() => setSelectedEmployeeId(employee.id)}
                    className={`p-5 rounded-2xl cursor-pointer transition-all border-2 flex items-center gap-4 ${
                      selectedEmployeeId === employee.id ? 'border-primary bg-primary/5' : 'border-transparent bg-muted hover:bg-muted/80'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xl">
                      {employee.name.charAt(0)}
                    </div>
                    <div className="font-bold">{employee.name}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: DATE & TIME */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-serif font-bold mb-6">Data e Horário</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    locale={ptBR}
                    disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 1} // Disable past, Sun, Mon
                    className="rounded-2xl border p-4 shadow-sm"
                  />
                </div>
                <div>
                  <h3 className="font-bold mb-4">Horários Disponíveis</h3>
                  {selectedDate ? (
                    <div className="grid grid-cols-3 gap-3">
                      {availableTimes.map(time => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`py-3 rounded-xl text-sm font-medium transition-all ${
                            selectedTime === time 
                            ? 'bg-primary text-primary-foreground shadow-md' 
                            : 'bg-muted hover:bg-secondary text-foreground'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-muted-foreground bg-muted/50 rounded-2xl border border-dashed">
                      Selecione uma data para ver os horários
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: INFO */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-serif font-bold mb-6">Seus Dados</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome Completo *</label>
                  <Input 
                    value={clientInfo.name}
                    onChange={e => setClientInfo(prev => ({...prev, name: e.target.value}))}
                    placeholder="Como gostaria de ser chamada?"
                    className="h-12 rounded-xl text-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">WhatsApp *</label>
                  <Input 
                    value={clientInfo.whatsapp}
                    onChange={e => setClientInfo(prev => ({...prev, whatsapp: e.target.value}))}
                    placeholder="(11) 99999-9999"
                    className="h-12 rounded-xl text-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tipo/Histórico do Cabelo (Opcional)</label>
                  <Textarea 
                    value={clientInfo.hairType}
                    onChange={e => setClientInfo(prev => ({...prev, hairType: e.target.value}))}
                    placeholder="Tem química? Qual textura?"
                    className="rounded-xl resize-none"
                    rows={3}
                  />
                </div>
                
                <div className="p-5 bg-secondary/30 rounded-2xl mt-8">
                  <h4 className="font-bold mb-2">Resumo do Agendamento</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li><span className="font-medium text-foreground">Serviço:</span> {selectedService?.name} ({formatCurrency(selectedService?.price || 0)})</li>
                    <li><span className="font-medium text-foreground">Data:</span> {selectedDate && format(selectedDate, "dd 'de' MMMM", { locale: ptBR })} às {selectedTime}</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: SUCCESS */}
          {step === 5 && (
            <div className="animate-in zoom-in-95 duration-500 text-center py-12">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-serif font-bold mb-4">Agendamento Confirmado!</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Sua reserva para <strong>{selectedService?.name}</strong> foi confirmada para o dia <strong>{selectedDate && format(selectedDate, "dd/MM")}</strong> às <strong>{selectedTime}</strong>.
              </p>
              <Link href="/" className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-xl transition-all">
                Voltar ao Início
              </Link>
            </div>
          )}

          {/* NAVIGATION BUTTONS */}
          {step < 5 && (
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
              <Button 
                variant="ghost" 
                onClick={() => setStep(prev => prev - 1)}
                disabled={step === 1 || createAppointment.isPending}
                className="rounded-xl px-6"
              >
                <ChevronLeft className="w-4 h-4 mr-2" /> Voltar
              </Button>
              
              {step < 4 ? (
                <Button 
                  onClick={() => setStep(prev => prev + 1)}
                  disabled={!isStepValid()}
                  className="rounded-xl px-8 h-12 bg-primary hover:bg-primary/90 text-white"
                >
                  Avançar <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button 
                  onClick={handleComplete}
                  disabled={!isStepValid() || createAppointment.isPending}
                  className="rounded-xl px-8 h-12 bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/25"
                >
                  {createAppointment.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Confirmar Agendamento'}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
