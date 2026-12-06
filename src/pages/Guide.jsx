import { motion } from 'framer-motion';
const T = [
  { t: 'Ruang Sampel', en: 'Sample Space', def: 'Ruang sampel (S) adalah himpunan semua hasil yang mungkin dari suatu percobaan. n(S) adalah banyak anggotanya.', f: 'S = {hasil₁, hasil₂, …, hasilₙ}', v: 'S: ruang sampel · n(S): banyak hasil yang mungkin', ex: 'Melempar sebuah dadu: S = {1,2,3,4,5,6}, n(S) = 6.', app: 'Pintu A Level 1: S = {Bronze Coin, Crystal Gem, Empty Chest}.' },
  { t: 'Peluang Sederhana', en: 'Simple Probability', def: 'Peluang kejadian A adalah perbandingan banyak hasil yang diinginkan terhadap seluruh hasil yang mungkin.', f: 'P(A) = n(A) / n(S),  0 ≤ P(A) ≤ 1', v: 'n(A): hasil yang diinginkan · n(S): seluruh hasil', ex: 'Muncul angka genap pada dadu: P = 3/6 = 50%.', app: 'Pintu A Level 1: P(Crystal Gem) = 25/100 = 25%.' },
  { t: 'Peluang Komplemen', en: 'Complement Probability', def: 'Komplemen A (A′) adalah kejadian A tidak terjadi. Jumlah peluang A dan A′ selalu 1.', f: "P(A′) = 1 − P(A)", v: "A′: kejadian A tidak terjadi", ex: 'Peluang hujan 30% → peluang tidak hujan 70%.', app: 'Level 2: P(Crystal Gem) = 30% → P(bukan Crystal Gem) = 70%.' },
  { t: 'Peluang Kejadian Majemuk', en: 'Compound Events', def: 'Kejadian majemuk menggabungkan dua kejadian. Jika saling bebas, kejadian yang satu tidak memengaruhi peluang yang lain.', f: 'Saling bebas: P(A ∩ B) = P(A) × P(B)\nTidak bebas: P(A ∩ B) = P(A) × P(B | A)\nGabungan: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', v: 'A ∩ B: A dan B terjadi · A ∪ B: A atau B terjadi', ex: 'Dua lemparan koin, keduanya angka: ½ × ½ = ¼.', app: 'Level 3: gem di percobaan 1 (40%) dan 2 (40%) → 0,4 × 0,4 = 16%.' },
  { t: 'Peluang Bersyarat', en: 'Conditional Probability', def: 'Peluang B setelah A diketahui telah terjadi. Pada pengambilan tanpa pengembalian, ruang sampel menyusut.', f: 'P(B | A) = P(A ∩ B) / P(A),  P(A) > 0', v: 'P(B | A): peluang B dengan syarat A · P(A ∩ B): peluang keduanya', ex: 'Peti 5 merah, 3 biru, 2 emas. Setelah satu biru terambil: P(emas | biru) = 2/9.', app: 'Level 4: tiap gem yang diambil tidak dikembalikan, jadi n(S) turun 10 → 9 → 8 …' }
];
export default function Guide() {
  return (<div className="mx-auto max-w-4xl px-4 py-10"><h1 className="font-display text-4xl font-black gold-text">Probability Guide</h1><p className="mt-2 font-body text-cream/80">Panduan Peluang untuk memahami perhitungan yang kamu lihat di Lucky Doors.</p>
    <div className="mt-8 space-y-5">{T.map((x, i) => (
      <motion.section key={x.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="panel p-6">
        <h2 className="font-display text-2xl font-black text-gold">{i + 1}. {x.t} <span className="text-base font-semibold text-violet">({x.en})</span></h2>
        <p className="mt-2 font-body">{x.def}</p>
        <pre className="mono-box mt-3 overflow-x-auto whitespace-pre-wrap p-3 text-crystal">{x.f}</pre>
        <p className="mt-2 text-sm text-cream/80"><b>Variabel:</b> {x.v}</p>
        <p className="mt-2 text-sm"><b className="text-violet">Contoh:</b> {x.ex}</p>
        <p className="mt-1 text-sm"><b className="text-gold">Di Lucky Doors:</b> {x.app}</p>
      </motion.section>))}</div></div>);
}
