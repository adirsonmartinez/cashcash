/**
 * Formatea un número con separador de miles "." y decimal "," (estilo es-VE/es).
 * Ej: 1500 -> "1.500,00"
 */
export function formatAmount(value: number): string {
  const [intPart, decPart] = Math.abs(value).toFixed(2).split(".");
  const withThousands = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${withThousands},${decPart}`;
}

/**
 * Formatea un valor monetario con símbolo. Ej: 1500 -> "$ 1.500,00"
 */
export function formatCurrency(value: number, symbol = "$"): string {
  const sign = value < 0 ? "-" : "";
  return `${sign}${symbol} ${formatAmount(value)}`;
}
