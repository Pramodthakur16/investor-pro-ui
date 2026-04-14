import type { CurrencyMode } from '@types_/commission.types';

/**
 * Format a number as Indian Rupee (₹1,23,456.78)
 */
export function formatINR(amount: number, decimals = 2): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
  return `₹${formatted}`;
}

/**
 * Format a number as US Dollar ($1,234.56)
 */
export function formatUSD(amount: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

/**
 * Format based on active currency mode
 */
export function formatCurrency(
  inrAmount: number,
  usdAmount: number,
  mode: CurrencyMode,
  decimals = 2,
): string {
  return mode === 'INR'
    ? formatINR(inrAmount, decimals)
    : formatUSD(usdAmount, decimals);
}

/**
 * Compact format for large numbers: ₹48.2K, ₹1.2Cr
 */
export function formatCompactINR(amount: number): string {
  if (amount >= 1_00_00_000) return `₹${(amount / 1_00_00_000).toFixed(1)}Cr`;
  if (amount >= 1_00_000) return `₹${(amount / 1_00_000).toFixed(1)}L`;
  if (amount >= 1_000) return `₹${(amount / 1_000).toFixed(1)}K`;
  return formatINR(amount, 0);
}

export function formatCompactUSD(amount: number): string {
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(1)}K`;
  return formatUSD(amount, 0);
}

/**
 * Format a delta amount with + / - prefix and color hint
 */
export function formatDelta(
  amount: number,
  mode: CurrencyMode = 'INR',
): { text: string; isPositive: boolean } {
  const isPositive = amount >= 0;
  const absVal = Math.abs(amount);
  const text = `${isPositive ? '+' : '-'}${mode === 'INR' ? formatINR(absVal) : formatUSD(absVal)}`;
  return { text, isPositive };
}
