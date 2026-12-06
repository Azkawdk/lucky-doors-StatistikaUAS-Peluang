import { describe, it, expect } from 'vitest';
import { randomReward, drawFromBox } from '../src/utils/randomReward';
import { LEVELS, validateLevel } from '../src/data/levels';
import { REWARDS } from '../src/data/rewards';
import { explainDist, explainCompound, explainBox, makeQuiz, gemProb } from '../src/utils/explain';
import { calculatePercentage } from '../src/utils/probability';

// PRNG deterministik (mulberry32) agar simulasi dapat diulang
const seeded = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const N = 200000;

describe('konfigurasi level', () => {
  it('ada 5 level dengan jumlah pintu 3,4,4,5,5', () => expect(LEVELS.map((l) => l.doorCount)).toEqual([3, 4, 4, 5, 5]));
  for (const level of LEVELS) it(`Level ${level.id}: semua distribusi tepat 100%`, () => {
    expect(validateLevel(level)).toEqual({ valid: true, errors: [] });
    if (level.mode === 'dist') for (const door of level.doors) {
      expect(door.rewards.reduce((s, r) => s + r.probability, 0)).toBe(100);
      for (const r of door.rewards) expect(REWARDS[r.id]).toBeDefined();
    }
  });
  it('Level 4 berisi 5 Red, 3 Blue, 2 Golden', () => expect(LEVELS[3].box).toEqual({ red: 5, blue: 3, golden: 2 }));
  it('level dengan distribusi rusak ditolak', () => {
    const bad = { id: 9, mode: 'dist', doorCount: 1, doors: [{ id: 'A', rewards: [{ id: 'bronze', probability: 70 }] }] };
    expect(validateLevel(bad).valid).toBe(false);
  });
});

describe('randomReward', () => {
  const dist = [{ id: 'a', probability: 60 }, { id: 'b', probability: 25 }, { id: 'c', probability: 15 }];
  it('batas kumulatif deterministik', () => {
    expect(randomReward(dist, () => 0).id).toBe('a');
    expect(randomReward(dist, () => 0.5999).id).toBe('a');
    expect(randomReward(dist, () => 0.6).id).toBe('b');
    expect(randomReward(dist, () => 0.8499).id).toBe('b');
    expect(randomReward(dist, () => 0.85).id).toBe('c');
    expect(randomReward(dist, () => 0.9999999).id).toBe('c');
  });
  it('tidak pernah mengembalikan hadiah berprobabilitas 0', () => {
    const d = [{ id: 'x', probability: 100 }, { id: 'y', probability: 0 }];
    for (let i = 0; i <= 100; i++) expect(randomReward(d, () => i / 100 * 0.999999).id).toBe('x');
    expect(randomReward([{ id: 'x', probability: 0 }, { id: 'y', probability: 100 }], () => 0).id).toBe('y');
  });
  it('menolak distribusi yang tidak 100%', () => {
    expect(() => randomReward([{ id: 'a', probability: 50 }])).toThrow(/100%/);
    expect(() => randomReward([])).toThrow();
    expect(() => randomReward(null)).toThrow();
  });
  it('simulasi: frekuensi pengamatan sesuai teori di setiap pintu (galat < 4σ)', () => {
    for (const level of LEVELS.filter((l) => l.mode === 'dist')) for (const door of level.doors) {
      const rng = seeded(level.id * 100 + door.id.charCodeAt(0)), counts = {};
      for (let i = 0; i < N; i++) { const r = randomReward(door.rewards, rng); counts[r.id] = (counts[r.id] || 0) + 1; }
      let chi = 0;
      for (const r of door.rewards) {
        const p = r.probability / 100, obs = (counts[r.id] || 0) / N, sigma = Math.sqrt(p * (1 - p) / N);
        if (p > 0) expect(Math.abs(obs - p)).toBeLessThan(4 * sigma + 1e-9);
        chi += ((counts[r.id] || 0) - N * p) ** 2 / (N * p);
      }
      expect(chi).toBeLessThan(25); // kritis chi-kuadrat df<=5 pada alpha=0.0001 ≈ 25.7
    }
  });
  it('simulasi dengan Math.random asli tetap mendekati teori', () => {
    const d = LEVELS[0].doors[0].rewards, c = {};
    for (let i = 0; i < 100000; i++) { const r = randomReward(d); c[r.id] = (c[r.id] || 0) + 1; }
    expect(Math.abs(c.bronze / 100000 - 0.6)).toBeLessThan(0.01);
    expect(Math.abs(c.crystal / 100000 - 0.25)).toBeLessThan(0.01);
  });
  it('hasil tidak bergantung pada pintu/progres: fungsi hanya memakai distribusi & rng', () => {
    expect(randomReward.length).toBeLessThanOrEqual(2);
    expect(randomReward(dist, seeded(7)).id).toBe(randomReward(dist.map((x) => ({ ...x })), seeded(7)).id);
  });
});

