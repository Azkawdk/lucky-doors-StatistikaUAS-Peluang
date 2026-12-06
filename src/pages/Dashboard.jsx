import { Link } from 'react-router-dom';
import { Coins, Sparkles, Crown, Play, Map, BookOpen, Trophy, Shield } from 'lucide-react';
import { useGameProgress, playerLevel } from '../hooks/useGameProgress';
import { LEVELS } from '../data/levels';
export default function Dashboard() {
  const { progress: p } = useGameProgress(); const pct = Math.round((p.completed.length / 5) * 100);
  const next = Math.min(p.unlocked, 5); const stat = (I, l, v, c) => <div className="panel flex items-center gap-3 p-4"><I className={c} size={28} /><div><p className="text-xs text-violet">{l}</p><p className="font-display text-2xl font-black">{v}</p></div></div>;
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="panel flex flex-wrap items-center gap-5 p-6">
        <div className="grid h-20 w-20 place-items-center rounded-full border-2 border-gold bg-royal/50" style={{ boxShadow: '0 0 30px rgba(245,196,81,.4)' }}><Shield size={38} className="text-gold" /></div>
        <div className="flex-1"><p className="text-sm text-violet">Profil pemain</p><h1 className="font-display text-3xl font-black gold-text">Petualang Peluang</h1><p className="text-sm text-cream/80">Rank {playerLevel(p.xp)} · {p.doorsOpened} pintu dibuka</p></div>
        <div className="flex gap-3"><Link to={`/game/${next}`} className="btn-gold"><Play size={18} />{p.doorsOpened ? 'Lanjutkan' : 'Mulai'} Level {next}</Link><Link to="/levels" className="btn-ghost"><Map size={18} />Play</Link></div>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stat(Coins, 'Total koin', p.coins, 'text-gold')}{stat(Sparkles, 'Total XP', p.xp, 'text-crystal')}{stat(Crown, 'Level saat ini', next, 'text-violet')}{stat(Trophy, 'Level selesai', `${p.completed.length}/5`, 'text-emerald-300')}</div>
      <div className="panel p-5"><div className="mb-2 flex justify-between text-sm font-bold"><span>Progres permainan</span><span className="text-gold">{pct}%</span></div>
        <div className="h-3 overflow-hidden rounded-full bg-black/40"><div className="h-full rounded-full bg-gradient-to-r from-royal via-violet to-gold transition-all duration-700" style={{ width: `${pct}%` }} /></div>
        <div className="mt-3 flex flex-wrap gap-2">{LEVELS.map((l) => <span key={l.id} className={`rounded-full px-3 py-1 text-xs font-bold ${p.completed.includes(l.id) ? 'bg-emerald-400/20 text-emerald-300' : 'bg-black/30 text-cream/60'}`}>L{l.id} {p.completed.includes(l.id) ? '✓' : ''}</span>)}</div></div>
      <div className="panel p-5"><h2 className="font-display text-xl font-bold">Probability Guide</h2><p className="mt-2 text-sm text-cream/80">Pelajari ruang sampel, peluang sederhana, komplemen, majemuk, dan bersyarat.</p><Link to="/guide" className="btn-ghost mt-4"><BookOpen size={16} />Buka panduan</Link></div>
    </div>);
}
