import { Link } from 'react-router-dom';
const steps = ['Buka Level Select dan mulai dari Level 1. Level berikutnya terbuka setelah level sebelumnya selesai.', 'Di Game Room, baca peluang tiap hadiah di bawah setiap pintu (jumlahnya selalu 100%).', 'Pilih satu pintu. Sistem mengundi hadiah secara acak sesuai peluang tersebut.', 'Baca perhitungan peluang pada jendela hasil, lalu lanjutkan sampai semua percobaan habis.', 'Selesaikan level untuk bonus XP dan membuka level baru.'];
export default function HowToPlay() {
  return (<div className="mx-auto max-w-3xl px-4 py-10"><h1 className="font-display text-4xl font-black gold-text">Cara Bermain</h1>
    <ol className="mt-6 space-y-3">{steps.map((s, i) => <li key={i} className="panel flex gap-4 p-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold font-black text-midnight">{i + 1}</span><span className="font-body">{s}</span></li>)}</ol>
    <div className="mt-6 flex gap-3"><Link to="/levels" className="btn-gold">Pilih level</Link><Link to="/guide" className="btn-ghost">Panduan peluang</Link></div></div>);
}
