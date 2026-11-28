export type NumericValidationResult = { ok: true; value: number } | { ok: false; error: string };

export function validateNumberRange(
  raw: string | number,
  label: string,
  min: number,
  max: number,
  options?: { integer?: boolean },
): NumericValidationResult {
  const num = typeof raw === 'number' ? raw : Number(String(raw).trim());
  if (!Number.isFinite(num) || String(raw).trim() === '') {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  if (options?.integer && !Number.isInteger(num)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  if (num < min) {
    return { ok: false, error: `${label} must be at least ${min}.` };
  }
  if (num > max) {
    return { ok: false, error: `${label} must be ${max} or less.` };
  }
  return { ok: true, value: num };
}
