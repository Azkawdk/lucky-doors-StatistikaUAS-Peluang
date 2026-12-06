# Lucky Doors – The Game of Chance

Game edukasi **Statistika dan Probabilitas** (khusus topik **Peluang**) berbasis web menggunakan React + Vite + Tailwind + Framer Motion.

---

## Ringkasan Materi & Rumus Peluang pada Gameplay

Setiap level di **Lucky Doors** dirancang bertahap untuk mempraktikkan konsep peluang secara langsung dari hasil pintu yang dibuka pemain:

| Level | Nama Ruangan | Konsep Peluang | Rumus Utama |
| :---: | :--- | :--- | :--- |
| **1** | The First Chance | Ruang Sampel & Peluang Sederhana | $P(A) = \dfrac{n(A)}{n(S)}$ |
| **2** | The Hidden Fortune | Peluang Komplemen | $P(A') = 1 - P(A)$ |
| **3** | The Double Fortune | Peluang Majemuk (Saling Bebas) | $P(A \cap B) = P(A) \times P(B)$ |
| **4** | The Fate of Choice | Peluang Bersyarat (Tak Bebas / Tanpa Pengembalian) | $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{n(B)}{n(S')}$ |
| **5** | The Ultimate Chance | Gabungan Konsep + Kuis Komplemen | Gabungan seluruh rumus di atas |

---

## Penjelasan Hitungan & Rumus per Level

### 1. Ruang Sampel & Peluang Sederhana (Level 1 — *The First Chance*)
- **Ruang sampel ($S$)** adalah himpunan seluruh hasil yang mungkin muncul pada satu pintu, dan **$n(S)$** adalah total bobot/anggota ruang sampelnya (pada mode distribusi bobot, total peluang tiap pintu selalu tepat **$100\%$**).
- **Rumus Peluang Sederhana:**
  $$P(A) = \frac{n(A)}{n(S)}, \quad 0 \le P(A) \le 1$$
  $$\text{Persentase} = P(A) \times 100\%$$
- **Contoh di Gameplay (Level 1, Pintu A – Pintu Mentari):**
  - Distribusi pintu: `Bronze Coin = 60%`, `Crystal Gem = 25%`, `Empty Chest = 15%`.
  - Ruang sampel: $S = \{\text{Bronze Coin}, \text{Crystal Gem}, \text{Empty Chest}\}$.
  - Jika pemain mendapat **Crystal Gem** ($A$):
    $$P(A) = \frac{25}{100} = \frac{1}{4} = 0{,}25 = 25\%$$

---

### 2. Peluang Komplemen (Level 2 — *The Hidden Fortune*)
- **Komplemen kejadian $A$ ($A'$)** adalah kejadian **tidak** terjadinya $A$. Jumlah peluang $A$ dan $A'$ selalu bernilai $1$ (atau $100\%$).
- **Rumus Peluang Komplemen:**
  $$P(A') = 1 - P(A)$$
- **Contoh di Gameplay (Level 2, Pintu A – Pintu Mentari):**
  - Distribusi pintu: `Bronze = 40%`, `Silver = 20%`, `Crystal = 30%`, `Empty = 10%`.
  - Jika pemain mendapat **Crystal Gem**, maka $P(A) = 0{,}30 = 30\%$.
  - Peluang **tidak** mendapat Crystal Gem:
    $$P(A') = 1 - 0{,}30 = 0{,}70 = 70\%$$

---

### 3. Peluang Kejadian Majemuk Saling Bebas (Level 3 — *The Double Fortune*)
- Setiap ronde di Level 3 terdiri dari **2 percobaan berturut-turut**.
- Karena distribusi pintu **diacak ulang dengan bobot yang sama** di setiap percobaan, hasil percobaan pertama ($A$) **tidak memengaruhi** peluang percobaan kedua ($B$). Keduanya disebut **kejadian saling bebas (independen)**.
- **Rumus Peluang Kejadian Majemuk Saling Bebas:**
  $$P(A \cap B) = P(A) \times P(B)$$
- **Contoh di Gameplay (Level 3 — peluang mendapat *gem* pada kedua percobaan):**
  - Di **Pintu A (Pintu Mentari)**: peluang *gem* adalah `Crystal Gem (40%)` $\to P(A) = 0{,}4$.
  - Di **Pintu B (Pintu Es)**: peluang *gem* adalah `Crystal Gem (30%) + Legendary Gem (10%) = 40%` $\to P(B) = 0{,}4$.
  - Peluang mendapat *gem* di percobaan 1 **dan** percobaan 2:
    $$P(A \cap B) = 0{,}4 \times 0{,}4 = 0{,}16 = 16\%$$

---

### 4. Peluang Bersyarat & Kejadian Tak Bebas (Level 4 — *The Fate of Choice*)
- Di Level 4, semua pintu mengambil dari **satu peti yang sama** berisi total $n(S) = 10$ gem:
  - `5 Red Gem`, `3 Blue Gem`, `2 Golden Gem`.
- Pengambilan dilakukan **tanpa pengembalian**: gem yang sudah terambil tidak dimasukkan kembali, sehingga **ruang sampel menyusut** tiap ronde ($10 \to 9 \to 8 \to \dots$). Karena hasil sebelumnya mengubah peluang berikutnya, kejadiannya bersifat **tak bebas (dependen)**.
- **Rumus Peluang Bersyarat:**
  $$P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{n(B)}{n(S')}, \quad P(A) > 0$$
  dengan $S'$ adalah ruang sampel baru setelah kejadian $A$ terjadi.
- **Contoh di Gameplay (Level 4):**
  1. **Pengambilan ke-1** mendapat **Blue Gem** ($A$):
     $$P(A) = \frac{3}{10} = 30\%$$
     Sisa peti sekarang: `5 Red`, `2 Blue`, `2 Golden` $\to n(S') = 9$.
  2. **Pengambilan ke-2** mendapat **Golden Gem** ($B$) dengan syarat Blue Gem sudah terambil:
     - Peluang gabungannya: $P(A \cap B) = \frac{3}{10} \times \frac{2}{9} = \frac{6}{90} \approx 0{,}0667$.
     - Peluang bersyarat:
       $$P(\text{Golden} \mid \text{Blue}) = \frac{P(A \cap B)}{P(A)} = \frac{6/90}{3/10} = \frac{2}{9} \approx 22{,}2222\%$$
     - Bandingkan dengan peluang Golden Gem di awal tanpa syarat ($\frac{2}{10} = 20\%$) $\to$ nilainya berubah karena ruang sampel menyusut ($10 \to 9$).

---

### 5. Gabungan Konsep & Kuis Komplemen (Level 5 — *The Ultimate Chance*)
Level 5 menggabungkan seluruh konsep di atas dalam 3 ronde (2 percobaan per ronde):
1. Menghitung **peluang sederhana** & **komplemen** hadiah yang muncul.
2. Menghitung **peluang majemuk** dua percobaan beruntun $P(A \cap B) = P(A) \times P(B)$.
3. Menghitung **peluang bersyarat** pada kejadian saling bebas sebagai pembuktian:
   $$P(B \mid A) = \frac{P(A \cap B)}{P(A)} = P(B)$$
   Nilai $P(B \mid A)$ tetap sama dengan $P(B)$ (berbeda dengan Level 4).
4. **Kuis Komplemen:** pemain wajib menjawab $P(A') = 100\% - P(A)$ dengan benar untuk lanjut ke percobaan berikutnya.

---

## Mekanisme Pengundian Acak di Kode (`src/utils/randomReward.js`)

Untuk memastikan probabilitas di gameplay jujur dan sesuai teori (tanpa manipulasi progres pemain):

1. **Mode Distribusi Berbobot (Level 1, 2, 3, 5 — `randomReward`)**
   - Total bobot seluruh hadiah di satu pintu divalidasi harus tepat $100\%$.
   - Sistem membangkitkan bilangan acak seragam $x = U \times 100$ dengan $U \sim \text{Uniform}(0, 1)$, lalu menjumlahkan bobot secara kumulatif dan memilih hadiah pertama saat $x < \text{kumulatif}$ (*inverse transform / cumulative weight sampling*).
   - Contoh di Level 1 Pintu A (`60 / 25 / 15`):
     - $0 \le x < 60 \to$ **Bronze Coin** (lebar interval $60\%$)
     - $60 \le x < 85 \to$ **Crystal Gem** (lebar interval $25\%$)
     - $85 \le x < 100 \to$ **Empty Chest** (lebar interval $15\%$)
2. **Mode Pengambilan Tanpa Pengembalian (Level 4 — `drawFromBox`)**
   - Dari $N$ gem tersisa di peti, dipilih indeks acak diskrit seragam $\text{idx} = \lfloor U \times N \rfloor \in \{0, 1, \dots, N-1\}$.
   - Setiap butir gem tersisa memiliki peluang terpilih yang sama besar yaitu $\frac{1}{N}$, lalu jumlah gem terpilih dikurangi $1$.

---

## Jalankan lokal
```bash
npm install && npm run dev      # pengembangan
npm test                        # 44 tes probabilitas + simulasi mesin acak
npm run build                   # hasil di /dist
```

## Deploy ke Vercel
1. Upload folder ini ke GitHub, lalu di vercel.com pilih "Add New → Project" dan import repo-nya.
   (Framework otomatis terdeteksi: Vite. Build: `npm run build`, Output: `dist`.)
2. Atau via CLI: `npm i -g vercel && vercel --prod`.
`vercel.json` sudah mengatur rewrite SPA agar refresh di `/levels`, `/game/1`, dst. tidak 404.
