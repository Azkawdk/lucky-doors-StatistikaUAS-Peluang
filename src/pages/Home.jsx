import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, BookOpen, Calculator, Dices, Sparkles, GraduationCap, Users } from 'lucide-react';
import { play } from '../utils/sounds';

const Castle = () => (
  <svg viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice" className="absolute bottom-0 left-0 h-[55%] w-full" aria-hidden>
    <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b1d58" /><stop offset="1" stopColor="#0d0a1c" /></linearGradient></defs>
    <path fill="#1c1440" d="M0 360V250l90-40 80 50 90-70 100 60 90-30 110 70 120-90 110 80 100-60 120 70 90-40 100 60V360z" />
    <g fill="url(#cg)">
      <rect x="500" y="170" width="200" height="190" /><rect x="470" y="130" width="60" height="230" /><rect x="670" y="130" width="60" height="230" />
      <polygon points="460,130 500,50 540,130" /><polygon points="660,130 700,50 740,130" /><rect x="570" y="110" width="60" height="100" /><polygon points="560,110 600,20 640,110" />
      <rect x="300" y="230" width="130" height="130" /><rect x="285" y="200" width="40" height="160" /><polygon points="280,200 305,140 330,200" />
      <rect x="770" y="230" width="130" height="130" /><rect x="875" y="200" width="40" height="160" /><polygon points="870,200 895,140 920,200" />
    </g>
    <g fill="#F5C451"><rect x="592" y="60" width="16" height="26" rx="8" /><rect x="492" y="160" width="14" height="22" rx="7" /><rect x="692" y="160" width="14" height="22" rx="7" /><rect x="296" y="235" width="10" height="16" rx="5" /><rect x="886" y="235" width="10" height="16" rx="5" /></g>
    <path d="M570 360v-70a30 30 0 0 1 60 0v70z" fill="#F5C451" opacity=".9" />
  </svg>);

export default function Home() {
  const feats = [[Dices, 'Acak berbobot sungguhan', 'Setiap pintu memakai distribusi peluang yang kamu lihat sebelum memilih. Tidak ada kecurangan tersembunyi.'], [Calculator, 'Perhitungan langsung', 'Setiap hasil dijelaskan dengan rumus yang dihitung dari data pintu yang kamu buka.'], [GraduationCap, '5 level bertahap', 'Dari ruang sampel sampai peluang bersyarat, ditutup tantangan gabungan.']];
  const team = [
    ['Ardiansyah Kurnia Wardhana', '3125500033'],
    ['Muhammad Rillo Aditya Azka Saputra', '3125500051'],
    ['Navaska Tirta Mochti', '3125500056']
  ];
  return (
    <div>
      <section className="relative isolate flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-4 pb-48 pt-16 text-center">
        <div className="absolute right-[12%] top-[10%] h-24 w-24 rounded-full bg-cream/90 shadow-[0_0_80px_30px_rgba(255,243,214,.35)]" style={{ animation: 'flicker 5s infinite' }} />
        <Castle />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative z-10 max-w-3xl">
          <div className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-midnight/60 px-4 py-1 text-sm text-gold"><Sparkles size={14} />Game edukasi peluang</div>
          <h1 className="font-display text-5xl font-black leading-none gold-text sm:text-7xl md:text-8xl">LUCKY DOORS</h1>
          <p className="mt-3 font-display text-lg tracking-[.3em] text-violet sm:text-2xl">THE GAME OF CHANCE</p>
          <p className="mx-auto mt-6 max-w-xl font-body text-lg italic text-cream/90">“Choose Your Door. Test Your Luck. Discover Probability.”</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/dashboard" className="btn-gold text-lg" onClick={() => play('click')}><Play size={20} />Play Now</Link>
            <Link to="/how-to-play" className="btn-ghost" onClick={() => play('click')}><BookOpen size={18} />How to Play</Link>
            <Link to="/guide" className="btn-ghost" onClick={() => play('click')}><Calculator size={18} />Probability Guide</Link>
          </div>
        </motion.div>
      </section>
      <section className="relative mx-auto max-w-5xl px-4 pb-16">
        <h2 className="text-center font-display text-3xl font-black gold-text">Tentang Game</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center font-body text-cream/85">Jelajahi ruangan sihir, pilih pintu, dan lihat bagaimana peluang bekerja. Semua koin dan XP bersifat fiktif, hanya untuk belajar.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{feats.map(([I, t, d]) => <div key={t} className="panel p-5"><I className="text-gold" size={28} /><h3 className="mt-3 font-display text-lg font-bold">{t}</h3><p className="mt-1 text-sm text-cream/80">{d}</p></div>)}</div>
      </section>
      <section className="relative mx-auto max-w-5xl px-4 pb-16">
        <div className="panel p-6 sm:p-8">
          <div className="flex items-center justify-center gap-2 text-center">
            <Users className="text-gold" size={24} />
            <h2 className="font-display text-2xl font-black gold-text">Kelompok 8</h2>
          </div>
          <ol className="mt-5 grid gap-3 md:grid-cols-3">
            {team.map(([name, nrp], i) => (
              <li key={nrp} className="flex items-start gap-3 rounded-xl border border-gold/20 bg-black/25 p-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/20 font-display text-sm font-black text-gold">{i + 1}</span>
                <div>
                  <p className="font-bold text-cream">{name}</p>
                  <p className="mt-0.5 text-xs font-semibold text-violet">NRP {nrp}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
