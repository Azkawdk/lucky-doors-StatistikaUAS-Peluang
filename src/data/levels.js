import { validateProbabilityDistribution } from '../utils/probability';
const d = (id, name, rewards) => ({ id, name, rewards: Object.entries(rewards).map(([r, probability]) => ({ id: r, probability })) });

export const LEVELS = [
  { id: 1, name: 'The First Chance', difficulty: 'Beginner', doorCount: 3, attempts: 5, stages: 1, mode: 'dist',
    topic: 'Ruang Sampel & Peluang Sederhana',
    desc: 'Tiga pintu, tiga peti berbeda. Pelajari bagaimana hasil yang berbeda punya peluang berbeda.',
    how: 'Pilih satu pintu per ronde. Perhatikan ruang sampel dan peluang tiap hadiah sebelum memilih.',
    doors: [d('A', 'Pintu Mentari', { bronze: 60, crystal: 25, empty: 15 }), d('B', 'Pintu Es', { bronze: 40, crystal: 40, empty: 20 }), d('C', 'Pintu Bulan', { bronze: 20, crystal: 60, empty: 20 })] },
  { id: 2, name: 'The Hidden Fortune', difficulty: 'Beginner', doorCount: 4, attempts: 5, stages: 1, mode: 'dist', complement: true,
    topic: 'Peluang Komplemen',
    desc: 'Empat pintu penuh kejutan. Hitung peluang sebuah hadiah TIDAK muncul.',
    how: 'Setelah membuka pintu, game menghitung P(A′) = 1 − P(A) untuk hadiah yang kamu dapat.',
    doors: [d('A', 'Pintu Mentari', { bronze: 40, silver: 20, crystal: 30, empty: 10 }), d('B', 'Pintu Es', { bronze: 30, gold: 25, crystal: 20, empty: 25 }), d('C', 'Pintu Bulan', { silver: 35, gold: 35, crystal: 10, empty: 20 }), d('D', 'Pintu Api', { bronze: 10, silver: 20, gold: 20, crystal: 30, legendary: 10, empty: 10 })] },
  { id: 3, name: 'The Double Fortune', difficulty: 'Intermediate', doorCount: 4, attempts: 4, stages: 2, mode: 'dist', complement: true,
    topic: 'Peluang Majemuk & Kejadian Saling Bebas',
    desc: 'Setiap ronde membuka dua pintu berturut-turut. Berapa peluang mendapat gem di keduanya?',
    how: 'Tiap ronde punya 2 percobaan. Pintu diacak ulang tiap percobaan, jadi kedua kejadian saling bebas (independen).',
    doors: [d('A', 'Pintu Mentari', { bronze: 40, crystal: 40, empty: 20 }), d('B', 'Pintu Es', { silver: 50, crystal: 30, legendary: 10, empty: 10 }), d('C', 'Pintu Bulan', { bronze: 30, crystal: 50, empty: 20 }), d('D', 'Pintu Api', { gold: 60, legendary: 20, empty: 20 })] },
  { id: 4, name: 'The Fate of Choice', difficulty: 'Advanced', doorCount: 5, attempts: 5, stages: 1, mode: 'box', conditional: true,
    topic: 'Peluang Bersyarat & Kejadian Tak Bebas',
    desc: 'Satu peti berisi 10 gem. Setiap pintu mengambil satu gem tanpa pengembalian.',
    how: 'Peti: 5 Red, 3 Blue, 2 Golden. Gem yang terambil tidak dikembalikan, sehingga ruang sampel menyusut tiap pengambilan.',
    box: { red: 5, blue: 3, golden: 2 },
    doors: ['Mentari', 'Es', 'Bulan', 'Api', 'Hutan'].map((n, i) => ({ id: 'ABCDE'[i], name: `Pintu ${n}`, rewards: [] })) },
  { id: 5, name: 'The Ultimate Chance', difficulty: 'Expert', doorCount: 5, attempts: 3, stages: 2, mode: 'dist', complement: true, conditional: true, quiz: true,
    topic: 'Gabungan Konsep Peluang',
    desc: 'Tantangan multi-tahap: peluang sederhana, komplemen, majemuk, dan bersyarat. Jawab kuis untuk melanjutkan.',
    how: 'Tiap ronde 2 percobaan. Setelah setiap pintu, jawab kuis peluang komplemen dengan benar untuk lanjut.',
    doors: [d('A', 'Pintu Mentari', { bronze: 30, silver: 25, gold: 15, crystal: 20, empty: 10 }), d('B', 'Pintu Es', { bronze: 20, gold: 30, crystal: 25, legendary: 5, empty: 20 }), d('C', 'Pintu Bulan', { silver: 40, crystal: 30, legendary: 10, empty: 20 }), d('D', 'Pintu Api', { bronze: 10, silver: 10, gold: 20, crystal: 35, legendary: 15, empty: 10 }), d('E', 'Pintu Hutan', { empty: 40, gold: 20, crystal: 20, legendary: 20 })] }
];

// Validasi semua distribusi; dipanggil sebelum level dimulai.
export function validateLevel(level) {
  const errors = [];
  if (level.mode === 'dist') level.doors.forEach((door) => { const v = validateProbabilityDistribution(door.rewards); if (!v.valid) errors.push(`Level ${level.id} Pintu ${door.id}: ${v.errors.join(', ')}`); });
  if (level.mode === 'box' && !Object.values(level.box).some((n) => n > 0)) errors.push(`Level ${level.id}: kotak kosong`);
  if (level.doors.length !== level.doorCount) errors.push(`Level ${level.id}: jumlah pintu tidak sesuai`);
  return { valid: errors.length === 0, errors };
}
export const boxTotal = (box) => Object.values(box).reduce((s, n) => s + n, 0);
