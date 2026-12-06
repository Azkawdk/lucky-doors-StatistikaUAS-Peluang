import { LEVELS } from '../data/levels';
import LevelCard from '../components/LevelCard';
import { useGameProgress } from '../hooks/useGameProgress';
export default function LevelSelect() {
  const { progress: p } = useGameProgress();
  return (<div className="mx-auto max-w-6xl px-4 py-10"><h1 className="text-center font-display text-4xl font-black gold-text">Pilih Ruangan</h1><p className="mx-auto mt-2 max-w-xl text-center font-body text-cream/80">Selesaikan satu ruangan untuk membuka ruangan berikutnya.</p>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{LEVELS.map((l, i) => <LevelCard key={l.id} level={l} index={i} locked={l.id > p.unlocked} done={p.completed.includes(l.id)} />)}</div></div>);
}
