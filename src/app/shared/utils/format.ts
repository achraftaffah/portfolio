/** Display formatters shared across features and demos. */

/** `12500` → `"12,500 MAD"` — used for every simulated amount in the demos. */
export const formatMad = (amount: number): string => `${Math.round(amount).toLocaleString('en-US')} MAD`;

/** `"Salma Benjelloun"` → `"SB"` — avatar initials for sample people. */
export const initials = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
