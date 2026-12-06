import { motion } from 'framer-motion';
import { Sun, Snowflake, Moon, Flame, Leaf, Lock } from 'lucide-react';
import ProbabilityBar from './ProbabilityBar';
import { REWARDS } from '../data/rewards';
const THEMES = [
  { c: '#F5C451', w1: '#7a4a1c', w2: '#3d2310', Icon: Sun }, { c: '#72C9FF', w1: '#2c4a73', w2: '#16233d', Icon: Snowflake },
  { c: '#A78BFA', w1: '#4a2f86', w2: '#22123f', Icon: Moon }, { c: '#FF7A59', w1: '#7a2a1c', w2: '#3a120c', Icon: Flame },
  { c: '#6EE7B7', w1: '#1f5a3f', w2: '#0e2a1e', Icon: Leaf }
];
export default function DoorCard({ door, index, opened, locked, rewardId, items, onPick }) {
  const t = THEMES[index % 5], rd = rewardId && REWARDS[rewardId];
  return (
    <div className="flex w-full max-w-[210px] flex-col items-center gap-3">
      <motion.button type="button" disabled={locked} onClick={() => onPick(door)} aria-label={`Buka ${door.name}`}
        whileHover={locked ? undefined : { y: -8, scale: 1.04 }} whileTap={locked ? undefined : { scale: 0.96 }}
        className="group relative aspect-[3/4.3] w-full disabled:cursor-not-allowed" style={{ perspective: 900, '--w1': t.w1, '--w2': t.w2 }}>
        <div className="absolute -inset-3 rounded-t-full opacity-30 blur-2xl transition-opacity group-hover:opacity-80" style={{ background: t.c, animation: 'flicker 3s infinite' }} />
        <div className="absolute inset-0 rounded-t-[999px] rounded-b-md p-[6px]" style={{ background: 'linear-gradient(160deg,#FFE29A,#8a5b12 50%,#F5C451)', opacity: locked && !opened ? 0.55 : 1 }}>
          <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-sm bg-midnight">
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: `radial-gradient(circle at 50% 62%,${t.c},#130F26 78%)` }}>
              {opened && rd && <motion.div initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.45, type: 'spring' }}><rd.Icon size={54} color={rd.color} style={{ filter: `drop-shadow(0 0 14px ${rd.color})` }} /></motion.div>}
            </div>
            <motion.div className="door-wood absolute inset-0 flex flex-col items-center justify-start pt-[22%]" style={{ transformOrigin: 'left center' }}
              animate={{ rotateY: opened ? -102 : 0 }} transition={{ duration: 0.9, ease: 'easeInOut' }}>
              <div className="grid h-14 w-14 place-items-center rounded-full border-2" style={{ borderColor: t.c, boxShadow: `0 0 18px ${t.c}88, inset 0 0 12px ${t.c}55` }}><t.Icon size={28} color={t.c} /></div>
              <span className="mt-3 font-display text-4xl font-black" style={{ color: t.c, textShadow: `0 0 14px ${t.c}` }}>{door.id}</span>
              <span className="absolute right-3 top-[58%] h-3.5 w-3.5 rounded-full" style={{ background: 'radial-gradient(circle at 30% 30%,#fff3d6,#F5C451 50%,#8a5b12)' }} />
              {locked && !opened && <Lock className="absolute bottom-6 text-cream/70" size={20} />}
            </motion.div>
          </div>
        </div>
      </motion.button>
      <div className="rounded-full border border-gold/50 bg-midnight/80 px-4 py-1 font-display text-sm font-bold text-gold">{door.name}</div>
      {items.length > 0 && <div className="panel w-full p-3"><ProbabilityBar items={items} /></div>}
    </div>
  );
}
