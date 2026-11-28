/**
 * Formats an amount in paise to Indian Rupee display string.
 * Uses Intl.NumberFormat for correct Indian grouping (e.g., 1,00,000).
 * Input must be an integer number of paise.
 */
export function formatCurrency(paise: number): string {
  if (!Number.isInteger(paise)) {
    throw new Error("formatCurrency expects an integer number of paise");
  }
  const rupees = paise / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(rupees);
}

