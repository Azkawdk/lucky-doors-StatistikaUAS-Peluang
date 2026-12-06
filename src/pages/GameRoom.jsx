import { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Lock, Info, AlertTriangle } from 'lucide-react';
import { LEVELS, validateLevel, boxTotal } from '../data/levels';
import { REWARDS } from '../data/rewards';
import { randomReward, drawFromBox } from '../utils/randomReward';
import { explainDist, explainBox, explainCompound, makeQuiz } from '../utils/explain';
import { useGameProgress, gameActions } from '../hooks/useGameProgress';
import { useSettings } from '../hooks/useSettings';
import { play } from '../utils/sounds';
import GameHeader from '../components/GameHeader';
import DoorCard from '../components/DoorCard';
import RewardModal from '../components/RewardModal';

const init = (level) => ({ attempt: 1, stage: 1, picks: [], opened: null, result: null, box: level?.box ? { ...level.box } : null, prev: null, finished: false, completion: null, quizOk: false });

export default function GameRoom() {
  const { id } = useParams(); const level = LEVELS.find((l) => l.id === Number(id));
  const { progress } = useGameProgress(); const { settings } = useSettings();
  const [s, setS] = useState(() => init(level)); const timer = useRef();
  useEffect(() => { setS(init(level)); return () => clearTimeout(timer.current); }, [id]); // eslint-disable-line
  const check = useMemo(() => (level ? validateLevel(level) : { valid: false, errors: ['Level tidak ditemukan'] }), [level]);

  if (!level) return <div className="p-10 text-center">Level tidak ditemukan. <Link className="underline" to="/levels">Kembali</Link></div>;
  if (level.id > progress.unlocked) return <div className="panel mx-auto mt-10 max-w-md p-8 text-center"><Lock className="mx-auto text-gold" size={40} /><p className="mt-3">Level ini masih terkunci. Selesaikan Level {level.id - 1} lebih dulu.</p><Link to="/levels" className="btn-gold mt-5">Pilih level</Link></div>;
  if (!check.valid) return <div className="panel mx-auto mt-10 max-w-lg p-6"><AlertTriangle className="text-rose-400" /><p className="mt-2 font-bold">Konfigurasi level tidak valid:</p>{check.errors.map((e) => <p key={e} className="text-sm">{e}</p>)}</div>;

  const isBox = level.mode === 'box', boxN = isBox ? boxTotal(s.box) : 0;
  const itemsFor = (door) => isBox ? Object.entries(s.box).filter(([, n]) => n > 0).map(([k, n]) => ({ id: k, probability: (n / boxN) * 100 })) : door.rewards;

  const pick = (door) => {
    if (s.opened || s.finished) return;
    play('door');
    const before = s.box; let reward, box = s.box;
    if (isBox) { const d = drawFromBox(before); reward = { id: d.key, probability: (before[d.key] / boxN) * 100 }; box = d.box; }
    else reward = randomReward(door.rewards);
    setS((x) => ({ ...x, opened: door.id, box }));
    timer.current = setTimeout(() => {
      const def = REWARDS[reward.id], picks = [...s.picks, { door, reward }];
      const exp = isBox ? explainBox(before, reward.id, s.prev) : explainDist(level, door, reward);
      const compound = level.stages === 2 && s.stage === 2 ? explainCompound(level, picks) : null;
      gameActions.recordOpen({ levelId: level.id, doorId: door.id, rewardId: reward.id, coins: def.coins });
      setS((x) => ({ ...x, picks, prev: isBox ? { key: reward.id, before0: before } : null, result: { door, reward, exp, compound, quiz: level.quiz ? makeQuiz(reward) : null } }));
    }, settings.anim ? 950 : 0);
  };
  const next = () => {
    const lastStage = s.stage >= level.stages, lastAttempt = s.attempt >= level.attempts;
    if (!lastStage) setS({ ...s, stage: s.stage + 1, opened: null, result: null, quizOk: false });
    else if (!lastAttempt) setS({ ...s, attempt: s.attempt + 1, stage: 1, picks: [], opened: null, result: null, quizOk: false });
    else { const completion = gameActions.completeLevel(level.id); play('win'); setS({ ...s, finished: true, result: null, opened: null, completion }); }
  };
  const replay = () => { clearTimeout(timer.current); setS(init(level)); };
  const remaining = level.attempts - s.attempt + 1;

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6">
      <GameHeader level={level} coins={progress.coins} xp={progress.xp} remaining={s.finished ? 0 : remaining} total={level.attempts} stage={s.stage} />
      <div className="relative overflow-hidden rounded-3xl border border-gold/30 px-3 py-8 sm:px-6" style={{ background: 'radial-gradient(ellipse at 50% 0%,rgba(104,65,181,.55),transparent 60%),linear-gradient(180deg,#1d1840,#0f0b22)', boxShadow: 'inset 0 0 90px rgba(0,0,0,.6)' }}>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-gold/10 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16" style={{ background: 'repeating-linear-gradient(90deg,#1b1438 0 70px,#150f2e 70px 72px)', opacity: 0.8 }} />
        <h2 className="relative mb-6 text-center font-display text-xl font-bold text-cream sm:text-2xl">{s.finished ? 'Ruangan selesai!' : s.opened ? 'Pintu terbuka…' : level.stages > 1 ? `Percobaan ${s.stage} dari ${level.stages}: pilih satu pintu` : 'Pilih satu pintu'}</h2>
        <div className="relative flex flex-wrap items-start justify-center gap-x-6 gap-y-8">
          {level.doors.map((door, i) => <DoorCard key={door.id} door={door} index={i} items={itemsFor(door)} opened={s.opened === door.id} rewardId={s.opened === door.id ? s.result?.reward.id : null} locked={!!s.opened || s.finished} onPick={pick} />)}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="panel p-5"><h3 className="flex items-center gap-2 font-display text-lg font-bold"><Info size={18} className="text-crystal" />Petunjuk · {level.topic}</h3><p className="mt-2 font-body text-cream/85">{level.how}</p>
          {level.stages > 1 && <p className="mt-2 text-sm text-violet">Dua percobaan per ronde dihitung sebagai kejadian majemuk.</p>}</div>
        {isBox && <div className="panel p-5"><h3 className="font-display text-lg font-bold">Isi peti saat ini (n(S) = {boxN})</h3><div className="mt-3 flex flex-wrap gap-2">{Object.entries(s.box).map(([k, n]) => { const d = REWARDS[k]; return <span key={k} className="flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 font-bold" style={{ color: d.color }}><d.Icon size={16} />{d.name}: {n}</span>; })}</div></div>}
      </div>
      <RewardModal result={s.result} finished={s.finished} completion={s.completion} level={level} quizOk={s.quizOk} onQuiz={(v) => setS((x) => ({ ...x, quizOk: v }))} onNext={next} onReplay={replay} />
    </div>);
}