describe('drawFromBox (tanpa pengembalian)', () => {
  it('mengurangi tepat satu butir & menjaga total', () => {
    const b = { red: 5, blue: 3, golden: 2 }, { key, box } = drawFromBox(b, () => 0);
    expect(key).toBe('red'); expect(box).toEqual({ red: 4, blue: 3, golden: 2 }); expect(b.red).toBe(5);
  });
  it('batas indeks', () => {
    expect(drawFromBox({ red: 5, blue: 3, golden: 2 }, () => 0.5).key).toBe('blue');
    expect(drawFromBox({ red: 5, blue: 3, golden: 2 }, () => 0.999999).key).toBe('golden');
  });
  it('mengosongkan peti persis 10 pengambilan, tidak pernah melebihi isi', () => {
    let box = { red: 5, blue: 3, golden: 2 }; const got = { red: 0, blue: 0, golden: 0 }, rng = seeded(3);
    for (let i = 0; i < 10; i++) { const d = drawFromBox(box, rng); got[d.key]++; box = d.box; }
    expect(got).toEqual({ red: 5, blue: 3, golden: 2 });
    expect(() => drawFromBox(box)).toThrow();
  });
  it('simulasi: P(Golden | Blue pertama) ≈ 2/9', () => {
    const rng = seeded(11); let blue1 = 0, golden2 = 0;
    for (let i = 0; i < N; i++) { const a = drawFromBox({ red: 5, blue: 3, golden: 2 }, rng); if (a.key !== 'blue') continue; blue1++; if (drawFromBox(a.box, rng).key === 'golden') golden2++; }
    expect(Math.abs(golden2 / blue1 - 2 / 9)).toBeLessThan(0.01);
  });
  it('simulasi: P(Blue) pengambilan pertama ≈ 3/10', () => {
    const rng = seeded(5); let blue = 0;
    for (let i = 0; i < N; i++) if (drawFromBox({ red: 5, blue: 3, golden: 2 }, rng).key === 'blue') blue++;
    expect(Math.abs(blue / N - 0.3)).toBeLessThan(0.01);
  });
  it('input tidak valid', () => { expect(() => drawFromBox({ a: -1 })).toThrow(); expect(() => drawFromBox({})).toThrow(); });
});

describe('penjelasan cocok dengan konfigurasi game', () => {
  it('semua hadiah di semua pintu: persen & pecahan sesuai data', () => {
    for (const level of LEVELS.filter((l) => l.mode === 'dist')) for (const door of level.doors) for (const r of door.rewards) {
      const e = explainDist(level, door, r), pct = `${r.probability}%`;
      expect(e.p).toBeCloseTo(r.probability / 100, 9);
      expect(e.lines.join('\n')).toContain(`P(A) = ${r.probability} / 100`);
      expect(e.lines.join('\n')).toContain(`P(A) = ${pct}`);
      if (level.complement) expect(e.lines.join('\n')).toContain(`${100 - r.probability}%`);
    }
  });
  it('contoh Level 2: gem 30% → bukan gem 70%', () => {
    const door = LEVELS[1].doors[0], r = door.rewards.find((x) => x.id === 'crystal');
    expect(explainDist(LEVELS[1], door, r).lines.join('\n')).toContain('= 0,7 = 70%');
  });
  it('Level 3: gem 40% dan 40% → 16%', () => {
    const l = LEVELS[2], a = l.doors[0], b = l.doors[1];
    expect(gemProb(a)).toBe(0.4); expect(gemProb(b)).toBe(0.4);
    const e = explainCompound(l, [{ door: a, reward: a.rewards[0] }, { door: a, reward: a.rewards[1] }]);
    expect(e.joint).toBe(0.16); expect(e.lines.join('\n')).toContain('0,4 × 0,4 = 0,16 = 16%');
  });
  it('Level 5: P(B|A) = P(B) untuk kejadian saling bebas', () => {
    const l = LEVELS[4], a = l.doors[0], c = l.doors[2];
    const e = explainCompound(l, [{ door: a, reward: a.rewards[0] }, { door: c, reward: c.rewards[0] }]);
    expect(e.lines.join('\n')).toContain(`P(B | A) = ${String(e.joint).replace('.', ',')} / 0,2 = 0,4 = 40%`);
  });
  it('Level 4: P(Golden|Blue) = 2/9 dan ruang sampel menyusut 10 → 9', () => {
    const before0 = { red: 5, blue: 3, golden: 2 }, before = { red: 5, blue: 2, golden: 2 };
    const e = explainBox(before, 'golden', { key: 'blue', before0 });
    expect(e.p).toBeCloseTo(2 / 9, 9);
    const text = e.lines.join('\n');
    expect(text).toContain('n(S) = 9'); expect(text).toContain('2 / 9'); expect(text).toContain('10 → 9'); expect(text).toContain('= 0,2222');
  });
  it('Level 4: pengambilan sejenis (Blue lalu Blue) memakai 2/9', () => {
    const e = explainBox({ red: 5, blue: 2, golden: 2 }, 'blue', { key: 'blue', before0: { red: 5, blue: 3, golden: 2 } });
    expect(e.p).toBeCloseTo(2 / 9, 9);
  });
  it('kuis: tepat satu jawaban benar = 100 − P(A)', () => {
    for (const door of LEVELS[4].doors) for (const r of door.rewards) {
      const q = makeQuiz(r), ok = q.options.filter((o) => o.correct);
      expect(ok).toHaveLength(1); expect(ok[0].value).toBe(100 - r.probability);
      expect(new Set(q.options.map((o) => o.value)).size).toBe(q.options.length);
    }
  });
});
