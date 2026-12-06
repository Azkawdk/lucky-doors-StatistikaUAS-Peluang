import { REWARDS } from '../data/rewards';
import { calculateSimpleProbability, calculateComplementProbability, calculateIndependentProbability, calculateConditionalProbability, calculatePercentage, simplifyFraction } from './probability';

const f = (x) => String(x).replace('.', ',');
const pc = (p) => `${f(calculatePercentage(p))}%`;
const r4 = (x) => Math.round(x * 1e4) / 1e4;
export const gemProb = (door) => door.rewards.filter((r) => REWARDS[r.id].gem).reduce((s, r) => s + r.probability, 0) / 100;

// Penjelasan peluang sederhana (+ komplemen jika level mengaktifkannya)
export function explainDist(level, door, reward) {
  const n = reward.probability, name = REWARDS[reward.id].name;
  const p = calculateSimpleProbability(n, 100), [sn, sd] = simplifyFraction(n, 100);
  const lines = [
    `Ruang sampel Pintu ${door.id}: S = {${door.rewards.map((r) => REWARDS[r.id].name).join(', ')}}`,
    `A = mendapat ${name}`,
    'P(A) = n(A) / n(S)',
    `P(A) = ${n} / 100${sn !== n ? ` = ${sn} / ${sd}` : ''}`,
    `P(A) = ${pc(p)}`
  ];
  if (level.complement) {
    const c = calculateComplementProbability(p);
    lines.push('', "P(A′) = 1 − P(A)", `P(A′) = 1 − ${f(p)} = ${f(c)} = ${pc(c)}`, `Peluang TIDAK mendapat ${name} adalah ${pc(c)}.`);
  }
  return { headline: `Peluang mendapat ${name} = ${pc(p)}`, lines, p };
}

// Peluang majemuk dua percobaan saling bebas: gem di kedua percobaan
export function explainCompound(level, picks) {
  const [a, b] = picks, pA = gemProb(a.door), pB = gemProb(b.door);
  const joint = calculateIndependentProbability(pA, pB);
  const yes = (x) => (REWARDS[x.reward.id].gem ? 'gem' : 'bukan gem');
  const lines = [
    'A = gem pada percobaan 1, B = gem pada percobaan 2',
    `P(A) = ${pc(pA)} (Pintu ${a.door.id}),  P(B) = ${pc(pB)} (Pintu ${b.door.id})`,
    'Pintu diacak ulang tiap percobaan, hasil A tidak memengaruhi B → A dan B saling bebas.',
    'P(A ∩ B) = P(A) × P(B)',
    `P(A ∩ B) = ${f(pA)} × ${f(pB)} = ${f(joint)} = ${pc(joint)}`,
    `Hasil nyata: percobaan 1 = ${yes(a)}, percobaan 2 = ${yes(b)}.`
  ];
  if (level.conditional && pA > 0) {
    const cond = calculateConditionalProbability(joint, pA);
    lines.push('', 'P(B | A) = P(A ∩ B) / P(A)', `P(B | A) = ${f(joint)} / ${f(pA)} = ${f(cond)} = ${pc(cond)}`, `Sama dengan P(B) = ${pc(pB)} → bukti kejadian saling bebas. Bandingkan dengan Level 4 (tak bebas).`);
  }
  return { headline: `Peluang gem di kedua percobaan = ${pc(joint)}`, lines, joint };
}

// Level 4: pengambilan tanpa pengembalian, ruang sampel menyusut
export function explainBox(before, key, prev) {
  const N = Object.values(before).reduce((s, n) => s + n, 0), n = before[key], name = REWARDS[key].name;
  const p = calculateSimpleProbability(n, N);
  const list = (b) => Object.entries(b).map(([k, v]) => `${v} ${REWARDS[k].name}`).join(', ');
  const lines = [`Isi peti sebelum diambil: ${list(before)} → n(S) = ${N}`, `P(${name}) = n / N = ${n} / ${N} = ${pc(p)}`];
  if (prev) {
    const N0 = Object.values(prev.before0).reduce((s, v) => s + v, 0), nA = prev.before0[prev.key], nB0 = prev.before0[key];
    const pA = calculateSimpleProbability(nA, N0), nBA = nB0 - (key === prev.key ? 1 : 0);
    const joint = pA * calculateSimpleProbability(nBA, N0 - 1), cond = calculateConditionalProbability(Math.min(1, joint), pA);
    lines.push('', `Syarat: pengambilan sebelumnya adalah ${REWARDS[prev.key].name} (tidak dikembalikan), ruang sampel menyusut ${N0} → ${N}.`,
      'P(B | A) = P(A ∩ B) / P(A)', `P(B | A) = ${f(r4(joint))} / ${f(r4(pA))} = ${f(r4(cond))}`, `P(B | A) = n(B) / n(S′) = ${n} / ${N} = ${pc(p)}`,
      `Tanpa syarat, P(${name}) di awal = ${nB0} / ${N0} = ${pc(calculateSimpleProbability(nB0, N0))} → berbeda, jadi kejadiannya tak bebas (dependen).`);
  }
  const after = { ...before, [key]: n - 1 };
  lines.push('', `Sisa peti setelah ini: ${list(after)} → n(S) = ${N - 1}`);
  return { headline: prev ? `P(${name} | ${REWARDS[prev.key].name} sebelumnya) = ${pc(p)}` : `Peluang mendapat ${name} = ${pc(p)}`, lines, p };
}

// Kuis Level 5: peluang TIDAK mendapat hadiah yang baru didapat
export function makeQuiz(reward, rng = Math.random) {
  const pct = reward.probability, correct = 100 - pct;
  const pool = [pct, correct - 10, correct + 10, correct - 20, correct + 20, 50, 25].filter((v) => v >= 0 && v <= 100 && v !== correct);
  const opts = [...new Set(pool)].slice(0, 3).map((v) => ({ value: v, correct: false }));
  opts.push({ value: correct, correct: true });
  for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
  return { question: `Berapa peluang TIDAK mendapat ${REWARDS[reward.id].name} di pintu ini? (P(A′) = 1 − ${f(pct / 100)})`, options: opts };
}
