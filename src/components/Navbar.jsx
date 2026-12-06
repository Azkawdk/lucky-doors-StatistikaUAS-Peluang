import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Coins, Sparkles, Menu, X, DoorOpen } from 'lucide-react';
import { useGameProgress } from '../hooks/useGameProgress';
import { play } from '../utils/sounds';
const links = [['/dashboard', 'Dashboard'], ['/levels', 'Level'], ['/guide', 'Panduan Peluang'], ['/settings', 'Pengaturan']];
export default function Navbar() {
  const [open, setOpen] = useState(false); const { progress } = useGameProgress();
  const cls = ({ isActive }) => `px-3 py-2 rounded-full text-sm font-bold transition ${isActive ? 'bg-gold/20 text-gold' : 'text-cream/80 hover:text-gold'}`;
  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-midnight/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-black gold-text" onClick={() => play('click')}><DoorOpen className="text-gold" size={22} />LUCKY DOORS</Link>
        <nav className="hidden items-center gap-1 md:flex">{links.map(([to, t]) => <NavLink key={to} to={to} className={cls} onClick={() => play('click')}>{t}</NavLink>)}</nav>
        <div className="flex items-center gap-3 text-sm font-extrabold">
          <span className="flex items-center gap-1 text-gold"><Coins size={16} />{progress.coins}</span>
          <span className="hidden items-center gap-1 text-crystal sm:flex"><Sparkles size={16} />{progress.xp} XP</span>
          <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav className="flex flex-col gap-1 border-t border-gold/20 p-3 md:hidden">{links.map(([to, t]) => <NavLink key={to} to={to} className={cls} onClick={() => setOpen(false)}>{t}</NavLink>)}</nav>}
    </header>
  );
}
