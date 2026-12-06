import { REWARDS } from '../data/rewards';
const f = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
export default function ProbabilityBar({ items }) {
  return (
    <ul className="w-full space-y-1.5 text-left">
      {items.map((r) => { const d = REWARDS[r.id]; return (
        <li key={r.id} className="text-xs">
          <div className="flex items-center justify-between gap-2"><span className="flex items-center gap-1 truncate"><d.Icon size={12} style={{ color: d.color }} />{d.name}</span><b className="text-gold">{f(r.probability)}%</b></div>
          <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-black/40"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${r.probability}%`, background: d.color }} /></div>
        </li>); })}
    </ul>
  );
}
