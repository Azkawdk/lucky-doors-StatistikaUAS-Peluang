import { useMemo } from 'react';
import { useSettings } from '../hooks/useSettings';
export default function ParticleBackground() {
  const { settings } = useSettings();
  const ps = useMemo(() => Array.from({ length: 38 }, (_, i) => ({ i, l: Math.random() * 100, s: 2 + Math.random() * 4, d: 10 + Math.random() * 18, de: -Math.random() * 25, dx: (Math.random() - 0.5) * 120, c: ['#F5C451', '#A78BFA', '#72C9FF'][i % 3] })), []);
  return (
    <>
      <div className="world" />
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-[1] overflow-hidden">
        {settings.anim && ps.map((p) => (
          <span key={p.i} className="absolute bottom-0 rounded-full" style={{ left: `${p.l}%`, width: p.s, height: p.s, background: p.c, boxShadow: `0 0 ${p.s * 3}px ${p.c}`, '--dx': `${p.dx}px`, animation: `floaty ${p.d}s linear ${p.de}s infinite` }} />
        ))}
      </div>
    </>
  );
}
