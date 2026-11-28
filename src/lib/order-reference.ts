/**
 * Generates a unique order reference string.
 * Format: CG-YYYYMMDD-XXXXXXXX (CG prefix + date + 8 hex chars from crypto)
 * Uses crypto.getRandomValues for cryptographic randomness, deterministically testable via mocking.
 */
export function generateOrderRef(): string {
  const now = new Date();
  const date = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("");

  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  const hex = array[0].toString(16).toUpperCase().padStart(8, "0");

  return `CG-${date}-${hex}`;
}

