import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Coins, RotateCcw, ArrowRight, Unlock, Trophy, Check, X } from 'lucide-react';
import { REWARDS } from '../data/rewards';
import { play } from '../utils/sounds';

const Burst = ({ color }) => Array.from({ length: 14 }, (_, i) => (
  <motion.span key={i} className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }}
    initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos((i / 14) * 6.28) * 110, y: Math.sin((i / 14) * 6.28) * 110, opacity: 0, scale: 0.4 }} transition={{ duration: 1.1, delay: 0.2 }} />
));

export default function RewardModal({ result, finished, completion, level, onNext, onReplay, quizOk, onQuiz }) {
  const [picked, setPicked] = useState(null);
  useEffect(() => { setPicked(null); }, [result]);
  const def = result && REWARDS[result.reward.id];
  useEffect(() => { if (def) play(def.coins === 0 ? 'empty' : def.gem || def.id === 'golden' ? 'gem' : 'coin'); }, [result]); // eslint-disable-line
  if (!result && !finished) return null;
  const blocked = level.quiz && !quizOk;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <motion.div initial={{ scale: 0.7, opacity: 0, y: 40 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: 'spring', damping: 16 }} className="panel relative my-auto w-full max-w-lg p-6 text-center">
        {finished ? (
          <>
            <motion.div initial={{ rotate: -20, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring' }} className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gold/20"><Trophy size={52} className="text-gold" /></motion.div>
            <h2 className="mt-3 font-display text-3xl font-black gold-text">Level Selesai!</h2>
            <p className="mt-2 text-cream/85">{level.name} tuntas.{completion?.first && ` Bonus +${completion.bonus} XP.`}</p>
            {completion?.unlockedNext && <motion.p initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 }} className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full bg-emerald-400/15 px-4 py-2 font-bold text-emerald-300"><Unlock size={18} />Level {level.id + 1} terbuka!</motion.p>}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button className="btn-ghost" onClick={onReplay}><RotateCcw size={16} />Main lagi</button>
              <Link className="btn-gold" to={level.id < 5 ? `/game/${level.id + 1}` : '/dashboard'}>{level.id < 5 ? 'Level berikutnya' : 'Ke Dashboard'}<ArrowRight size={16} /></Link>
            </div>
          </>
        ) : (
          <>
            <div className="relative mx-auto grid h-36 w-36 place-items-center">
              <div className="absolute inset-0 rounded-full blur-2xl" style={{ background: def.color, opacity: 0.45 }} />
              <div className="absolute inset-2 rounded-full" style={{ background: `conic-gradient(from 0deg,transparent,${def.color}55,transparent,${def.color}55,transparent)`, animation: 'spin 6s linear infinite' }} />
              {def.coins > 0 && <Burst color={def.color} />}
              <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.15 }}><def.Icon size={70} color={def.color} style={{ filter: `drop-shadow(0 0 16px ${def.color})` }} /></motion.div>
            </div>
            <p className="mt-2 text-sm text-violet">{def.coins > 0 ? 'Berhasil!' : 'Peti kosong'} · Pintu {result.door.id}</p>
            <h2 className="font-display text-2xl font-black text-cream sm:text-3xl">{def.coins > 0 ? `Kamu mendapat ${def.name}!` : 'Ups, Empty Chest!'}</h2>
            <motion.p initial={{ y: 10, opacity: 0 }} animate={{ y: -4, opacity: 1 }} transition={{ delay: 0.5 }} className="mt-1 flex items-center justify-center gap-1 text-xl font-extrabold text-gold"><Coins size={20} />+{def.coins} koin · +10 XP</motion.p>
            <p className="mt-3 rounded-xl bg-gold/10 px-3 py-2 text-sm font-bold text-gold">{result.exp.headline}</p>
            <div className="mono-box mt-3 max-h-56 overflow-y-auto p-3 text-left text-[13px] leading-6 text-crystal">{result.exp.lines.map((l, i) => <div key={i} className={l ? '' : 'h-2'}>{l}</div>)}</div>
            {result.compound && <div className="mono-box mt-3 p-3 text-left text-[13px] leading-6 text-violet"><b className="text-gold">Peluang majemuk</b>{result.compound.lines.map((l, i) => <div key={i} className={l ? '' : 'h-2'}>{l}</div>)}</div>}
            {level.quiz && (
              <div className="mt-3 rounded-xl border border-violet/40 bg-black/30 p-3 text-left">
                <p className="text-sm font-bold">{result.quiz.question}</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {result.quiz.options.map((o) => { const sel = picked === o.value; return (
                    <button key={o.value} disabled={quizOk} onClick={() => { setPicked(o.value); if (o.correct) onQuiz(true); play('click'); }}
                      className={`flex items-center justify-center gap-1 rounded-lg border px-3 py-2 font-bold transition ${sel ? (o.correct ? 'border-emerald-400 bg-emerald-400/20' : 'border-rose-400 bg-rose-400/20') : 'border-violet/40 hover:bg-violet/20'}`}>
                      {sel && (o.correct ? <Check size={16} /> : <X size={16} />)}{String(o.value).replace('.', ',')}%</button>); })}
                </div>
                {picked !== null && !quizOk && <p className="mt-2 text-xs text-rose-300">Belum tepat. Ingat P(A′) = 1 − P(A). Coba lagi!</p>}
                {quizOk && <p className="mt-2 text-xs text-emerald-300">Benar! Kamu bisa melanjutkan.</p>}
              </div>)}
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button className="btn-ghost" onClick={onReplay}><RotateCcw size={16} />Main lagi</button>
              <button className="btn-gold" disabled={blocked} onClick={() => { play('click'); onNext(); }}>Lanjut<ArrowRight size={16} /></button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
