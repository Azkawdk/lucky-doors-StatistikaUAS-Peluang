import { useState } from 'react';
import { Volume2, Music, Wand2, Trash2 } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { useGameProgress } from '../hooks/useGameProgress';
import { play } from '../utils/sounds';
export default function Settings() {
  const { settings, update } = useSettings(); const { reset } = useGameProgress(); const [ask, setAsk] = useState(false); const [done, setDone] = useState(false);
  const Row = ({ I, k, t, d }) => <div className="panel flex items-center justify-between gap-4 p-4"><div className="flex items-center gap-3"><I className="text-gold" /><div><p className="font-bold">{t}</p><p className="text-xs text-cream/70">{d}</p></div></div>
    <button role="switch" aria-checked={settings[k]} aria-label={t} onClick={() => { update({ [k]: !settings[k] }); if (k !== 'sfx') play('click'); }} className={`relative h-7 w-12 rounded-full transition ${settings[k] ? 'bg-gold' : 'bg-black/50'}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-midnight transition-all ${settings[k] ? 'left-6 bg-white' : 'left-1 bg-cream/60'}`} /></button></div>;
  return (<div className="mx-auto max-w-2xl space-y-4 px-4 py-10"><h1 className="font-display text-4xl font-black gold-text">Pengaturan</h1>
    <Row I={Volume2} k="sfx" t="Efek suara" d="Suara pintu, koin, gem, dan tombol." /><Row I={Music} k="music" t="Musik latar" d="Melodi fantasi (butuh interaksi pertama di halaman)." /><Row I={Wand2} k="anim" t="Animasi" d="Partikel, transisi, dan efek pintu." />
    <div className="panel p-4"><p className="font-bold">Reset progres</p><p className="text-xs text-cream/70">Menghapus koin, XP, level, dan riwayat.</p><button className="btn-ghost mt-3 !border-rose-400 text-rose-300" onClick={() => setAsk(true)}><Trash2 size={16} />Reset progres</button>{done && <p className="mt-2 text-sm text-emerald-300">Progres telah direset.</p>}</div>
    {ask && <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4" role="alertdialog"><div className="panel max-w-sm p-6 text-center"><h2 className="font-display text-xl font-bold">Hapus semua progres?</h2><p className="mt-2 text-sm">Tindakan ini tidak bisa dibatalkan.</p><div className="mt-5 flex justify-center gap-3"><button className="btn-ghost" onClick={() => setAsk(false)}>Batal</button><button className="btn-gold" onClick={() => { reset(); setAsk(false); setDone(true); }}>Ya, reset</button></div></div></div>}
  </div>);
}
