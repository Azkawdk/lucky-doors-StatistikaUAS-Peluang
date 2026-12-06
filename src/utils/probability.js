// Semua fungsi memakai peluang desimal (0..1) secara internal.
const round = (x) => Math.round(x * 1e9) / 1e9;
const isProb = (p) => typeof p === 'number' && Number.isFinite(p) && p >= 0 && p <= 1;
const check = (p, name = 'Peluang') => {
  if (!isProb(p)) throw new RangeError(`${name} harus bilangan antara 0 dan 1 (diterima: ${p})`);
};

export function calculateSimpleProbability(favorable, total) {
  if (!Number.isInteger(favorable) || !Number.isInteger(total)) throw new TypeError('n(A) dan n(S) harus bilangan bulat');
  if (total <= 0) throw new RangeError('n(S) harus lebih dari 0 (pembagian nol)');
  if (favorable < 0 || favorable > total) throw new RangeError('n(A) harus di antara 0 dan n(S)');
  return favorable / total;
}
export function calculateComplementProbability(p) { check(p); return round(1 - p); }
export function calculateIndependentProbability(a, b) { check(a, 'P(A)'); check(b, 'P(B)'); return round(a * b); }
export function calculateConditionalProbability(joint, condition) {
  check(joint, 'P(A∩B)'); check(condition, 'P(B)');
  if (condition === 0) throw new RangeError('P(syarat) tidak boleh 0 (pembagian nol)');
  if (joint > condition + 1e-12) throw new RangeError('P(A∩B) tidak boleh melebihi P(syarat)');
  return round(Math.min(1, joint / condition));
}
export function calculatePercentage(p) { check(p); return Math.round(p * 1e6) / 1e4; }

// distribution: array of { probability } dalam persen. Total harus tepat 100.
export function validateProbabilityDistribution(distribution) {
  const errors = [];
  if (!Array.isArray(distribution) || distribution.length === 0) return { valid: false, total: 0, errors: ['Distribusi harus array tidak kosong'] };
  let total = 0;
  distribution.forEach((d, i) => {
    const p = d && d.probability;
    if (typeof p !== 'number' || !Number.isFinite(p) || p < 0 || p > 100) errors.push(`Item ${i + 1}: probabilitas tidak valid (${p})`);
    else total += p;
  });
  if (Math.abs(total - 100) > 1e-6) errors.push(`Total probabilitas ${total}% (harus 100%)`);
  return { valid: errors.length === 0, total, errors };
}

export const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export function simplifyFraction(n, d) {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d <= 0) throw new RangeError('Pecahan tidak valid');
  const g = gcd(n, d) || 1; return [n / g, d / g];
}
