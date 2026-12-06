import { Link } from 'react-router-dom';
import { ArrowLeft, Coins, Sparkles, Hourglass } from 'lucide-react';
export default function GameHeader({ level, coins, xp, remaining, total, stage }) {
  const Chip = ({ I, v, c }) => <span className={`flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 text-sm font-extrabold ${c}`}><I size={16} />{v}</span>;
  return (
    <div className="panel flex flex-wrap items-center justify-between gap-3 p-4">
      <div className="flex items-center gap-3">
        <Link to="/levels" className="btn-ghost !px-3 !py-2" aria-label="Kembali"><ArrowLeft size={18} />Kembali</Link>
        <div><p className="text-xs text-violet">Level {level.id} · {level.difficulty}</p><h1 className="font-display text-xl font-black gold-text sm:text-2xl">{level.name}</h1></div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Chip I={Coins} v={coins} c="text-gold" /><Chip I={Sparkles} v={`${xp} XP`} c="text-crystal" />
        <Chip I={Hourglass} v={`Sisa ${remaining}/${total}${level.stages > 1 ? ` · tahap ${stage}/${level.stages}` : ''}`} c="text-violet" />
      </div>
    </div>
  );
}
