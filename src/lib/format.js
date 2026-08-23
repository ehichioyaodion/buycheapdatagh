export function formatGHS(amount) {
  return `GH₵${amount.toFixed(2)}`;
}

export function formatPhoneDisplay(digits) {
  const d = digits.replace(/\D/g, "").slice(0, 10);
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 10)].filter(Boolean);
  return parts.join(" ");
}

export function isValidGhPhone(digits) {
  const d = digits.replace(/\D/g, "");
  return d.length === 10 && d.startsWith("0");
}
