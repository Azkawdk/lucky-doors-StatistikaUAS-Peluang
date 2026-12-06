import { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { DoorOpen } from 'lucide-react';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import Home from './pages/Home'; import HowToPlay from './pages/HowToPlay'; import Dashboard from './pages/Dashboard'; import LevelSelect from './pages/LevelSelect';
import GameRoom from './pages/GameRoom'; import Guide from './pages/Guide'; import Settings from './pages/Settings';
import { useSettings } from './hooks/useSettings';
import { setMusic } from './utils/sounds';

const Page = ({ children }) => <motion.main initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>{children}</motion.main>;

export default function App() {
  const loc = useLocation(); const { settings } = useSettings();
  const [booting, setBooting] = useState(true);
  useEffect(() => { const t = setTimeout(() => setBooting(false), 1100); return () => clearTimeout(t); }, []);
  useEffect(() => { document.documentElement.classList.toggle('no-anim', !settings.anim); }, [settings.anim]);
  useEffect(() => { setMusic(settings.music); }, [settings.music]);
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  return (
    <MotionConfig reducedMotion={settings.anim ? 'user' : 'always'}>
      <ParticleBackground />
      <AnimatePresence>{booting && <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-midnight"><div className="text-center"><DoorOpen size={56} className="mx-auto text-gold" style={{ animation: 'flicker 1s infinite' }} /><p className="mt-3 font-display text-xl gold-text">Membuka gerbang…</p></div></motion.div>}</AnimatePresence>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={loc} key={loc.pathname}>
          <Route path="/" element={<Page><Home /></Page>} /><Route path="/how-to-play" element={<Page><HowToPlay /></Page>} />
          <Route path="/dashboard" element={<Page><Dashboard /></Page>} /><Route path="/levels" element={<Page><LevelSelect /></Page>} />
          <Route path="/game/:id" element={<Page><GameRoom /></Page>} /><Route path="/guide" element={<Page><Guide /></Page>} />
          <Route path="/settings" element={<Page><Settings /></Page>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>);
}
