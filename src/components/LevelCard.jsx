import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Play, DoorClosed, CheckCircle2 } from 'lucide-react';
import { play } from '../utils/sounds';
const tone = { Beginner: '#6EE7B7', Intermediate: '#72C9FF', Advanced: '#A78BFA', Expert: '#FF7A59' };
export default function LevelCard({ level, locked, done, index }) {
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} whileHover={locked ? {} : { y: -6 }}
      className={`panel relative flex flex-col gap-3 overflow-hidden p-5 ${locked ? 'opacity-60 grayscale-[.6]' : ''}`}>
      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full blur-2xl" style={{ background: tone[level.difficulty], opacity: 0.25 }} />
      <div className="flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-gold font-display text-2xl font-black text-gold" style={{ boxShadow: '0 0 20px rgba(245,196,81,.35)' }}>{level.id}</span>
        {locked ? <span className="flex items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-xs font-bold"><Lock size={14} />Terkunci</span>
          : done ? <span className="flex items-center gap-1 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300"><CheckCircle2 size={14} />Selesai</span>
          : <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold">Terbuka</span>}
      </div>
      <div><h3 className="font-display text-xl font-black text-cream">{level.name}</h3><p className="text-sm font-bold" style={{ color: tone[level.difficulty] }}>{level.difficulty}</p></div>
      <p className="font-body text-sm text-cream/80">{level.desc}</p>
      <div className="mt-auto space-y-1 text-xs text-violet"><p className="flex items-center gap-1"><DoorClosed size={14} />{level.doorCount} pintu</p><p>Topik: <b className="text-cream">{level.topic}</b></p></div>
      {locked ? <button className="btn-ghost" disabled><Lock size={16} />Selesaikan level {level.id - 1}</button>
        : <Link to={`/game/${level.id}`} className="btn-gold" onClick={() => play('click')}><Play size={16} />{done ? 'Main lagi' : 'Mainkan'}</Link>}
    </motion.article>
  );
}
