// Shared formatting utilities

export function formatCurrency(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function parseCurrencyInput(value: string): number {
  // Converts standard BR string like "1.234,56" or "12,50" to integer cents
  const cleanStr = value.replace(/\D/g, '');
  return parseInt(cleanStr, 10) || 0;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}
