# Lucky Doors – The Game of Chance
React + Vite + Tailwind + Framer Motion. Topik: Peluang (probabilitas) saja.

## Jalankan lokal
npm install && npm run dev      # pengembangan
npm test                        # 44 tes probabilitas + simulasi mesin acak
npm run build                   # hasil di /dist

## Deploy ke Vercel
1. Upload folder ini ke GitHub, lalu di vercel.com pilih "Add New → Project" dan import repo-nya.
   (Framework otomatis terdeteksi: Vite. Build: `npm run build`, Output: `dist`.)
2. Atau via CLI: `npm i -g vercel && vercel --prod`.
`vercel.json` sudah mengatur rewrite SPA agar refresh di /levels, /game/1, dst. tidak 404.
