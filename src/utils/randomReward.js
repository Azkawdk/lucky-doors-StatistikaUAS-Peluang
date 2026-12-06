import { validateProbabilityDistribution } from './probability';

// Pemilihan acak berbobot. Fungsi ini TIDAK menerima info pemain/level/pintu,
// sehingga hasil tidak dapat dimanipulasi. rng dapat diganti hanya untuk pengujian.
export function randomReward(rewards, rng = Math.random) {
  const v = validateProbabilityDistribution(rewards);
  if (!v.valid) throw new Error('Probability weights must total 100%: ' + v.errors.join('; '));
  const x = rng() * v.total;
  let cumulative = 0;
  for (const reward of rewards) {
    cumulative += reward.probability;
    if (x < cumulative) return reward;
  }
  return [...rewards].reverse().find((r) => r.probability > 0);
}

// Pengambilan tanpa pengembalian: setiap butir sisa berpeluang sama.
export function drawFromBox(box, rng = Math.random) {
  const entries = Object.entries(box);
  const total = entries.reduce((s, [, n]) => s + n, 0);
  if (entries.some(([, n]) => !Number.isInteger(n) || n < 0)) throw new RangeError('Isi kotak tidak valid');
  if (total <= 0) throw new RangeError('Kotak sudah kosong');
  let idx = Math.min(total - 1, Math.floor(rng() * total));
  for (const [key, n] of entries) {
    if (idx < n) return { key, box: { ...box, [key]: n - 1 } };
    idx -= n;
  }
}
