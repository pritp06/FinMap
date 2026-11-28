/**
 * Formats a numeric value in Indian Rupee (INR) notation using the Indian numbering system
 * (e.g., 1,00,000 rather than 100,000).
 */
export function formatInr(amount: number, maximumFractionDigits = 0): string {
  if (!Number.isFinite(amount)) {
    return '₹0';
  }
  const safe = Object.is(amount, -0) ? 0 : amount;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits,
    minimumFractionDigits: maximumFractionDigits > 0 ? Math.min(2, maximumFractionDigits) : 0,
  }).format(safe);
}

/**
 * Formats large INR values into compact human-readable Indian units (Lakhs / Crores)
 * while preserving exact signage for editorial summaries.
 */
export function formatInrCompact(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '₹0';
  }
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_00_00_000) {
    return `${sign}₹${(abs / 1_00_00_000).toFixed(2)} Cr`;
  }
  if (abs >= 1_00_000) {
    return `${sign}₹${(abs / 1_00_000).toFixed(2)} L`;
  }
  return formatInr(amount);
}

export function formatIndianNumber(value: number, maximumFractionDigits = 2): string {
  if (!Number.isFinite(value)) {
    return '0';
  }
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits,
  }).format(value);
}

export function formatPercent(value: number, fractionDigits = 1): string {
  if (!Number.isFinite(value)) {
    return '0%';
  }
  return `${value.toFixed(fractionDigits)}%`;
}
