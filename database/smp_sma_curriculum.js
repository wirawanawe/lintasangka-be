/**
 * Kurikulum SMP (Kelas 7-9) & SMA (Kelas 10-12) — Matematika Only (40 Topik, IDs 61..100)
 * Selaras dengan Kurikulum Merdeka (Fase D, E, F & Matematika Tingkat Lanjut)
 * serta Track Internasional (Common Core US, Cambridge Lower Secondary / IGCSE / AS / A Level, IB MYP / DP).
 */
const { getConceptMaterialsForTopic } = require('./concepts');

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function formatFrac(num, den) {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (d === 1) return `${n}`;
  return `${n}/${d}`;
}

function formatRp(amount) {
  return 'Rp' + Number(amount).toLocaleString('id-ID').replace(/,/g, '.');
}

function buildOptions(correct, candidates, rng) {
  const set = new Set([String(correct)]);
  for (const c of candidates) {
    const s = String(c);
    if (s && s !== 'NaN' && s !== 'undefined' && !set.has(s)) {
      set.add(s);
    }
    if (set.size === 4) break;
  }
  let bump = 1;
  while (set.size < 4) {
    const num = Number(correct);
    if (Number.isFinite(num)) {
      set.add(String(num + bump));
    } else {
      set.add(`${correct} (opsi ${bump})`);
    }
    bump += 1;
  }
  const arr = Array.from(set);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Curricula IDs: 1=KTSP, 2=K13, 3=MERDEKA, 4=SG_MATH, 5=CAMBRIDGE, 6=IB, 7=COMMON_CORE
const RAW_SMP_SMA_TOPICS = [
  // ===================== KELAS 7 SMP (7 Topik: IDs 61..67) =====================
  {
    grade: 7,
    slug: 'smp7-bilangan-bulat-rasional',
    title: 'Bilangan bulat dan rasional',
    description:
      'Operasi hitung bilangan bulat negatif-positif, pecahan, desimal, serta urutan prioritas operasi pada himpunan bilangan rasional.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Bilangan rasional adalah bilangan yang dapat dinyatakan sebagai $\frac{a}{b}$ dengan $a, b \in \mathbb{Z}$ dan $b \neq 0$.
- Perkalian/pembagian: tanda sama $\rightarrow (+)$, tanda berbeda $\rightarrow (-)$.
- Penjumlahan/pengurangan pecahan: samakan penyebut terlebih dahulu sebelum menjumlahkan pembilang.`,
    trick: String.raw`**Trik Tanda Berdempetan & Kupu-Kupu:**
- $a - (-b) = a + b$ dan $a + (-b) = a - b$.
- Untuk dua bilangan rasional $\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}$.`,
    condition: String.raw`Aturan tanda sama menghasilkan positif hanya berlaku untuk **perkalian dan pembagian**, bukan penjumlahan dua bilangan negatif.`,
    kind: 's7_bulat_rasional',
  },
  {
    grade: 7,
    slug: 'smp7-rasio-dan-perbandingan',
    title: 'Rasio dan perbandingan',
    description:
      'Perbandingan senilai, berbalik nilai, skala, laju satuan, serta aritmetika sosial (untung, rugi, diskon bertingkat).',
    curricula: [3, 2, 4, 5, 7],
    concept: String.raw`- **Senilai:** $\frac{a_1}{a_2} = \frac{b_1}{b_2}$ (naik bersama).
- **Berbalik Nilai:** $a_1 \cdot b_1 = a_2 \cdot b_2$ (pekerja vs waktu).
- **Diskon:** harga bayar $= (100\% - d\%) \times \text{Harga Awal}$.`,
    trick: String.raw`**Trik Berbalik Nilai & Diskon Ganda:**
- Berbalik nilai: langsung kali lurus $\text{Pekerja}_1 \times \text{Waktu}_1 = \text{Pekerja}_2 \times \text{Waktu}_2$.
- Diskon ganda $d_1\% + d_2\%$: kalikan faktor bayarnya $(1 - \frac{d_1}{100})(1 - \frac{d_2}{100})$.`,
    condition: String.raw`Diskon bertingkat $20\% + 10\%$ bukan $30\%$, melainkan faktor bayar $0{,}8 \times 0{,}9 = 0{,}72$ (diskon efektif $28\%$).`,
    kind: 's7_rasio',
  },
  {
    grade: 7,
    slug: 'smp7-bentuk-aljabar',
    title: 'Bentuk aljabar',
    description:
      'Menyederhanakan suku sejenis, penjabaran perkalian suku dua (FOIL), serta pemfaktoran bentuk aljabar dasar.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Suku sejenis memiliki **variabel dan pangkat yang persis sama** sehingga koefisiennya dapat dijumlahkan atau dikurangkan.
Pada perkalian distributif: $a(bx + c) = abx + ac$.`,
    trick: String.raw`**Trik Selisih Kuadrat & Uji Substitusi:**
- Selisih kuadrat langsung difaktorkan: $a^2 - b^2 = (a - b)(a + b)$.
- Untuk cek penyederhanaan ekspresi aljabar di soal pilihan ganda, uji cepat dengan $x = 1$ atau $x = 2$!`,
    condition: String.raw`Jika menguji pilihan ganda dengan substitusi $x = 1$, pastikan tidak ada dua opsi berbeda yang bernilai sama untuk $x = 1$ (ganti dengan $x = 2$ bila perlu).`,
    kind: 's7_aljabar',
  },
  {
    grade: 7,
    slug: 'smp7-plsv-ptlsv',
    title: 'Persamaan dan pertidaksamaan linear satu variabel',
    description:
      'Menyelesaikan persamaan linear satu variabel (PLSV) dan pertidaksamaan linear (PtLSV) beserta aplikasi soal cerita.',
    curricula: [3, 2, 5, 7],
    concept: String.raw`Bentuk umum PLSV adalah $ax + b = c$. Lakukan operasi yang sama di kedua ruas untuk mengisolasi $x$.
Pada pertidaksamaan ($<, >, \le, \ge$), **tanda pertidaksamaan wajib dibalik** jika kedua ruas dikali atau dibagi bilangan **negatif**.`,
    trick: String.raw`**Trik Pindah Ruas & Cek Negatif:** Pindahkan suku bervariabel ke satu sisi dan konstanta ke sisi lain dengan membalik tandanya ($+ \leftrightarrow -$). Pada PtLSV, selalu jadikan koefisien $x$ positif di awal agar tidak lupa membalik tanda.`,
    condition: String.raw`Tanda pertidaksamaan **hanya dibalik** saat mengali/membagi kedua ruas dengan **bilangan negatif**, bukan saat memindah suku tambah/kurang.`,
    kind: 's7_plsv',
  },
  {
    grade: 7,
    slug: 'smp7-garis-dan-sudut',
    title: 'Garis dan sudut',
    description:
      'Hubungan sudut berpelurus, berpenyiku, bertolak belakang, serta sudut sehadap dan berseberangan pada dua garis sejajar.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`- **Berpenyiku (Komplemen):** jumlah $= 90^\circ$.
- **Berpelurus (Suplemen):** jumlah $= 180^\circ$.
- **Bertolak belakang & Sehadap:** besar sudut **sama**.`,
    trick: String.raw`**Trik Huruf Z dan F pada Garis Sejajar:**
- Pola huruf **Z** (dalam berseberangan) $\rightarrow$ sudut **sama besar**.
- Pola huruf **F** (sehadap) $\rightarrow$ sudut **sama besar**.
- Pola huruf **U/C** (sepihak) $\rightarrow$ jumlahnya **$180^\circ$**.`,
    condition: String.raw`Sifat sudut sehadap, berseberangan, dan sepihak hanya berlaku bila kedua garis pemotong benar-benar **sejajar**.`,
    kind: 's7_garis_sudut',
  },
  {
    grade: 7,
    slug: 'smp7-kesebangunan-segitiga',
    title: 'Kesebangunan segitiga',
    description:
      'Syarat dua segitiga sebangun, perbandingan sisi-sisi bersesuaian, dan menghitung panjang sisi pada segitiga sejajar.',
    curricula: [3, 2, 5, 6],
    concept: String.raw`Dua segitiga **sebangun** apabila sudut-sudut yang bersesuaian sama besar dan perbandingan sisi-sisi yang bersesuaian bernilai tetap:
$$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$$`,
    trick: String.raw`**Trik Segitiga Bertumpuk (DE // BC):**
Perhatikan **segitiga kecil vs segitiga besar utuh**!
$$\frac{AD}{AB} = \frac{DE}{BC}$$
Ingat $AB = AD + DB$, jangan tertukar memakai $DB$!`,
    condition: String.raw`Rasio $\frac{AD}{DB} = \frac{AE}{EC}$ berlaku untuk sisi miring, tetapi untuk sisi alas sejajar ($DE$ dan $BC$) wajib membandingkan **sisi kecil terhadap sisi utuh** ($\frac{AD}{AD+DB} = \frac{DE}{BC}$).`,
    kind: 's7_kesebangunan',
  },
  {
    grade: 7,
    slug: 'smp7-penyajian-data-diagram',
    title: 'Penyajian data dan diagram',
    description:
      'Membaca dan menginterpretasi data pada tabel frekuensi, diagram batang, diagram garis, serta diagram lingkaran derajat dan persen.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`Pada diagram lingkaran:
- Total satu lingkaran penuh adalah $100\%$ atau $360^\circ$.
- $\text{Frekuensi} = \frac{\text{Sudut atau Persen Kategori}}{360^\circ \text{ atau } 100\%} \times \text{Total Data}$.`,
    trick: String.raw`**Trik Rasio Diagram Lingkaran:** Tidak perlu mencari total data dulu jika sudah diketahui frekuensi satu sektor!
$$\text{Nilai Ditanya} = \frac{\text{Derajat/Persen Ditanya}}{\text{Derajat/Persen Diketahui}} \times \text{Nilai Diketahui}$$`,
    condition: String.raw`Pastikan satuan pembilang dan penyebut konsisten (sama-sama derajat $^\circ$ atau sama-sama persen $\%$).`,
    kind: 's7_data',
  },

  // ===================== KELAS 8 SMP (6 Topik: IDs 68..73) =====================
  {
    grade: 8,
    slug: 'smp8-bilangan-berpangkat-akar',
    title: 'Bilangan berpangkat dan bentuk akar',
    description:
      'Sifat eksponen bulat positif, nol, dan negatif, notasi ilmiah, serta menyederhanakan dan merasionalkan penyebut bentuk akar.',
    curricula: [3, 2, 5, 7],
    concept: String.raw`Sifat pangkat: $a^m \cdot a^n = a^{m+n}$, $\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, dan $a^{-n} = \frac{1}{a^n}$.
Bentuk akar disederhanakan dengan memecah faktor kuadrat sempurna: $\sqrt{k^2 \cdot m} = k\sqrt{m}$.`,
    trick: String.raw`**Trik Bentuk Akar Penjumlahan & Sekawan:**
- Untuk $\sqrt{a \cdot k} \pm \sqrt{b \cdot k}$ (faktor prima sama): cukup jumlahkan koefisien di depan $\sqrt{k}$.
- Merasionalkan $\frac{c}{\sqrt{a} - \sqrt{b}} = \frac{c(\sqrt{a} + \sqrt{b})}{a - b}$ langsung bagi selisih kuadrat!`,
    condition: String.raw`Penjumlahan bentuk akar $p\sqrt{m} + q\sqrt{m} = (p+q)\sqrt{m}$ hanya berlaku jika **bilangan di dalam akar ($m$) sama**.`,
    kind: 's8_pangkat_akar',
  },
  {
    grade: 8,
    slug: 'smp8-teorema-pythagoras',
    title: 'Teorema Pythagoras',
    description:
      'Membuktikan dan menghitung sisi segitiga siku-siku, jarak dua titik Kartesius, serta Triple Pythagoras dan kelipatannya.',
    curricula: [3, 1, 5, 6, 7],
    concept: String.raw`Pada segitiga siku-siku dengan sisi siku-siku $a, b$ dan hipotenusa $c$:
$$a^2 + b^2 = c^2$$
Hipotenusa $c$ selalu merupakan sisi terpanjang di depan sudut $90^\circ$.`,
    trick: String.raw`**Trik Skala Triple Pythagoras:** Hafalkan $(3,4,5)$, $(5,12,13)$, $(7,24,25)$, $(8,15,17)$, $(9,40,41)$. Bagi kedua sisi dengan FPB-nya, cocokkan triple, lalu kalikan lagi dengan FPB!`,
    condition: String.raw`Hanya berlaku pada **segitiga siku-siku** dengan sisi miring adalah bilangan terbesar di posisi ketiga triple.`,
    kind: 's8_pythagoras',
  },
  {
    grade: 8,
    slug: 'smp8-persamaan-garis-lurus',
    title: 'Persamaan garis lurus',
    description:
      'Menghitung gradien (kemiringan), menyusun persamaan garis melalui dua titik, serta hubungan garis sejajar dan tegak lurus.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Gradien garis melalui $(x_1, y_1)$ dan $(x_2, y_2)$ adalah $m = \frac{y_2 - y_1}{x_2 - x_1}$.
- **Sejajar:** $m_1 = m_2$.
- **Tegak lurus:** $m_1 \cdot m_2 = -1$.`,
    trick: String.raw`**Trik Gradien Bentuk Implisit & Tegak Lurus:**
- Dari $Ax + By + C = 0$, gradien langsung **$m = -\frac{A}{B}$**.
- Garis tegak lurus $Ax + By = K_1$ melalui $(x_1, y_1)$: tukar $A \leftrightarrow B$ dan balik tanda tengah menjadi **$Bx - Ay = Bx_1 - Ay_1$**!`,
    condition: String.raw`Untuk rumus $m = -\frac{A}{B}$, pastikan variabel $x$ dan $y$ berada **di ruas yang sama**, dan koefisien $B \neq 0$.`,
    kind: 's8_garis_lurus',
  },
  {
    grade: 8,
    slug: 'smp8-relasi-dan-fungsi',
    title: 'Relasi dan fungsi',
    description:
      'Membedakan relasi dan fungsi, domain-kodomain-range, korespondensi satu-satu, serta menghitung nilai dan rumus fungsi linear.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Fungsi (pemetaan) dari himpunan $A$ ke $B$ memasangkan **setiap anggota $A$ dengan tepat satu anggota $B$**.
Banyak fungsi $A \to B$ adalah $n(B)^{n(A)}$, sedangkan korespondensi satu-satu (jika $n(A)=n(B)=n$) berjumlah $n!$.`,
    trick: String.raw`**Trik Mencari $a$ dan $b$ pada $f(x) = ax + b$:**
Jika diketahui $f(p) = y_1$ dan $f(q) = y_2$, tidak perlu eliminasi panjang:
$$a = \frac{f(p) - f(q)}{p - q}$$
Lalu substitusi ke $b = f(p) - a \cdot p$.`,
    condition: String.raw`Rumus cepat $a = \frac{f(p) - f(q)}{p - q}$ hanya berlaku untuk **fungsi linear** $f(x) = ax + b$ dengan $p \neq q$.`,
    kind: 's8_relasi_fungsi',
  },
  {
    grade: 8,
    slug: 'smp8-spldv',
    title: 'Sistem persamaan linear dua variabel (SPLDV)',
    description:
      'Menyelesaikan SPLDV dengan metode substitusi, eliminasi, dan grafik beserta pemodelan soal cerita.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`SPLDV berbentuk $a_1 x + b_1 y = c_1$ dan $a_2 x + b_2 y = c_2$. Metode eliminasi menyamakan koefisien salah satu variabel lalu mengurangkan/menjumlahkan kedua persamaan.`,
    trick: String.raw`**Trik Determinan Cramer 2×2 & Jumlah-Selisih:**
- Jika ditanya $x + y$ dari sistem simetris $ax + by = p$ dan $bx + ay = q$, langsung jumlahkan kedua persamaan: $(a+b)(x+y) = p+q \Rightarrow x+y = \frac{p+q}{a+b}$!`,
    condition: String.raw`Pastikan sistem tidak sejajar ($a_1 b_2 - a_2 b_1 \neq 0$) agar memiliki penyelesaian tunggal.`,
    kind: 's8_spldv',
  },
  {
    grade: 8,
    slug: 'smp8-statistika-peluang-dasar',
    title: 'Statistika dan peluang dasar',
    description:
      'Ukuran pemusatan (mean, median, modus), penyebaran (jangkauan, kuartil), serta peluang empirik dan teoretik kejadian sederhana.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`- **Mean:** $\bar{x} = \frac{\sum x_i}{n}$, **Jangkauan:** $x_{\text{maks}} - x_{\text{min}}$.
- **Peluang teoretik:** $P(A) = \frac{n(A)}{n(S)}$ dengan $0 \le P(A) \le 1$.`,
    trick: String.raw`**Trik Nilai Gabungan & Peluang Komplemen:**
- Nilai tambahan $1$ data baru: $x_{\text{baru}} = (n+1)\bar{x}_{\text{baru}} - n\bar{x}_{\text{lama}}$.
- Peluang komplemen: $P(A^c) = 1 - P(A)$ (sering jauh lebih singkat saat ditanya "minimal satu").`,
    condition: String.raw`Untuk mencari median atau kuartil ($Q_1, Q_2, Q_3$), data **wajib diurutkan terlebih dahulu** dari terkecil ke terbesar.`,
    kind: 's8_stat_peluang',
  },

  // ===================== KELAS 9 SMP (5 Topik: IDs 74..78) =====================
  {
    grade: 9,
    slug: 'smp9-spldv-lanjutan',
    title: 'Sistem persamaan linear dua variabel lanjutan',
    description:
      'SPLDV bentuk pecahan/rasional, sistem dengan koefisien parameter, serta soal cerita usia, tarif, dan campuran.',
    curricula: [3, 2, 5, 7],
    concept: String.raw`Untuk SPLDV berbentuk pecahan seperti $\frac{a}{x} + \frac{b}{y} = c$, lakukan pemisalan variabel baru $u = \frac{1}{x}$ dan $v = \frac{1}{y}$ agar berubah menjadi SPLDV linear biasa.`,
    trick: String.raw`**Trik Pemisalan $u = \frac{1}{x}, v = \frac{1}{y}$:** Jangan kalikan persamaan dengan $xy$ (karena memunculkan suku $xy$ yang non-linear!). Selesaikan langsung untuk $u$ dan $v$, lalu balik nilainya ($x = \frac{1}{u}$).`,
    condition: String.raw`Syarat penyebut tidak boleh nol ($x \neq 0, y \neq 0$), sehingga $u$ dan $v$ harus bernilai tak nol.`,
    kind: 's9_spldv_lanjut',
  },
  {
    grade: 9,
    slug: 'smp9-bangun-ruang',
    title: 'Bangun ruang sisi datar dan sisi lengkung',
    description:
      'Luas permukaan dan volume prisma, limas, tabung, kerucut, dan bola beserta bangun ruang gabungan.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`- **Tabung:** $V = \pi r^2 t$, $L_p = 2\pi r(r + t)$.
- **Kerucut:** $V = \frac{1}{3}\pi r^2 t$, $L_p = \pi r(r + s)$ dengan $s = \sqrt{r^2 + t^2}$.
- **Bola:** $V = \frac{4}{3}\pi r^3$, $L_p = 4\pi r^2$.`,
    trick: String.raw`**Trik Perbandingan Volume Tabung : Kerucut : Bola ($r$ sama, $t = 2r$):**
$$V_{\text{tabung}} : V_{\text{bola}} : V_{\text{kerucut}} = 3 : 2 : 1$$
Dan untuk kerucut, pasangan $(r, t, s)$ selalu mengikuti **Triple Pythagoras**!`,
    condition: String.raw`Rasio $3 : 2 : 1$ hanya berlaku apabila **jari-jari sama ($r$)** dan tinggi tabung & kerucut tepat sama dengan diameter bola ($t = 2r$).`,
    kind: 's9_bangun_ruang',
  },
  {
    grade: 9,
    slug: 'smp9-transformasi-geometri',
    title: 'Transformasi geometri',
    description:
      'Menentukan bayangan titik dan kurva oleh translasi (pergeseran), refleksi (pencerminan), rotasi (perputaran), dan dilatasi (perkalian).',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Rumus bayangan titik $P(x, y)$:
- Translasi $T(a, b) \rightarrow (x+a, y+b)$.
- Refleksi sumbu-$X \rightarrow (x, -y)$; sumbu-$Y \rightarrow (-x, y)$; garis $y=x \rightarrow (y, x)$.
- Dilatasi pusat $O(0,0)$ skala $k \rightarrow (kx, ky)$.`,
    trick: String.raw`**Trik Rotasi Pusat $O(0,0)$:**
- $+90^\circ$ (berlawanan jarum jam): **tukar posisi lalu negasikan depan** $(x, y) \rightarrow (-y, x)$.
- $-90^\circ$ (searah jarum jam): **tukar posisi lalu negasikan belakang** $(x, y) \rightarrow (y, -x)$.
- $180^\circ$: negasikan keduanya $(-x, -y)$.`,
    condition: String.raw`Rumus rotasi dan dilatasi singkat di atas berlaku untuk **pusat $O(0, 0)$**. Jika pusat $(a, b)$, geser dulu $(x-a, y-b)$ lalu tambahkan $(a, b)$ kembali.`,
    kind: 's9_transformasi',
  },
  {
    grade: 9,
    slug: 'smp9-peluang-frekuensi-harapan',
    title: 'Peluang dan frekuensi harapan',
    description:
      'Menghitung peluang kejadian majemuk dasar (dadu, koin, kartu) serta frekuensi harapan dalam $N$ kali percobaan.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`Frekuensi harapan kejadian $A$ pada $N$ kali percobaan adalah:
$$F_h(A) = P(A) \times N$$`,
    trick: String.raw`**Trik Jumlah Mata 2 Dadu:** Jumlah $2$ dadu berkisar $2\text{–}12$. Banyaknya cara mendapatkan jumlah $S$ membentuk segitiga simetris:
- Jumlah $2$ atau $12 \rightarrow 1$ cara; $3$ atau $11 \rightarrow 2$; $4$ atau $10 \rightarrow 3$; $5$ atau $9 \rightarrow 4$; $6$ atau $8 \rightarrow 5$; **$7 \rightarrow 6$ cara** (puncak)!`,
    condition: String.raw`Pola simetris $1,2,3,4,5,6,5,4,3,2,1$ berlaku khusus untuk pelemparan **2 dadu bermata 6 yang seimbang** ($n(S) = 36$).`,
    kind: 's9_peluang_fh',
  },
  {
    grade: 9,
    slug: 'smp9-persamaan-fungsi-kuadrat',
    title: 'Persamaan dan fungsi kuadrat',
    description:
      'Akar persamaan kuadrat (pemfaktoran, ABC, diskriminan, Vieta) serta titik puncak dan sumbu simetri grafik fungsi kuadrat.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Persamaan kuadrat $ax^2 + bx + c = 0$ memiliki akar:
$$x_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$
Teorema Vieta: $x_1 + x_2 = -\frac{b}{a}$ dan $x_1 \cdot x_2 = \frac{c}{a}$.`,
    trick: String.raw`**Trik Metode Geser ($a \neq 1$) & Vieta Kuadrat:**
- Geser $a$ ke belakang ($x^2 + bx + ac = 0$), temukan $p, q$, bagi dengan $a$ dan balik tanda: $x_1 = -\frac{p}{a}, x_2 = -\frac{q}{a}$.
- $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$.`,
    condition: String.raw`Metode Geser hanya berlaku jika persamaan memiliki **akar rasional** ($D = b^2 - 4ac$ adalah kuadrat sempurna).`,
    kind: 's9_kuadrat',
  },

  // ===================== KELAS 10 SMA (7 Topik: IDs 79..85) =====================
  {
    grade: 10,
    slug: 'sma10-eksponen-logaritma',
    title: 'Eksponen dan logaritma',
    description:
      'Persamaan eksponen, fungsi eksponensial, sifat logaritma, dan penyederhanaan ekspresi logaritma.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Logaritma adalah invers eksponen: $a^c = b \iff {}^a\log b = c$ ($a > 0, a \neq 1, b > 0$).
Sifat dasar: $ {}^a\log(xy) = {}^a\log x + {}^a\log y$ dan $ {}^a\log(x/y) = {}^a\log x - {}^a\log y$.`,
    trick: String.raw`**Trik Lompat Pangkat & Rantai Telescoping:**
- $ {}^{a^m}\log(b^n) = \frac{n}{m}\cdot {}^a\log b$.
- $ {}^a\log b \cdot {}^b\log c \cdot {}^c\log d = {}^a\log d$ (coret rantai basis-numerus!).`,
    condition: String.raw`Pastikan syarat domain selalu terpenuhi: **basis $> 0$ dan $\neq 1$**, serta **numerus $> 0$**.`,
    kind: 'a10_eks_log',
  },
  {
    grade: 10,
    slug: 'sma10-barisan-dan-deret',
    title: 'Barisan dan deret',
    description:
      'Barisan dan deret aritmetika, geometri, serta deret geometri tak hingga konvergen.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`- **Aritmetika:** $U_n = a + (n-1)b$, $S_n = \frac{n}{2}(a + U_n)$.
- **Geometri:** $U_n = a r^{n-1}$, $S_\infty = \frac{a}{1 - r}$ untuk $|r| < 1$.`,
    trick: String.raw`**Trik Selisih Suku Aritmetika & Bola Memantul:**
- Mencari beda langsung tanpa eliminasi: **$b = \frac{U_p - U_q}{p - q}$**.
- Panjang lintasan bola memantul dengan rasio $\frac{p}{q}$ dari tinggi $h$: **$L = h \cdot \frac{q + p}{q - p}$**!`,
    condition: String.raw`Rumus $S_\infty = \frac{a}{1 - r}$ hanya berlaku jika deret **konvergen** ($-1 < r < 1$).`,
    kind: 'a10_baris_deret',
  },
  {
    grade: 10,
    slug: 'sma10-vektor',
    title: 'Vektor dan operasinya',
    description:
      'Operasi aljabar vektor, panjang vektor, vektor satuan, serta perkalian titik (dot product) dan sudut antara dua vektor.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`Untuk $\vec{u} = (u_1, u_2, u_3)$ dan $\vec{v} = (v_1, v_2, v_3)$:
- Panjang: $|\vec{u}| = \sqrt{u_1^2 + u_2^2 + u_3^2}$.
- Dot product: $\vec{u} \cdot \vec{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 = |\vec{u}||\vec{v}|\cos\theta$.`,
    trick: String.raw`**Trik Tegak Lurus Vektor:** Dua vektor saling tegak lurus ($\theta = 90^\circ$) jika dan hanya jika **dot product-nya nol ($\vec{u} \cdot \vec{v} = 0$)**! Tidak perlu menghitung panjang masing-masing vektor.`,
    condition: String.raw`Aturan $\vec{u} \cdot \vec{v} = 0$ berlaku untuk vektor tak nol ($\vec{u} \neq \vec{0}, \vec{v} \neq \vec{0}$).`,
    kind: 'a10_vektor',
  },
  {
    grade: 10,
    slug: 'sma10-trigonometri-dasar',
    title: 'Perbandingan trigonometri pada segitiga siku-siku',
    description:
      'Definisi $\\sin, \\cos, \\tan$ pada segitiga siku-siku, sudut istimewa, serta aplikasi tinggi dan jarak (sudut elevasi).',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Pada segitiga siku-siku dengan sudut $\theta$:
$$\sin\theta = \frac{\text{Depan}}{\text{Miring}}, \quad \cos\theta = \frac{\text{Samping}}{\text{Miring}}, \quad \tan\theta = \frac{\text{Depan}}{\text{Samping}}$$`,
    trick: String.raw`**Trik SinDeMi CosSaMi TanDeSa & Segitiga Istimewa:**
- Segitiga $30^\circ\text{–}60^\circ\text{–}90^\circ$ memiliki rasio sisi **$1 : \sqrt{3} : 2$**.
- Segitiga $45^\circ\text{–}45^\circ\text{–}90^\circ$ memiliki rasio sisi **$1 : 1 : \sqrt{2}$**.`,
    condition: String.raw`Identifikasi sisi **Depan** dan **Samping** harus relatif terhadap posisi sudut $\theta$ yang ditanyakan, bukan selalu mendatar/tegak.`,
    kind: 'a10_trig_dasar',
  },
  {
    grade: 10,
    slug: 'sma10-spltv',
    title: 'Sistem persamaan dan pertidaksamaan linear (SPLTV)',
    description:
      'Menyelesaikan SPLTV tiga variabel dan menentukan nilai optimum daerah himpunan penyelesaian pertidaksamaan linear.',
    curricula: [3, 2, 7],
    concept: String.raw`SPLTV diselesaikan dengan mengeliminasi satu variabel dari dua pasang persamaan sehingga turun menjadi SPLDV, lalu diselesaikan hingga mendapatkan $(x, y, z)$.`,
    trick: String.raw`**Trik Jumlah Siklik ($x+y+z$):** Jika bentuknya siklik seperti $x+y=a, y+z=b, x+z=c$, langsung jumlahkan ketiganya:
$$2(x + y + z) = a + b + c \Rightarrow x + y + z = \frac{a + b + c}{2}$$`,
    condition: String.raw`Trik bagi $2$ berlaku cepat bila setiap variabel muncul tepat dua kali secara simetris pada ketiga persamaan.`,
    kind: 'a10_spltv',
  },
  {
    grade: 10,
    slug: 'sma10-fungsi-kuadrat',
    title: 'Fungsi kuadrat',
    description:
      'Menentukan titik puncak, nilai ekstrem, sumbu simetri, definit positif/negatif, serta menyusun persamaan grafik fungsi kuadrat.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`Untuk $f(x) = ax^2 + bx + c$:
- Sumbu simetri: $x_p = -\frac{b}{2a}$, nilai ekstrem: $y_p = f(x_p) = -\frac{D}{4a}$.
- Definit positif: $a > 0$ dan $D < 0$.`,
    trick: String.raw`**Trik Menyusun Fungsi dari Puncak $(x_p, y_p)$:**
Langsung gunakan bentuk verteks:
$$f(x) = a(x - x_p)^2 + y_p$$
Substitusi $1$ titik lain untuk langsung mendapat $a$!`,
    condition: String.raw`Jika grafik membuka ke atas ($a > 0$) fungsi memiliki nilai **minimum**; jika membuka ke bawah ($a < 0$) memiliki nilai **maksimum**.`,
    kind: 'a10_fungsi_kuadrat',
  },
  {
    grade: 10,
    slug: 'sma10-statistika-peluang-majemuk',
    title: 'Statistika dan peluang kejadian majemuk',
    description:
      'Statistika data berkelompok (median/modus/simpangan) serta peluang kejadian saling lepas, tidak saling lepas, dan saling bebas.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`- **Tidak saling lepas:** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- **Saling bebas:** $P(A \cap B) = P(A) \cdot P(B)$.
- **Peluang bersyarat:** $P(A|B) = \frac{P(A \cap B)}{P(B)}$.`,
    trick: String.raw`**Trik Kejadian "Minimal Satu" & Pengembalian:**
Untuk kejadian saling bebas dengan peluang gagal $q_1, q_2$:
$$P(\text{minimal satu berhasil}) = 1 - (q_1 \cdot q_2)$$`,
    condition: String.raw`Perkalian $P(A) \cdot P(B)$ hanya berlaku apabila kejadian $A$ dan $B$ benar-benar **saling bebas** (misal pengambilan **dengan pengembalian**).`,
    kind: 'a10_stat_peluang',
  },

  // ===================== KELAS 11 SMA (8 Topik: IDs 86..93) =====================
  {
    grade: 11,
    slug: 'sma11-komposisi-invers',
    title: 'Komposisi fungsi dan fungsi invers',
    description:
      'Menghitung fungsi komposisi $(f \\circ g)(x)$, menentukan fungsi awal dari komposisi, serta mencari fungsi invers $f^{-1}(x)$.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Komposisi $(f \circ g)(x) = f(g(x))$. Fungsi invers $f^{-1}$ membalik pemetaan sehingga $f(a) = b \iff f^{-1}(b) = a$, dan $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$.`,
    trick: String.raw`**Trik Invers Pecahan Linear & Invers Angka:**
- Untuk $f(x) = \frac{ax + b}{cx + d}$, langsung tukar posisi $a \leftrightarrow d$ dan beri tanda minus:
$$f^{-1}(x) = \frac{-dx + b}{cx - a}$$
- Jika ditanya nilai angka $f^{-1}(k)$, cukup pecahkan $f(x) = k$!`,
    condition: String.raw`Rumus tukar $a \leftrightarrow d$ berlaku khusus untuk fungsi pecahan linear $\frac{ax+b}{cx+d}$ dengan $ad - bc \neq 0$ dan $cx - a \neq 0$.`,
    kind: 'a11_komposisi_invers',
  },
  {
    grade: 11,
    slug: 'sma11-lingkaran',
    title: 'Lingkaran (sudut pusat, sudut keliling, garis singgung)',
    description:
      'Hubungan sudut pusat dan sudut keliling, segiempat tali busur, persamaan lingkaran, serta panjang garis singgung persekutuan.',
    curricula: [3, 2, 5, 6],
    concept: String.raw`- Sudut pusat $= 2 \times$ sudut keliling yang menghadap busur yang sama.
- Jumlah sudut berhadapan pada segiempat tali busur $= 180^\circ$.
- Garis singgung persekutuan luar (GSPL): $l = \sqrt{d^2 - (R - r)^2}$; dalam (GSPD): $d_g = \sqrt{d^2 - (R + r)^2}$.`,
    trick: String.raw`**Trik Triple Pythagoras pada Garis Singgung:**
Pada soal GSPL/GSPD, $(l, R - r, d)$ atau $(d_g, R + r, d)$ hampir selalu membentuk **Triple Pythagoras** ($3\text{–}4\text{–}5$, $5\text{–}12\text{–}13$, $8\text{–}15\text{–}17$)!`,
    condition: String.raw`Jangan tertukar: GSPL memakai **selisih jari-jari ($R - r$)**, sedangkan GSPD memakai **jumlah jari-jari ($R + r$)**.`,
    kind: 'a11_lingkaran',
  },
  {
    grade: 11,
    slug: 'sma11-statistika-bivariat',
    title: 'Statistika bivariat (diagram pencar dan regresi linear)',
    description:
      'Interpretasi korelasi pada diagram pencar (scatter plot), persamaan garis regresi $\\hat{y} = a + bx$, dan prediksi nilai.',
    curricula: [3, 6, 7],
    concept: String.raw`Persamaan regresi linear kuadrat terkecil $\hat{y} = a + bx$ selalu melalui titik rata-rata $(\bar{x}, \bar{y})$, dengan:
$$b = \frac{SS_{xy}}{SS_{xx}}, \qquad a = \bar{y} - b\bar{x}$$`,
    trick: String.raw`**Trik Cek Titik $(\bar{x}, \bar{y})$ & Arah Korelasi:**
Setiap garis regresi yang benar **wajib melewati titik $(\bar{x}, \bar{y})$**, dan tanda gradien $b$ selalu sama dengan tanda koefisien korelasi $r$ ($b > 0 \Leftrightarrow$ korelasi positif).`,
    condition: String.raw`Prediksi regresi valid hanya untuk **interpolasi** (di dalam rentang data $x$ pengamatan) dan tidak membuktikan hubungan sebab-akibat langsung.`,
    kind: 'a11_bivariat',
  },
  {
    grade: 11,
    slug: 'sma11-bilangan-kompleks',
    title: 'Bilangan kompleks [Tingkat Lanjut]',
    description:
      'Operasi bilangan kompleks $z = a + bi$, konjugat, modulus $|z|$, bentuk polar, dan pangkat satuan imajiner $i^n$.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`Bilangan kompleks $z = a + bi$ memiliki $i^2 = -1$, konjugat $\bar{z} = a - bi$, dan modulus $|z| = \sqrt{a^2 + b^2}$.
Perkalian $z \cdot \bar{z} = a^2 + b^2$ selalu menghasilkan bilangan real.`,
    trick: String.raw`**Trik Siklus $i^n$ (Sisa Bagi 4):**
$i^1 = i,\; i^2 = -1,\; i^3 = -i,\; i^4 = 1$. Untuk $i^n$, cukup bagi pangkat $n$ dengan **$4$** dan ambil sisanya!
Dan untuk modulus $|z_1 \cdot z_2| = |z_1| \cdot |z_2|$ (hitung modulus dulu sebelum mengali!).`,
    condition: String.raw`Trik sisa bagi $4$ hanya melihat **2 digit terakhir** dari $n$ (karena $100$ habis dibagi $4$).`,
    kind: 'a11_kompleks',
  },
  {
    grade: 11,
    slug: 'sma11-polinomial',
    title: 'Polinomial (suku banyak) [Tingkat Lanjut]',
    description:
      'Operasi suku banyak, pembagian Horner, Teorema Sisa, Teorema Faktor, serta jumlah dan hasil kali akar polinomial.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`**Teorema Sisa:** Jika $P(x)$ dibagi $(x - c)$, sisanya adalah $S = P(c)$.
Jika dibagi $(x - a)(x - b)$, sisanya berbentuk linear $S(x) = px + q$ yang memenuhi $S(a) = P(a)$ dan $S(b) = P(b)$.`,
    trick: String.raw`**Trik Teorema Sisa Pembagi Kuadrat:**
Jika $P(x)$ dibagi $(x - a)$ bersisa $s_1$ dan dibagi $(x - b)$ bersisa $s_2$, maka sisa pembagian oleh $(x-a)(x-b)$ memiliki gradien langsung:
$$p = \frac{s_1 - s_2}{a - b}, \qquad q = s_1 - p \cdot a$$`,
    condition: String.raw`Rumus linear $S(x) = px + q$ berlaku tepat untuk pembagi berderajat $2$ dengan **dua akar berbeda ($a \neq b$)**.`,
    kind: 'a11_polinomial',
  },
  {
    grade: 11,
    slug: 'sma11-matriks',
    title: 'Matriks dan operasinya [Tingkat Lanjut]',
    description:
      'Penjumlahan, perkalian matriks, transpose, determinan ordo 2×2 dan 3×3, serta invers matriks.',
    curricula: [3, 2, 5, 7],
    concept: String.raw`Untuk matriks $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$:
$$\det(A) = ad - bc, \qquad A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$`,
    trick: String.raw`**Trik Determinan Perkalian & Invers:**
Jangan kalikan matriks $A$ dan $B$ terlebih dahulu jika hanya ditanya $\det(AB)$ atau $\det(A^{-1})$!
$$\det(AB) = \det(A) \cdot \det(B), \qquad \det(A^{-1}) = \frac{1}{\det(A)}$$`,
    condition: String.raw`Untuk perkalian skalar pada determinan ordo $n \times n$, ingat $\det(kA) = k^n \det(A)$ (bukan $k \det(A)$!).`,
    kind: 'a11_matriks',
  },
  {
    grade: 11,
    slug: 'sma11-transformasi-matriks',
    title: 'Transformasi geometri dengan matriks [Tingkat Lanjut]',
    description:
      'Representasi matriks transformasi untuk refleksi, rotasi, dilatasi, serta komposisi dua transformasi berturut-turut.',
    curricula: [3, 5, 7],
    concept: String.raw`Bayangan $(x', y')$ oleh matriks transformasi $M$ memenuhi $\begin{pmatrix} x' \\ y' \end{pmatrix} = M \begin{pmatrix} x \\ y \end{pmatrix}$.
Jika dikenai $T_1$ lalu $T_2$, matriks gabungannya adalah $M = M_2 \cdot M_1$ (**terbalik urutannya**).`,
    trick: String.raw`**Trik Luas Bayangan oleh Matriks $M$:**
Jika bangun datar berluas $L$ ditransformasikan oleh matriks $M$, luas bayangannya langsung:
$$L' = |\det(M)| \times L$$
Tidak perlu mencari koordinat titik sudut bayangannya!`,
    condition: String.raw`Pada komposisi transformasi $T_1$ dilanjutkan $T_2$, perkalian matriksnya adalah $M_2 M_1$ (matriks kedua di kiri!).`,
    kind: 'a11_trans_matriks',
  },
  {
    grade: 11,
    slug: 'sma11-trigonometri-identitas',
    title: 'Fungsi trigonometri dan identitasnya [Tingkat Lanjut]',
    description:
      'Identitas Pythagoras, rumus jumlah-selisih sudut, sudut rangkap ($\\sin 2\\alpha, \\cos 2\\alpha$), serta persamaan trigonometri.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`- $\sin^2 x + \cos^2 x = 1$
- $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$
- $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$
- $\sin 2\alpha = 2\sin\alpha\cos\alpha$, $\cos 2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1$.`,
    trick: String.raw`**Trik Nilai Maksimum-Minimum $a\cos x + b\sin x$:**
Daripada mengubah ke $k\cos(x - \alpha)$ secara penuh, nilai maksimum dan minimumnya langsung:
$$\text{Maks} = +\sqrt{a^2 + b^2}, \qquad \text{Min} = -\sqrt{a^2 + b^2}$$`,
    condition: String.raw`Rumus $\pm\sqrt{a^2 + b^2}$ berlaku jika sudut di dalam $\cos$ dan $\sin$ **sama persis** (misal sama-sama $x$ atau $2x$) dan $x$ bebas pada $\mathbb{R}$.`,
    kind: 'a11_trig_identitas',
  },

  // ===================== KELAS 12 SMA (7 Topik: IDs 94..100) =====================
  {
    grade: 12,
    slug: 'sma12-transformasi-fungsi',
    title: 'Transformasi fungsi',
    description:
      'Pergeseran (translasi vertikal/horizontal), pencerminan, serta peregangan/penyusutan grafik fungsi $y = a f(b(x - h)) + k$.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`Untuk grafik $y = f(x)$:
- $y = f(x) + k$: geser **ke atas** $k$ satuan.
- $y = f(x - h)$: geser **ke kanan** $h$ satuan.
- $y = -f(x)$: cermin terhadap sumbu-$X$; $y = f(-x)$: cermin terhadap sumbu-$Y$.`,
    trick: String.raw`**Trik Arah Berlawanan di Dalam Kurung:**
- Perubahan **di luar** $f(x)$ ($+k$, $\times a$) bekerja **normal** pada sumbu-$Y$.
- Perubahan **di dalam** $f(\dots)$ ($x - h$, $bx$) bekerja **kebalikan** pada sumbu-$X$ ($x - 3$ justru geser **kanan** $3$, $f(2x)$ justru **menyusut** $\frac{1}{2}$ kali!).`,
    condition: String.raw`Jika terdapat koefisien dan geseran bersamaan di dalam kurung seperti $f(2x - 6)$, faktorkan dulu menjadi $f(2(x - 3))$ agar geserannya tepat $3$ satuan ke kanan, bukan $6$.`,
    kind: 'a12_trans_fungsi',
  },
  {
    grade: 12,
    slug: 'sma12-busur-juring-lingkaran',
    title: 'Busur dan juring lingkaran',
    description:
      'Menghitung panjang busur, luas juring, dan luas tembereng lingkaran dalam satuan derajat maupun radian.',
    curricula: [3, 5, 6],
    concept: String.raw`Dalam derajat ($\alpha^\circ$):
$$\text{Panjang Busur} = \frac{\alpha}{360^\circ} \cdot 2\pi r, \qquad \text{Luas Juring} = \frac{\alpha}{360^\circ} \cdot \pi r^2$$
Dalam radian ($\theta\text{ rad}$): $\text{Busur} = r\theta$ dan $\text{Luas Juring} = \frac{1}{2}r^2\theta$.`,
    trick: String.raw`**Trik Hubungan Langsung Busur & Luas Juring:**
$$\text{Luas Juring} = \frac{1}{2} \times \text{Panjang Busur} \times r$$
(Persis seperti luas segitiga dengan alas $=$ panjang busur dan tinggi $= r$!)`,
    condition: String.raw`Jika memakai rumus $\text{Busur} = r\theta$ atau $\frac{1}{2}r^2\theta$, sudut $\theta$ **wajib dalam satuan radian**, bukan derajat.`,
    kind: 'a12_busur_juring',
  },
  {
    grade: 12,
    slug: 'sma12-kombinatorika-peluang',
    title: 'Kombinatorika dan peluang lanjutan',
    description:
      'Aturan pengisian tempat, permutasi, kombinasi, permutasi siklis, serta peluang hipergeometrik dan distribusi binomial.',
    curricula: [3, 5, 6, 7],
    concept: String.raw`- **Permutasi (urutan diperhatikan):** $P(n, r) = \frac{n!}{(n - r)!}$.
- **Kombinasi (urutan diabaikan):** $C(n, r) = \frac{n!}{r!(n - r)!}$.
- **Permutasi siklis:** $(n - 1)!$.`,
    trick: String.raw`**Trik Blok Pengikat & Simetri Kombinasi:**
- Jika $k$ orang harus selalu **duduk berdampingan**, ikat mereka menjadi **$1$ objek besar** $(n - k + 1)! \times k!$.
- $C(n, r) = C(n, n - r)$ (misal $C(10, 8) = C(10, 2) = \frac{10 \times 9}{2} = 45$).`,
    condition: String.raw`Gunakan **Permutasi** untuk jabatan/urutan/susunan angka, dan **Kombinasi** untuk pemilihan tim/panitia/jabat tangan yang tidak membedakan urutan.`,
    kind: 'a12_kombinatorika',
  },
  {
    grade: 12,
    slug: 'sma12-irisan-kerucut',
    title: 'Geometri analitik (irisan kerucut) [Tingkat Lanjut]',
    description:
      'Persamaan parabola, elips, dan hiperbola beserta unsur fokus, puncak, asimtot, dan eksentrisitasnya.',
    curricula: [3, 5, 7],
    concept: String.raw`- **Elips** $\frac{(x-h)^2}{a^2} + \frac{(y-k)^2}{b^2} = 1$ ($a>b$): jarak fokus $c = \sqrt{a^2 - b^2}$.
- **Hiperbola** $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$: fokus $c = \sqrt{a^2 + b^2}$, asimtot $y = \pm \frac{b}{a}x$.`,
    trick: String.raw`**Trik Tanda Kebalikan $c$ (Elips vs Hiperbola):**
- Di persamaan elips tandanya **$+$**, maka fokusnya **$c^2 = a^2 - b^2$** (tanda $-$).
- Di persamaan hiperbola tandanya **$-$**, maka fokusnya **$c^2 = a^2 + b^2$** (tanda $+$)!`,
    condition: String.raw`Pastikan ruas kanan persamaan baku elips/hiperbola sudah bernilai **$1$** sebelum membaca $a^2$ dan $b^2$.`,
    kind: 'a12_irisan_kerucut',
  },
  {
    grade: 12,
    slug: 'sma12-limit-fungsi',
    title: 'Limit fungsi aljabar dan trigonometri [Tingkat Lanjut]',
    description:
      'Limit bentuk tak tentu $0/0$, limit fungsi trigonometri, hingga limit tak hingga bentuk rasional dan selisih akar.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`- Limit aljabar $0/0$: eliminasi pembuat nol dengan pemfaktoran atau kali sekawan.
- Limit trigonometri dasar: $\lim_{x \to 0} \frac{\sin ax}{bx} = \lim_{x \to 0} \frac{\tan ax}{bx} = \frac{a}{b}$.`,
    trick: String.raw`**Trik L'Hôpital, Coret $\sin/\tan$, dan Rumus Akar Tak Hingga:**
- Bentuk $0/0$: turunkan atas dan bawah terpisah $\frac{f'(c)}{g'(c)}$.
- Untuk $x \to 0$: $\sin(ax)$ dan $\tan(ax)$ langsung diganti **$ax$**, sedangkan $1 - \cos(ax) \rightarrow \frac{1}{2}a^2 x^2$.
- $\lim_{x\to\infty}(\sqrt{ax^2+bx+c} - \sqrt{ax^2+qx+r}) = \frac{b-q}{2\sqrt{a}}$.`,
    condition: String.raw`Dalil L'Hôpital **hanya** sah untuk bentuk tak tentu $\frac{0}{0}$ atau $\frac{\infty}{\infty}$, dan trik coret $\sin/\tan$ hanya untuk sudut menuju **$0$**!`,
    kind: 'a12_limit',
  },
  {
    grade: 12,
    slug: 'sma12-turunan-fungsi',
    title: 'Turunan (diferensial) fungsi dan aplikasinya [Tingkat Lanjut]',
    description:
      'Aturan pangkat, rantai, turunan trigonometri, gradien garis singgung, serta nilai stasioner dan optimasi.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`Aturan rantai: jika $y = [u(x)]^n$, maka $y' = n[u(x)]^{n-1}u'(x)$.
Turunan trigonometri: $(\sin u)' = u'\cos u$ dan $(\cos u)' = -u'\sin u$. Titik stasioner dicapai saat $f'(x) = 0$.`,
    trick: String.raw`**Trik $f'(1)$ Polinom & Turunan $\sqrt{u}$:**
- Untuk $f'(1)$ pada polinomial, cukup jumlahkan **(koefisien × pangkat)** setiap suku!
- Template akar: $\frac{d}{dx}\sqrt{u} = \frac{u'}{2\sqrt{u}}$.`,
    condition: String.raw`Saat menggunakan aturan rantai, jangan lupa mengalikan dengan turunan bagian dalam $u'(x)$.`,
    kind: 'a12_turunan',
  },
  {
    grade: 12,
    slug: 'sma12-integral-fungsi',
    title: 'Integral tak tentu dan tentu [Tingkat Lanjut]',
    description:
      'Anti-turunan, Teorema Dasar Kalkulus, metode substitusi, dan luas daerah tertutup di antara dua kurva.',
    curricula: [3, 2, 5, 6, 7],
    concept: String.raw`$$\int ax^n\,dx = \frac{a}{n+1}x^{n+1} + C \quad (n \neq -1)$$
$$\int_a^b f(x)\,dx = F(b) - F(a)$$`,
    trick: String.raw`**Rumus Cepat Luas Kurva $L = \frac{D\sqrt{D}}{6A^2}$:**
Untuk luas tertutup antara dua kurva kuadrat/garis tanpa batas vertikal tambahan, samakan $Ax^2+Bx+C=0$, hitung $D = B^2 - 4AC$, lalu langsung $L = \frac{D\sqrt{D}}{6A^2}$!`,
    condition: String.raw`Rumus $\frac{D\sqrt{D}}{6A^2}$ hanya berlaku jika daerah **dibatasi penuh oleh kedua titik potong** kurva (tanpa batas garis tegak $x = k$).`,
    kind: 'a12_integral',
  },
];

const SMP_SMA_TOPICS = RAW_SMP_SMA_TOPICS.map((t, idx) => ({
  id: 61 + idx,
  subject_id: 1,
  title: t.title,
  slug: t.slug,
  description: t.description,
  grade: t.grade,
  mappings: t.curricula.map((cid) => [cid, t.grade]),
  kind: t.kind,
  curricula: t.curricula,
}));

// ============================================================================
// VARIANT GENERATOR FOR EACH OF THE 40 SMP & SMA TOPICS
// ============================================================================

function generateOneSmpSmaVariant(topic, localIdx, rng) {
  const cid = topic.curricula[localIdx % topic.curricula.length];
  const isShort = localIdx % 5 === 4;
  const diff = localIdx % 3 === 0 ? 'easy' : localIdx % 3 === 1 ? 'medium' : 'hard';
  const k = localIdx;

  const makeQ = (obj) => ({
    topic_id: topic.id,
    curriculum_id: cid,
    difficulty: obj.difficulty || diff,
    question_type: obj.question_type || (isShort ? 'short_answer' : 'mcq'),
    body_md: obj.body_md,
    options:
      obj.question_type === 'short_answer' || (!obj.question_type && isShort) ? null : obj.options,
    correct_answer: String(obj.correct_answer),
    hints: obj.hints,
    standard_sec: obj.standard_sec || 40,
    standard_md: obj.standard_md,
    trick_sec: obj.trick_sec || 9,
    trick_md: obj.trick_md,
  });

  switch (topic.kind) {
    case 's7_bulat_rasional': {
      if (k % 2 === 0) {
        const a = -(8 + (k % 25));
        const b = 3 + (Math.floor(k / 25) % 15);
        const c = 2 + (Math.floor(k / 375) % 6);
        const ans = a - -b * c;
        return makeQ({
          body_md: isShort
            ? `Hitung nilai dari $${a} - (-${b}) \\times ${c}$! *(Tulis angkanya saja)*`
            : `Nilai dari $${a} - (-${b}) \\times ${c}$ adalah ...`,
          options: buildOptions(ans, [a - b * c, (a + b) * c, ans + 4], rng),
          correct_answer: ans,
          hints: [`Kerjakan perkalian (-${b}) × ${c} = -${b * c} terlebih dahulu.`, `Tanda -(-) berubah menjadi +.`],
          standard_md: `$$${a} - (-${b * c}) = ${a} + ${b * c} = ${ans}$$`,
          trick_md: `**Tanda Kembar + KaBaTaKu:** langsung hitung $${a} + ${b * c} = ${ans}$.`,
        });
      }
      const d1 = 2 + (k % 7);
      const d2 = d1 + 1 + (Math.floor(k / 7) % 5);
      const n1 = 1 + (Math.floor(k / 35) % (d1 - 1));
      const n2 = 1 + (Math.floor(k / 140) % (d2 - 1));
      const ans = formatFrac(n1 * d2 - n2 * d1, d1 * d2);
      return makeQ({
        question_type: 'mcq',
        body_md: `Hasil paling sederhana dari $\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}}$ adalah ...`,
        options: buildOptions(ans, [
          formatFrac(n1 * d2 + n2 * d1, d1 * d2),
          formatFrac(n1 - n2, d1 + d2),
          formatFrac(n1 * d2 - n2 * d1 + 1, d1 * d2),
        ], rng),
        correct_answer: ans,
        hints: [`Gunakan kali silang Kupu-Kupu: (${n1}×${d2} - ${d1}×${n2}) / (${d1}×${d2}).`],
        standard_md: `Samakan penyebut menjadi $${d1 * d2}$ sehingga didapat $${ans}$.`,
        trick_md: `**Kupu-Kupu:** $\\frac{${n1 * d2} - ${n2 * d1}}{${d1 * d2}} = ${ans}$.`,
      });
    }

    case 's7_rasio': {
      if (k % 2 === 0) {
        const pairs = [
          [12, 20, 15, 16],
          [15, 24, 18, 20],
          [10, 30, 15, 20],
          [18, 20, 12, 30],
          [16, 15, 12, 20],
        ];
        const m = 1 + (Math.floor(k / 5) % 25);
        const [p1, h1, h2, p2] = pairs[k % pairs.length];
        const p1m = p1 * m;
        const p2m = p2 * m;
        return makeQ({
          body_md: isShort
            ? `Pekerjaan selesai oleh $${p1m}$ orang dalam $${h1}$ hari. Jika dipercepat menjadi $${h2}$ hari, berapa orang pekerja yang dibutuhkan? *(Tulis angkanya saja)*`
            : `Sebuah proyek selesai oleh $${p1m}$ pekerja dalam $${h1}$ hari. Agar selesai dalam $${h2}$ hari, dibutuhkan pekerja sebanyak ...`,
          options: isShort ? null : buildOptions(`${p2m} orang`, [`${p2m + 4} orang`, `${Math.max(2, p2m - 4)} orang`, `${p1m} orang`], rng),
          correct_answer: isShort ? p2m : `${p2m} orang`,
          hints: ['Perbandingan berbalik nilai: Pekerja1 × Hari1 = Pekerja2 × Hari2.'],
          standard_md: `$$P_2 = \\frac{${p1m} \\times ${h1}}{${h2}} = ${p2m}\\text{ orang}$$`,
          trick_md: `**Kali Lurus:** $(${p1m} \\times ${h1}) \\div ${h2} = ${p2m}\\text{ orang}$.`,
        });
      }
      const d1 = [10, 20, 25, 30][k % 4];
      const d2 = [10, 20][Math.floor(k / 4) % 2];
      const base = 100000 + 20000 * (Math.floor(k / 8) % 25);
      const ans = Math.round((base * (100 - d1) * (100 - d2)) / 10000);
      return makeQ({
        body_md: isShort
          ? `Barang seharga ${formatRp(base)} mendapat diskon bertingkat $${d1}\\% + ${d2}\\%$. Berapa rupiah harga bayarnya? *(Tulis angkanya saja tanpa titik)*`
          : `Harga awal ${formatRp(base)} didiskon bertingkat $${d1}\\% + ${d2}\\%$. Harga akhirnya adalah ...`,
        options: isShort ? null : buildOptions(formatRp(ans), [
          formatRp(Math.round((base * (100 - d1 - d2)) / 100)),
          formatRp(ans + 10000),
          formatRp(Math.max(10000, ans - 10000)),
        ], rng),
        correct_answer: isShort ? ans : formatRp(ans),
        hints: [`Kalikan harga dengan ${(100 - d1) / 100} lalu ${(100 - d2) / 100}.`],
        standard_md: `Diskon 1 menyisakan ${formatRp((base * (100 - d1)) / 100)}, diskon 2 menjadi ${formatRp(ans)}.`,
        trick_md: `**Faktor Bayar:** $${base} \\times ${(100 - d1) / 100} \\times ${(100 - d2) / 100} = ${ans}$.`,
      });
    }

    case 's7_aljabar': {
      const a = 2 + (k % 8);
      const b = 1 + (Math.floor(k / 8) % 12);
      const xVal = 1 + (Math.floor(k / 96) % 4);
      const exprVal = (a * xVal + b) * (a * xVal - b);
      const ans = `${a * a}x^2 - ${b * b}`;
      return makeQ({
        question_type: k % 5 === 4 ? 'short_answer' : 'mcq',
        body_md:
          k % 5 === 4
            ? `Jika $A = (${a}x + ${b})(${a}x - ${b})$, berapakah nilai $A$ saat $x = ${xVal}$? *(Tulis angkanya saja)*`
            : `Bentuk penjabaran paling sederhana dari $(${a}x + ${b})(${a}x - ${b})$ adalah ...`,
        options:
          k % 5 === 4
            ? null
            : buildOptions(ans, [`${a * a}x^2 + ${b * b}`, `${a}x^2 - ${b}`, `${a * a}x^2 - ${2 * a * b}x - ${b * b}`], rng),
        correct_answer: k % 5 === 4 ? exprVal : ans,
        hints: ['Gunakan identitas selisih kuadrat: (p + q)(p - q) = p^2 - q^2.'],
        standard_md: `$$(${a}x)^2 - ${a * b}x + ${a * b}x - ${b}^2 = ${ans}$$`,
        trick_md: `**Selisih Kuadrat:** $(${a}x)^2 - ${b}^2 = ${ans}$${k % 5 === 4 ? ` $\\Rightarrow$ saat $x=${xVal}$ nilainya $${exprVal}$` : ''}.`,
      });
    }

    case 's7_plsv': {
      const a = 2 + (k % 7);
      const x = -4 + (Math.floor(k / 7) % 15);
      const b = 3 + (Math.floor(k / 105) % 12);
      const rhs = a * x + b;
      return makeQ({
        body_md: isShort
          ? `Tentukan nilai $x$ yang memenuhi persamaan $${a}x + ${b} = ${rhs}$! *(Tulis angkanya saja)*`
          : `Penyelesaian dari persamaan $${a}x + ${b} = ${rhs}$ adalah ...`,
        options: buildOptions(x, [x + 1, x - 1, x + 2], rng),
        correct_answer: x,
        hints: [`Kurangkan kedua ruas dengan ${b}.`, `Lalu bagi dengan ${a}.`],
        standard_md: `$$${a}x = ${rhs} - ${b} = ${a * x} \\Rightarrow x = ${x}$$`,
        trick_md: `Pindah konstanta: $x = \\frac{${rhs} - ${b}}{${a}} = ${x}$.`,
      });
    }

    case 's7_garis_sudut': {
      const isCompl = k % 2 === 0;
      const total = isCompl ? 90 : 180;
      const a = 2 + (k % 5);
      const b = 1 + (Math.floor(k / 5) % 5);
      // (a*x + c) + (b*x - c) = total where (a+b) divides total -> pick x cleanly
      const sumCoeff = a + b;
      const rem = total % sumCoeff;
      const c = rem;
      const x = Math.floor(total / sumCoeff);
      const ang1 = a * x + c;
      return makeQ({
        body_md: isShort
          ? `Dua sudut saling **${isCompl ? 'berpenyiku ($90^\\circ$)' : 'berpelurus ($180^\\circ$)'}** memiliki besar $(${a}x + ${c})^\\circ$ dan $${b}x^\\circ$. Berapa derajat nilai $x$? *(Tulis angkanya saja)*`
          : `Jika sudut $(${a}x + ${c})^\\circ$ dan $${b}x^\\circ$ saling **${isCompl ? 'berpenyiku' : 'berpelurus'}**, maka nilai $x$ adalah ...`,
        options: isShort ? null : buildOptions(`${x}°`, [`${x + 5}°`, `${Math.max(2, x - 5)}°`, `${ang1}°`], rng),
        correct_answer: isShort ? x : `${x}°`,
        hints: [`Jumlah kedua sudut = ${total}°.`, `Selesaikan (${a} + ${b})x + ${c} = ${total}.`],
        standard_md: `$$(${a}x + ${c}) + ${b}x = ${total} \\Rightarrow ${sumCoeff}x = ${total - c} \\Rightarrow x = ${x}$$`,
        trick_md: `Langsung hitung $x = \\frac{${total} - ${c}}{${sumCoeff}} = ${x}$.`,
      });
    }

    case 's7_kesebangunan': {
      const ad = 3 + (k % 9);
      const db = 2 + (Math.floor(k / 9) % 8);
      const scale = 2 + (Math.floor(k / 72) % 5);
      const de = ad * scale;
      const bc = (ad + db) * scale;
      return makeQ({
        body_md: isShort
          ? `Pada segitiga $ABC$, titik $D$ pada $AB$ dan $E$ pada $AC$ sehingga $DE \\parallel BC$. Jika $AD = ${ad}\\text{ cm}$, $DB = ${db}\\text{ cm}$, dan $DE = ${de}\\text{ cm}$, berapakah panjang $BC$ dalam cm? *(Tulis angkanya saja)*`
          : `Pada segitiga $ABC$ dengan $DE \\parallel BC$, diketahui $AD = ${ad}\\text{ cm}$, $DB = ${db}\\text{ cm}$, dan $DE = ${de}\\text{ cm}$. Panjang $BC$ adalah ...`,
        options: isShort ? null : buildOptions(`${bc} cm`, [`${db * scale} cm`, `${bc + scale} cm`, `${Math.max(4, bc - scale)} cm`], rng),
        correct_answer: isShort ? bc : `${bc} cm`,
        hints: [`Gunakan perbandingan sisi segitiga kecil vs segitiga besar: AD / AB = DE / BC.`, `AB = AD + DB = ${ad + db} cm.`],
        standard_md: `$$\\frac{${ad}}{${ad + db}} = \\frac{${de}}{BC} \\Rightarrow BC = ${bc}\\text{ cm}$$`,
        trick_md: `**Rasio Kecil : Utuh:** $AB = ${ad + db}$, faktor skala $= \\frac{${de}}{${ad}} = ${scale} \\Rightarrow BC = ${ad + db} \\times ${scale} = ${bc}\\text{ cm}$.`,
      });
    }

    case 's7_data': {
      const total = 36 * (2 + (k % 20));
      const deg = 30 + 15 * (Math.floor(k / 20) % 9);
      const ans = (deg * total) / 360;
      return makeQ({
        body_md: isShort
          ? `Dari $${total}$ siswa pada diagram lingkaran, juring ekstrakurikuler Robotik bersudut pusat $${deg}^\\circ$. Berapa banyak siswa peserta Robotik? *(Tulis angkanya saja)*`
          : `Sebuah diagram lingkaran memuat $${total}$ responden. Kategori dengan sudut pusat $${deg}^\\circ$ memiliki frekuensi sebanyak ...`,
        options: buildOptions(ans, [ans + 6, Math.max(2, ans - 6), Math.round(total / 4)], rng),
        correct_answer: ans,
        hints: [`Hitung (${deg} / 360) × ${total}.`],
        standard_md: `$$\\frac{${deg}^\\circ}{360^\\circ} \\times ${total} = ${ans}$$`,
        trick_md: `Sederhanakan $\\frac{${deg}}{360} = ${formatFrac(deg, 360)}$ terlebih dahulu lalu kalikan $${total} \\Rightarrow ${ans}$.`,
      });
    }

    case 's8_pangkat_akar': {
      if (k % 2 === 0) {
        const basePrime = [2, 3, 5, 6, 7][k % 5];
        const m = 2 + (Math.floor(k / 5) % 4);
        const n = 2 + (Math.floor(k / 20) % 4);
        const p = 1 + (Math.floor(k / 80) % 3);
        const coef = m + n - p;
        const ans = `${coef}\\sqrt{${basePrime}}`;
        const ansPlain = `${coef}√${basePrime}`;
        return makeQ({
          question_type: 'mcq',
          body_md: `Bentuk sederhana dari $\\sqrt{${m * m * basePrime}} + \\sqrt{${n * n * basePrime}} - \\sqrt{${p * p * basePrime}}$ adalah ...`,
          options: buildOptions(ansPlain, [`${coef + 1}√${basePrime}`, `${Math.max(1, coef - 1)}√${basePrime}`, `${m + n + p}√${basePrime}`], rng),
          correct_answer: ansPlain,
          hints: [`Ubah setiap akar ke kelipatan √${basePrime}.`, `Keluarkan kuadrat sempurnanya: ${m}, ${n}, dan ${p}.`],
          standard_md: `$${m}\\sqrt{${basePrime}} + ${n}\\sqrt{${basePrime}} - ${p}\\sqrt{${basePrime}} = ${ans}$.`,
          trick_md: `**Jumlah Koefisien Akar Sejenis:** $(${m} + ${n} - ${p})\\sqrt{${basePrime}} = ${ans}$.`,
        });
      }
      const p1 = 2 + (k % 5);
      const p2 = 3 + (Math.floor(k / 5) % 5);
      const p3 = 1 + (Math.floor(k / 25) % 4);
      const base = 2 + (Math.floor(k / 100) % 3);
      const ansPow = p1 + p2 - p3;
      const ans = Math.pow(base, ansPow);
      return makeQ({
        body_md: isShort
          ? `Hitung nilai dari $\\frac{${base}^${p1} \\times ${base}^${p2}}{${base}^${p3}}$! *(Tulis angkanya saja)*`
          : `Hasil dari $\\frac{${base}^${p1} \\times ${base}^${p2}}{${base}^${p3}}$ adalah ...`,
        options: buildOptions(ans, [ans * base, Math.max(1, Math.round(ans / base)), base * ansPow], rng),
        correct_answer: ans,
        hints: [`Basis sama (${base}): kalikan berarti tambah pangkat, bagi berarti kurang pangkat.`],
        standard_md: `$$${base}^{${p1} + ${p2} - ${p3}} = ${base}^{${ansPow}} = ${ans}$$`,
        trick_md: `Hitung pangkatnya saja: $${p1}+${p2}-${p3} = ${ansPow} \\Rightarrow ${base}^{${ansPow}} = ${ans}$.`,
      });
    }

    case 's8_pythagoras': {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [7, 24, 25],
        [8, 15, 17],
        [9, 40, 41],
      ];
      const [pa, pb, pc] = triples[k % triples.length];
      const scale = 1 + (Math.floor(k / triples.length) % 15);
      const a = pa * scale;
      const b = pb * scale;
      const c = pc * scale;
      const askLeg = Math.floor(k / 75) % 2 === 1;
      const ans = askLeg ? b : c;
      return makeQ({
        body_md: isShort
          ? askLeg
            ? `Tangga sepanjang $${c}\\text{ m}$ bersandar pada tembok dengan jarak alas $${a}\\text{ m}$. Tinggi ujung atas tangga adalah ... meter. *(Tulis angkanya saja)*`
            : `Segitiga siku-siku memiliki sisi siku-siku $${a}\\text{ cm}$ dan $${b}\\text{ cm}$. Panjang sisi miringnya adalah ... cm. *(Tulis angkanya saja)*`
          : askLeg
          ? `Tangga $${c}\\text{ m}$ bersandar pada tembok dengan jarak bawah $${a}\\text{ m}$. Tinggi ujung atas tangga adalah ...`
          : `Panjang hipotenusa segitiga siku-siku bersisi $${a}\\text{ cm}$ dan $${b}\\text{ cm}$ adalah ...`,
        options: isShort ? null : buildOptions(`${ans} ${askLeg ? 'm' : 'cm'}`, [`${ans + 2} ${askLeg ? 'm' : 'cm'}`, `${Math.max(2, ans - 2)} ${askLeg ? 'm' : 'cm'}`, `${a + b} ${askLeg ? 'm' : 'cm'}`], rng),
        correct_answer: isShort ? ans : `${ans} ${askLeg ? 'm' : 'cm'}`,
        hints: [`Bagi sisi yang diketahui dengan ${scale} untuk mencocokkan triple (${pa}, ${pb}, ${pc}).`],
        standard_md: askLeg
          ? `$$t = \\sqrt{${c}^2 - ${a}^2} = ${b}\\text{ m}$$`
          : `$$c = \\sqrt{${a}^2 + ${b}^2} = ${c}\\text{ cm}$$`,
        trick_md: `**Skala Triple $${scale}\\times(${pa}, ${pb}, ${pc})$:** langsung dapat $${ans}$.`,
      });
    }

    case 's8_garis_lurus': {
      const a = 2 + (k % 7);
      const b = 1 + (Math.floor(k / 7) % 6);
      const c = 5 + (Math.floor(k / 42) % 20);
      const askPerp = k % 2 === 1;
      const ans = askPerp ? formatFrac(b, a) : formatFrac(-a, b);
      return makeQ({
        question_type: 'mcq',
        body_md: askPerp
          ? `Gradien garis yang **tegak lurus** dengan garis $${a}x + ${b}y - ${c} = 0$ adalah ...`
          : `Gradien dari garis lurus dengan persamaan $${a}x + ${b}y - ${c} = 0$ adalah ...`,
        options: buildOptions(ans, [
          askPerp ? formatFrac(-a, b) : formatFrac(b, a),
          formatFrac(a, b),
          formatFrac(-b, a),
        ], rng),
        correct_answer: ans,
        hints: [`Gradien garis Ax + By + C = 0 adalah m = -A/B = -${a}/${b}.`, askPerp ? 'Garis tegak lurus memenuhi m1 · m2 = -1 (balik pecahan dan balik tanda).' : 'Pastikan x dan y di ruas yang sama.'],
        standard_md: `Ubah ke bentuk $y = mx + c$: $m_1 = ${formatFrac(-a, b)}$${askPerp ? `, sehingga $m_2 = -\\frac{1}{m_1} = ${ans}$` : ''}.`,
        trick_md: `**Trik $m = -\\frac{A}{B}$:** $m_1 = ${formatFrac(-a, b)}$${askPerp ? ` $\\xrightarrow{\\text{tegak lurus}}$ balik & ubah tanda $\\Rightarrow ${ans}$` : ''}.`,
      });
    }

    case 's8_relasi_fungsi': {
      const a = 2 + (k % 6);
      const b = -5 + (Math.floor(k / 6) % 11);
      const p = 1 + (Math.floor(k / 66) % 3);
      const q = p + 2 + (Math.floor(k / 198) % 3);
      const fp = a * p + b;
      const fq = a * q + b;
      const xTarget = q + 2;
      const ans = a * xTarget + b;
      return makeQ({
        body_md: isShort
          ? `Diketahui fungsi linear $f(x) = ax + b$ dengan $f(${p}) = ${fp}$ dan $f(${q}) = ${fq}$. Berapakah nilai $f(${xTarget})$? *(Tulis angkanya saja)*`
          : `Fungsi linear $f(x) = ax + b$ memenuhi $f(${p}) = ${fp}$ dan $f(${q}) = ${fq}$. Nilai $f(${xTarget})$ adalah ...`,
        options: buildOptions(ans, [ans + a, ans - a, ans + 2], rng),
        correct_answer: ans,
        hints: [`Hitung a = (f(${q}) - f(${p})) / (${q} - ${p}) = ${a}.`, `Lalu tentukan b = ${b} dan substitusi x = ${xTarget}.`],
        standard_md: `Eliminasi $f(${q}) - f(${p})$ memberi $a = ${a}$ dan $b = ${b}$, sehingga $f(${xTarget}) = ${ans}$.`,
        trick_md: `**Trik Gradien Fungsi:** $a = \\frac{${fq} - (${fp})}{${q} - ${p}} = ${a}$, lompat $${xTarget - q}$ langkah dari $f(${q})$: $${fq} + ${xTarget - q}(${a}) = ${ans}$.`,
      });
    }

    case 's8_spldv': {
      const a = 2 + (k % 5);
      const b = a + 1 + (Math.floor(k / 5) % 4);
      const sumXY = 4 + (Math.floor(k / 20) % 15);
      const xVal = 1 + (k % Math.max(2, sumXY - 1));
      const yVal = sumXY - xVal;
      const p = a * xVal + b * yVal;
      const q = b * xVal + a * yVal;
      return makeQ({
        body_md: isShort
          ? `Diketahui sistem persamaan $${a}x + ${b}y = ${p}$ dan $${b}x + ${a}y = ${q}$. Berapakah nilai $x + y$? *(Tulis angkanya saja)*`
          : `Jika $${a}x + ${b}y = ${p}$ dan $${b}x + ${a}y = ${q}$, maka nilai $x + y$ adalah ...`,
        options: buildOptions(sumXY, [sumXY + 2, Math.max(1, sumXY - 2), p + q], rng),
        correct_answer: sumXY,
        hints: [`Koefisien x dan y saling tertukar — langsung jumlahkan kedua persamaan!`, `(${a} + ${b})(x + y) = ${p + q}.`],
        standard_md: `Dengan eliminasi diperoleh $x = ${xVal}$ dan $y = ${yVal}$, jadi $x + y = ${sumXY}$.`,
        trick_md: `**Jumlahkan Simetris:** $(${a} + ${b})(x + y) = ${p + q} \\Rightarrow x + y = \\frac{${p + q}}{${a + b}} = ${sumXY}$.`,
      });
    }

    case 's8_stat_peluang': {
      const n = 5 + (k % 10);
      const avgOld = 70 + (Math.floor(k / 10) % 15);
      const avgNew = avgOld + 1 + (k % 3);
      const newScore = (n + 1) * avgNew - n * avgOld;
      return makeQ({
        body_md: isShort
          ? `Nilai rata-rata ulangan matematika $${n}$ siswa adalah $${avgOld}$. Setelah $1$ siswa ikut susulan, rata-ratanya menjadi $${avgNew}$. Berapa nilai siswa susulan tersebut? *(Tulis angkanya saja)*`
          : `Rata-rata $${n}$ siswa adalah $${avgOld}$. Jika ditambah $1$ siswa rata-ratanya menjadi $${avgNew}$, nilai siswa tambahan tersebut adalah ...`,
        options: buildOptions(newScore, [newScore + 2, newScore - 2, avgNew], rng),
        correct_answer: newScore,
        hints: [`Total baru = (${n} + 1) × ${avgNew}.`, `Kurangi total baru dengan total lama (${n} × ${avgOld}).`],
        standard_md: `$x_{\\text{baru}} = (${n + 1} \\times ${avgNew}) - (${n} \\times ${avgOld}) = ${(n + 1) * avgNew} - ${n * avgOld} = ${newScore}$.`,
        trick_md: `**Selisih Naik Rata-Rata:** nilai baru $= ${avgNew} + ${n}(${avgNew - avgOld}) = ${newScore}$.`,
      });
    }

    case 's9_spldv_lanjut': {
      // a/x + b/y = p and c/x - b/y = q => u = 1/x, v = 1/y
      const x = 2 + (k % 5);
      const y = 2 + (Math.floor(k / 5) % 6);
      const m1 = 1 + (Math.floor(k / 30) % 3);
      const m2 = 1 + (Math.floor(k / 90) % 3);
      const a = m1 * x;
      const b = m2 * y;
      const c = (m1 + 1) * x;
      const rhs1 = m1 + m2;
      const rhs2 = m1 + 1 - m2;
      return makeQ({
        body_md: isShort
          ? `Diketahui $\\frac{${a}}{x} + \\frac{${b}}{y} = ${rhs1}$ dan $\\frac{${c}}{x} - \\frac{${b}}{y} = ${rhs2}$. Berapakah nilai $x + y$? *(Tulis angkanya saja)*`
          : `Penyelesaian nilai $x + y$ dari $\\frac{${a}}{x} + \\frac{${b}}{y} = ${rhs1}$ dan $\\frac{${c}}{x} - \\frac{${b}}{y} = ${rhs2}$ adalah ...`,
        options: buildOptions(x + y, [x + y + 2, Math.max(2, x + y - 2), x * y], rng),
        correct_answer: x + y,
        hints: [`Misalkan u = 1/x dan v = 1/y.`, `Langsung jumlahkan kedua persamaan untuk mengeliminasi v.`],
        standard_md: `Misalkan $u = \\frac{1}{x}, v = \\frac{1}{y}$, jumlahkan kedua persamaan: $${a + c}u = ${rhs1 + rhs2} \\Rightarrow x = ${x}, y = ${y} \\Rightarrow x + y = ${x + y}$.`,
        trick_md: `**Eliminasi Pecahan Langsung:** Tambah atas-bawah $\\Rightarrow \\frac{${a + c}}{x} = ${rhs1 + rhs2} \\Rightarrow x = ${x}$, lalu $y = ${y} \\Rightarrow ${x + y}$.`,
      });
    }

    case 's9_bangun_ruang': {
      const m = 1 + (k % 5);
      const r = 7 * m;
      const h = 6 + 3 * (Math.floor(k / 5) % 8);
      const isCone = Math.floor(k / 40) % 2 === 1;
      const baseArea = 154 * m * m;
      const vol = isCone ? (baseArea * h) / 3 : baseArea * h;
      return makeQ({
        body_md: isShort
          ? `Sebuah **${isCone ? 'kerucut' : 'tabung'}** berjari-jari $${r}\\text{ cm}$ dan tinggi $${h}\\text{ cm}$ ($\\pi = \\frac{22}{7}$). Berapa $\\text{cm}^3$ volumenya? *(Tulis angkanya saja)*`
          : `Volume **${isCone ? 'kerucut' : 'tabung'}** dengan $r = ${r}\\text{ cm}$ dan $t = ${h}\\text{ cm}$ ($\\pi = \\frac{22}{7}$) adalah ...`,
        options: isShort ? null : buildOptions(`${vol} cm³`, [`${isCone ? vol * 3 : Math.round(vol / 3)} cm³`, `${vol + 154} cm³`, `${Math.max(100, vol - 154)} cm³`], rng),
        correct_answer: isShort ? vol : `${vol} cm³`,
        hints: [`Luas alas = πr² = ${baseArea} cm².`, isCone ? 'Kalikan 1/3 untuk volume kerucut.' : 'Kalikan luas alas dengan tinggi.'],
        standard_md: isCone
          ? `$$V = \\frac{1}{3} \\cdot \\frac{22}{7} \\cdot ${r}^2 \\cdot ${h} = ${vol}\\text{ cm}^3$$`
          : `$$V = \\frac{22}{7} \\cdot ${r}^2 \\cdot ${h} = ${vol}\\text{ cm}^3$$`,
        trick_md: `Alas $r = ${m}\\times 7 \\rightarrow 154(${m}^2) = ${baseArea}$, kalikan tinggi${isCone ? ' lalu $\\div 3$' : ''} $= ${vol}\\text{ cm}^3$.`,
      });
    }

    case 's9_transformasi': {
      const x = -7 + (k % 15);
      const y = -6 + (Math.floor(k / 15) % 13);
      const mode = Math.floor(k / 195) % 3;
      if (mode === 0) {
        const ans = `(${-y}, ${x})`;
        return makeQ({
          question_type: 'mcq',
          body_md: `Titik $P(${x}, ${y})$ dirotasikan sebesar $+90^\\circ$ (berlawanan arah jarum jam) terhadap pusat $O(0, 0)$. Bayangannya adalah ...`,
          options: buildOptions(ans, [`(${y}, ${-x})`, `(${-x}, ${-y})`, `(${y}, ${x})`], rng),
          correct_answer: ans,
          hints: ['Rotasi +90° pusat O(0,0): (x, y) -> (-y, x).'],
          standard_md: `Dengan rumus rotasi $90^\\circ$ positif terhadap $(0,0)$ diperoleh $P' = ${ans}$.`,
          trick_md: `**Tukar & Negatifkan Depan:** $(${x}, ${y}) \\rightarrow ${ans}$.`,
        });
      }
      if (mode === 1) {
        const ans = `(${y}, ${-x})`;
        return makeQ({
          question_type: 'mcq',
          body_md: `Titik $Q(${x}, ${y})$ dirotasikan $-90^\\circ$ (searah jarum jam) terhadap pusat $O(0, 0)$. Koordinat bayangannya adalah ...`,
          options: buildOptions(ans, [`(${-y}, ${x})`, `(${-x}, ${-y})`, `(${x}, ${-y})`], rng),
          correct_answer: ans,
          hints: ['Rotasi -90° pusat O(0,0): (x, y) -> (y, -x).'],
          standard_md: `Rotasi $-90^\\circ$ memetakan $(x, y) \\rightarrow (y, -x) = ${ans}$.`,
          trick_md: `**Tukar & Negatifkan Belakang:** $(${x}, ${y}) \\rightarrow ${ans}$.`,
        });
      }
      const scale = 2 + (k % 4);
      const ans = `(${x * scale}, ${y * scale})`;
      return makeQ({
        question_type: 'mcq',
        body_md: `Titik $R(${x}, ${y})$ didilatasikan dengan faktor skala $k = ${scale}$ terhadap pusat $O(0, 0)$. Bayangannya adalah ...`,
        options: buildOptions(ans, [`(${x + scale}, ${y + scale})`, `(${-x * scale}, ${-y * scale})`, `(${x * scale}, ${y})`], rng),
        correct_answer: ans,
        hints: [`Kalikan kedua koordinat dengan ${scale}.`],
        standard_md: `$(${scale} \\cdot (${x}), ${scale} \\cdot (${y})) = ${ans}$.`,
        trick_md: `Kalikan langsung $k = ${scale}$ ke masing-masing komponen $\\Rightarrow ${ans}$.`,
      });
    }

    case 's9_peluang_fh': {
      // Two dice sum S in 2..12 -> ways = 6 - |S - 7|
      const s = 2 + (k % 11);
      const ways = 6 - Math.abs(s - 7);
      const mult = 2 + (Math.floor(k / 11) % 25);
      const trials = 36 * mult;
      const fh = ways * mult;
      return makeQ({
        body_md: isShort
          ? `Dua buah dadu seimbang dilempar bersamaan sebanyak $${trials}$ kali. Berapa **frekuensi harapan** munculnya mata dadu berjumlah $${s}$? *(Tulis angkanya saja)*`
          : `Pada pelemparan dua dadu sebanyak $${trials}$ kali, frekuensi harapan muncul jumlah mata dadu $${s}$ adalah ...`,
        options: buildOptions(fh, [fh + mult, Math.max(1, fh - mult), ways], rng),
        correct_answer: fh,
        hints: [`Jumlah cara mendapat jumlah ${s} pada 2 dadu adalah ${ways} dari 36.`, `Fh = (${ways}/36) × ${trials}.`],
        standard_md: `$$P = \\frac{${ways}}{36} \\Rightarrow F_h = \\frac{${ways}}{36} \\times ${trials} = ${fh}$$`,
        trick_md: `**Segitiga Jumlah 2 Dadu:** banyak cara jumlah $${s}$ adalah $6 - |${s} - 7| = ${ways} \\Rightarrow ${ways} \\times ${mult} = ${fh}$.`,
      });
    }

    case 's9_kuadrat': {
      if (k % 2 === 0) {
        // Metode Geser ax^2 + bx + c = 0
        const a = 2 + (k % 4);
        const r1 = -5 + (Math.floor(k / 4) % 9);
        const num2 = 1 + (Math.floor(k / 36) % (a - 1));
        const sign2 = k % 4 === 0 ? 1 : -1;
        const b = -(a * r1 + sign2 * num2);
        const c = r1 * sign2 * num2;
        const r2Frac = formatFrac(sign2 * num2, a);
        const sorted = r1 < (sign2 * num2) / a ? `{${r1}, ${r2Frac}}` : `{${r2Frac}, ${r1}}`;
        const bStr = b === 0 ? '' : b > 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`;
        const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
        return makeQ({
          question_type: 'mcq',
          body_md: `Himpunan penyelesaian persamaan kuadrat $${a}x^2 ${bStr} ${cStr} = 0$ adalah ...`,
          options: buildOptions(sorted, [
            `{${-r1}, ${formatFrac(-sign2 * num2, a)}}`,
            `{${r1 + 1}, ${r2Frac}}`,
            `{${r1}, ${formatFrac(sign2 * num2, a + 1)}}`,
          ], rng),
          correct_answer: sorted,
          hints: [`Kalikan a × c = ${a * c}, cari dua angka berjumlah ${b}, lalu bagi ${a} dan balik tanda.`],
          standard_md: `Dengan Rumus ABC diperoleh akar $${r1}$ dan $${r2Frac}$.`,
          trick_md: `**Metode Geser:** cari $p+q=${b}$ dan $pq=${a * c}$, bagi $${a}$ lalu balik tanda $\\Rightarrow ${sorted}$.`,
        });
      }
      const s = 4 + (k % 12);
      const p = 1 + (Math.floor(k / 12) % Math.floor((s * s - 1) / 4));
      const ans = s * s - 2 * p;
      return makeQ({
        body_md: isShort
          ? `Jika $x_1$ dan $x_2$ adalah akar-akar $x^2 - ${s}x + ${p} = 0$, berapakah nilai $x_1^2 + x_2^2$? *(Tulis angkanya saja)*`
          : `Jika $x_1, x_2$ akar $x^2 - ${s}x + ${p} = 0$, maka nilai $x_1^2 + x_2^2$ adalah ...`,
        options: buildOptions(ans, [s * s, ans + 2 * p, Math.max(1, ans - 4)], rng),
        correct_answer: ans,
        hints: [`Vieta: x1 + x2 = ${s} dan x1·x2 = ${p}.`, `x1^2 + x2^2 = (x1 + x2)^2 - 2(x1·x2).`],
        standard_md: `Dari akar ABC diperoleh jumlah kuadrat $= ${ans}$.`,
        trick_md: `**Vieta:** $(${s})^2 - 2(${p}) = ${ans}$.`,
      });
    }

    case 'a10_eks_log': {
      if (k % 2 === 0) {
        const b = 2 + (k % 4);
        const p = 2 + (Math.floor(k / 4) % 4);
        const q = 1 + (Math.floor(k / 16) % 4);
        const r = 1 + (Math.floor(k / 64) % 3);
        const ans = p + q - r;
        return makeQ({
          body_md: isShort
            ? `Hitung nilai dari $ {}^${b}\\log ${Math.pow(b, p)} + {}^${b}\\log ${Math.pow(b, q)} - {}^${b}\\log ${Math.pow(b, r)}$! *(Tulis angkanya saja)*`
            : `Nilai dari $ {}^${b}\\log ${Math.pow(b, p)} + {}^${b}\\log ${Math.pow(b, q)} - {}^${b}\\log ${Math.pow(b, r)}$ adalah ...`,
          options: buildOptions(ans, [ans + 1, ans - 1, p + q + r], rng),
          correct_answer: ans,
          hints: [`Gabungkan numerus pada basis ${b}: (${Math.pow(b, p)} × ${Math.pow(b, q)}) / ${Math.pow(b, r)}.`],
          standard_md: `$${p} + ${q} - ${r} = ${ans}$.`,
          trick_md: `Gabungkan numerus $\\Rightarrow {}^${b}\\log(${b}^{${ans}}) = ${ans}$.`,
        });
      }
      const m = 2 + (k % 3);
      const n = 2 + (Math.floor(k / 3) % 5);
      const p = 2 + (Math.floor(k / 15) % 4);
      const q = 2 + (Math.floor(k / 60) % 5);
      const ans = formatFrac(n * p + q * m, m * p);
      return makeQ({
        question_type: 'mcq',
        body_md: `Nilai dari $ {}^{${Math.pow(2, m)}}\\log ${Math.pow(2, n)} + {}^{${Math.pow(3, p)}}\\log ${Math.pow(3, q)}$ adalah ...`,
        options: buildOptions(ans, [formatFrac(n + q, m + p), formatFrac(n * p - q * m, m * p), formatFrac(n * p + q * m + 1, m * p)], rng),
        correct_answer: ans,
        hints: [`Lompat pangkat: (a^m)log(a^n) = n/m.`],
        standard_md: `$$\\frac{${n}}{${m}} + \\frac{${q}}{${p}} = ${ans}$$`,
        trick_md: `**Lompat Pangkat + Kupu-Kupu:** $\\frac{${n}}{${m}} + \\frac{${q}}{${p}} = ${ans}$.`,
      });
    }

    case 'a10_baris_deret': {
      if (k % 2 === 0) {
        const a = 3 + (k % 12);
        const b = 2 + (Math.floor(k / 12) % 7);
        const p = 2 + (Math.floor(k / 84) % 4);
        const q = p + 3 + (k % 4);
        const target = q + 4;
        const up = a + (p - 1) * b;
        const uq = a + (q - 1) * b;
        const ans = a + (target - 1) * b;
        return makeQ({
          body_md: isShort
            ? `Diketahui barisan aritmetika dengan $U_${p} = ${up}$ dan $U_${q} = ${uq}$. Berapakah nilai $U_{${target}}$? *(Tulis angkanya saja)*`
            : `Pada barisan aritmetika, $U_${p} = ${up}$ dan $U_${q} = ${uq}$. Nilai suku ke-$${target}$ ($U_{${target}}$) adalah ...`,
          options: buildOptions(ans, [ans + b, ans - b, ans + 2], rng),
          correct_answer: ans,
          hints: [`Cari beda b = (U_${q} - U_${p}) / (${q} - ${p}) = ${b}.`, `Lalu lompat ${target - q} langkah dari U_${q}.`],
          standard_md: `Eliminasi $a + ${q - 1}b = ${uq}$ dan $a + ${p - 1}b = ${up}$ memberi $b=${b}, a=${a} \\Rightarrow U_{${target}} = ${ans}$.`,
          trick_md: `**Selisih Suku:** $b = \\frac{${uq}-${up}}{${q}-${p}} = ${b}$, lalu $U_{${target}} = ${uq} + ${target - q}(${b}) = ${ans}$.`,
        });
      }
      // Ball bounce infinite series: height h * (q + p) / (q - p)
      const ratios = [
        [1, 2],
        [1, 3],
        [2, 3],
        [1, 4],
        [3, 4],
        [2, 5],
        [3, 5],
      ];
      const [rp, rq] = ratios[k % ratios.length];
      const m = 2 + (Math.floor(k / ratios.length) % 15);
      const h = (rq - rp) * m;
      const ans = (rq + rp) * m;
      return makeQ({
        body_md: isShort
          ? `Sebuah bola dijatuhkan dari ketinggian $${h}\\text{ m}$ dan memantul kembali $\\frac{${rp}}{${rq}}$ dari tinggi sebelumnya hingga berhenti. Berapa meter **panjang seluruh lintasan** bola? *(Tulis angkanya saja)*`
          : `Bola dijatuhkan dari ketinggian $${h}\\text{ m}$ dengan koefisien pantul $\\frac{${rp}}{${rq}}$. Panjang seluruh lintasan bola sampai berhenti adalah ...`,
        options: isShort ? null : buildOptions(`${ans} m`, [`${h * rq} m`, `${ans + h} m`, `${Math.max(4, ans - m)} m`], rng),
        correct_answer: isShort ? ans : `${ans} m`,
        hints: [`Lintasan = tinggi jatuh awal + 2 × deret pantulan naik.`, `Gunakan rumus kilat h × (q + p) / (q - p).`],
        standard_md: `$${h} + 2\\left(\\frac{${h}\\cdot\\frac{${rp}}{${rq}}}{1 - \\frac{${rp}}{${rq}}}\\right) = ${ans}\\text{ m}$.`,
        trick_md: `**Trik Bola Memantul:** $L = ${h} \\times \\frac{${rq} + ${rp}}{${rq} - ${rp}} = ${ans}\\text{ m}$.`,
      });
    }

    case 'a10_vektor': {
      const u1 = 1 + (k % 6);
      const u2 = 2 + (Math.floor(k / 6) % 5);
      const v2 = -(u1 * (1 + (Math.floor(k / 30) % 4)));
      const pAns = -(u2 * v2) / u1; // u1*p + u2*v2 = 0 -> exact integer!
      return makeQ({
        body_md: isShort
          ? `Diketahui vektor $\\vec{u} = (${u1}, ${u2})$ dan $\\vec{v} = (p, ${v2})$ saling **tegak lurus**. Berapakah nilai $p$? *(Tulis angkanya saja)*`
          : `Jika $\\vec{u} = (${u1}, ${u2})$ tegak lurus terhadap $\\vec{v} = (p, ${v2})$, maka nilai $p$ adalah ...`,
        options: buildOptions(pAns, [-pAns, pAns + 2, pAns - 2], rng),
        correct_answer: pAns,
        hints: [`Syarat dua vektor tegak lurus adalah u · v = 0.`, `${u1}p + (${u2})(${v2}) = 0.`],
        standard_md: `$$\\vec{u}\\cdot\\vec{v} = ${u1}p + ${u2 * v2} = 0 \\Rightarrow p = ${pAns}$$`,
        trick_md: `**Dot Product = 0:** langsung $p = -\\frac{${u2}\\cdot(${v2})}{${u1}} = ${pAns}$.`,
      });
    }

    case 'a10_trig_dasar': {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [7, 24, 25],
        [8, 15, 17],
      ];
      const [a, b, c] = triples[k % triples.length];
      const askCos = Math.floor(k / 4) % 2 === 0;
      const ans = askCos ? formatFrac(b, c) : formatFrac(a, b);
      return makeQ({
        question_type: 'mcq',
        body_md: `Pada segitiga siku-siku dengan sudut lancip $\\alpha$, diketahui $\\sin\\alpha = \\frac{${a}}{${c}}$. Nilai **$${askCos ? '\\cos\\alpha' : '\\tan\\alpha'}$** adalah ...`,
        options: buildOptions(ans, [formatFrac(a, c), formatFrac(b, a), formatFrac(c, b)], rng),
        correct_answer: ans,
        hints: [`Depan = ${a}, Miring = ${c}.`, `Dengan Triple Pythagoras (${a}, ${b}, ${c}), sisi Samping = ${b}.`],
        standard_md: `Samping $= \\sqrt{${c}^2 - ${a}^2} = ${b}$, sehingga $${askCos ? `\\cos\\alpha = \\frac{${b}}{${c}}` : `\\tan\\alpha = \\frac{${a}}{${b}}`}$.`,
        trick_md: `**Triple (${a}, ${b}, ${c}):** sisi ketiga langsung $${b} \\Rightarrow$ **${ans}**.`,
      });
    }

    case 'a10_spltv': {
      const x = 1 + (k % 7);
      const y = 2 + (Math.floor(k / 7) % 7);
      const z = 3 + (Math.floor(k / 49) % 7);
      const a = x + y;
      const b = y + z;
      const c = x + z;
      const sum = x + y + z;
      return makeQ({
        body_md: isShort
          ? `Diketahui $x + y = ${a}$, $y + z = ${b}$, dan $x + z = ${c}$. Berapakah nilai $x + y + z$? *(Tulis angkanya saja)*`
          : `Jika $x + y = ${a}$, $y + z = ${b}$, dan $x + z = ${c}$, maka nilai $x + y + z$ adalah ...`,
        options: buildOptions(sum, [sum + 2, Math.max(2, sum - 2), a + b + c], rng),
        correct_answer: sum,
        hints: [`Jumlahkan ketiga persamaan: 2(x + y + z) = ${a + b + c}.`],
        standard_md: `Dengan substitusi berurutan didapat $x=${x}, y=${y}, z=${z} \\Rightarrow x+y+z = ${sum}$.`,
        trick_md: `**Jumlah Siklik:** $x + y + z = \\frac{${a} + ${b} + ${c}}{2} = ${sum}$.`,
      });
    }

    case 'a10_fungsi_kuadrat': {
      const a = 1 + (k % 4);
      const xp = -4 + (Math.floor(k / 4) % 9);
      const yp = -6 + (Math.floor(k / 36) % 13);
      const x1 = xp + 1;
      const y1 = a * (x1 - xp) * (x1 - xp) + yp;
      const xTarget = xp + 2;
      const ans = a * (xTarget - xp) * (xTarget - xp) + yp;
      return makeQ({
        body_md: isShort
          ? `Grafik fungsi kuadrat memiliki titik puncak $(${xp}, ${yp})$ dan melalui titik $(${x1}, ${y1})$. Berapakah nilai $f(${xTarget})$? *(Tulis angkanya saja)*`
          : `Fungsi kuadrat berpuncak di $(${xp}, ${yp})$ melalui $(${x1}, ${y1})$. Nilai $f(${xTarget})$ adalah ...`,
        options: buildOptions(ans, [ans + a, ans - a, ans + 4], rng),
        correct_answer: ans,
        hints: [`Gunakan bentuk verteks f(x) = a(x - ${xp})^2 + (${yp}).`, `Substitusi (${x1}, ${y1}) memberi a = ${a}.`],
        standard_md: `Dari $f(x) = a(x - (${xp}))^2 + (${yp})$ diperoleh $a = ${a}$, sehingga $f(${xTarget}) = ${ans}$.`,
        trick_md: `**Bentuk Verteks:** jarak $x$ dari puncak naik $2\\times$ ($1 \\to 2$), maka perubahan $y$ naik $4\\times$: $${yp} + 4(${y1 - yp}) = ${ans}$.`,
      });
    }

    case 'a10_stat_peluang': {
      const p1Num = 1 + (k % 3);
      const p1Den = 4 + (k % 3);
      const p2Num = 1 + (Math.floor(k / 3) % 3);
      const p2Den = 5;
      // P(at least one) = 1 - (1 - p1)(1 - p2)
      const q1Num = p1Den - p1Num;
      const q2Num = p2Den - p2Num;
      const ans = formatFrac(p1Den * p2Den - q1Num * q2Num, p1Den * p2Den);
      return makeQ({
        question_type: 'mcq',
        body_md: `Peluang Andi lulus tes adalah $\\frac{${p1Num}}{${p1Den}}$ dan peluang Budi lulus adalah $\\frac{${p2Num}}{${p2Den}}$ (saling bebas). Peluang **minimal satu** dari mereka lulus adalah ...`,
        options: buildOptions(ans, [
          formatFrac(q1Num * q2Num, p1Den * p2Den),
          formatFrac(p1Num * p2Num, p1Den * p2Den),
          formatFrac(p1Num * p2Den + p2Num * p1Den, p1Den * p2Den),
        ], rng),
        correct_answer: ans,
        hints: [`Gunakan komplemen: 1 - P(keduanya gagal).`],
        standard_md: `Jumlahkan peluang tepat satu lulus dan keduanya lulus $\\Rightarrow ${ans}$.`,
        trick_md: `**Komplemen "Minimal Satu":** $1 - \\left(\\frac{${q1Num}}{${p1Den}} \\cdot \\frac{${q2Num}}{${p2Den}}\\right) = ${ans}$.`,
      });
    }

    case 'a11_komposisi_invers': {
      const a = 2 + (k % 5);
      const b = 1 + (Math.floor(k / 5) % 6);
      const c = 1 + (Math.floor(k / 30) % 3);
      const d = 2 + (Math.floor(k / 90) % 5);
      const xIn = 1 + (k % 4);
      // f(x) = (ax + b)/(cx + d) => f(xIn) = num/den -> find f^{-1}(num/den) or integer k
      const val = a * xIn + b;
      const den = c * xIn + d;
      if (val % den === 0) {
        const kInt = val / den;
        return makeQ({
          body_md: isShort
            ? `Diketahui $f(x) = \\frac{${a}x + ${b}}{${c === 1 ? '' : c}x + ${d}}$. Berapakah nilai $f^{-1}(${kInt})$? *(Tulis angkanya saja)*`
            : `Jika $f(x) = \\frac{${a}x + ${b}}{${c === 1 ? '' : c}x + ${d}}$, maka nilai $f^{-1}(${kInt})$ adalah ...`,
          options: buildOptions(xIn, [xIn + 1, xIn - 1, kInt], rng),
          correct_answer: xIn,
          hints: [`Untuk mencari f^(-1)(${kInt}), langsung pecahkan f(x) = ${kInt}!`],
          standard_md: `Cari invers $f^{-1}(x) = \\frac{-${d}x + ${b}}{${c === 1 ? '' : c}x - ${a}}$ lalu substitusi $x = ${kInt} \\Rightarrow ${xIn}$.`,
          trick_md: `**Invers Angka:** pecahkan $\\frac{${a}x + ${b}}{${c === 1 ? '' : c}x + ${d}} = ${kInt} \\Rightarrow x = ${xIn}$.`,
        });
      }
      const invStr = `(${-d}x + ${b})/(${c === 1 ? '' : c}x - ${a})`;
      return makeQ({
        question_type: 'mcq',
        body_md: `Invers dari fungsi $f(x) = \\frac{${a}x + ${b}}{${c === 1 ? '' : c}x + ${d}}$ adalah ...`,
        options: buildOptions(invStr, [
          `(${d}x + ${b})/(${c === 1 ? '' : c}x - ${a})`,
          `(${-d}x - ${b})/(${c === 1 ? '' : c}x + ${a})`,
          `(${a}x - ${b})/(${c === 1 ? '' : c}x + ${d})`,
        ], rng),
        correct_answer: invStr,
        hints: [`Tukar posisi ${a} dan ${d}, lalu beri tanda negatif.`],
        standard_md: `Misalkan $y = f(x)$, selesaikan untuk $x$ dalam $y \\Rightarrow f^{-1}(x) = ${invStr}$.`,
        trick_md: `**Tukar Diagonal + Negatif:** $a\\leftrightarrow d$ menjadi $${invStr}$.`,
      });
    }

    case 'a11_lingkaran': {
      // GSPL with triples: l^2 + (R - r)^2 = d^2
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ];
      const [pa, pb, pc] = triples[k % triples.length];
      const s = 1 + (Math.floor(k / triples.length) % 6);
      const diffR = pa * s;
      const rSmall = 2 + (Math.floor(k / 24) % 6);
      const rBig = rSmall + diffR;
      const d = pc * s;
      const gspl = pb * s;
      return makeQ({
        body_md: isShort
          ? `Jarak pusat dua lingkaran berjari-jari $${rBig}\\text{ cm}$ dan $${rSmall}\\text{ cm}$ adalah $${d}\\text{ cm}$. Berapa cm panjang **garis singgung persekutuan luar** keduanya? *(Tulis angkanya saja)*`
          : `Panjang garis singgung persekutuan luar dua lingkaran dengan $R = ${rBig}\\text{ cm}$, $r = ${rSmall}\\text{ cm}$, dan jarak pusat $${d}\\text{ cm}$ adalah ...`,
        options: isShort ? null : buildOptions(`${gspl} cm`, [`${gspl + 2} cm`, `${Math.max(2, gspl - 2)} cm`, `${d - diffR} cm`], rng),
        correct_answer: isShort ? gspl : `${gspl} cm`,
        hints: [`GSPL = √(d^2 - (R - r)^2).`, `R - r = ${diffR} dan d = ${d} membentuk triple (${pa}, ${pb}, ${pc}).`],
        standard_md: `$$l = \\sqrt{${d}^2 - (${rBig} - ${rSmall})^2} = \\sqrt{${d * d} - ${diffR * diffR}} = ${gspl}\\text{ cm}$$`,
        trick_md: `**Triple Pythagoras GSPL:** $(R-r, d) = ${s}\\times(${pa}, ${pc}) \\Rightarrow l = ${s} \\times ${pb} = ${gspl}\\text{ cm}$.`,
      });
    }

    case 'a11_bivariat': {
      const b = 1 + (k % 5);
      const xBar = 4 + (Math.floor(k / 5) % 12);
      const yBar = 10 + (Math.floor(k / 60) % 25);
      const a = yBar - b * xBar;
      const xPred = xBar + 3;
      const yPred = a + b * xPred;
      return makeQ({
        body_md: isShort
          ? `Garis regresi linear $\\hat{y} = a + ${b}x$ melalui titik rata-rata $(\\bar{x}, \\bar{y}) = (${xBar}, ${yBar})$. Berapakah nilai prediksi $\\hat{y}$ saat $x = ${xPred}$? *(Tulis angkanya saja)*`
          : `Persamaan regresi $\\hat{y} = a + ${b}x$ memiliki rata-rata $\\bar{x} = ${xBar}$ dan $\\bar{y} = ${yBar}$. Prediksi $\\hat{y}$ untuk $x = ${xPred}$ adalah ...`,
        options: buildOptions(yPred, [yPred + b, yPred - b, yBar], rng),
        correct_answer: yPred,
        hints: [`Setiap garis regresi pasti melewati (x̄, ȳ).`, `Dari (${xBar}, ${yBar}), kenaikan x sebesar ${xPred - xBar} menaikkan y sebesar ${xPred - xBar} × ${b}.`],
        standard_md: `Substitusi $(\\bar{x}, \\bar{y})$: $a = ${yBar} - ${b}(${xBar}) = ${a}$, lalu $\\hat{y}(${xPred}) = ${a} + ${b}(${xPred}) = ${yPred}$.`,
        trick_md: `**Lompat dari $(\\bar{x}, \\bar{y})$:** $\\hat{y} = ${yBar} + ${b}(${xPred} - ${xBar}) = ${yPred}$.`,
      });
    }

    case 'a11_kompleks': {
      if (k % 2 === 0) {
        const exp = 20 + (k % 150);
        const rem = exp % 4;
        const map = ['1', 'i', '-1', '-i'];
        const ans = map[rem];
        return makeQ({
          question_type: 'mcq',
          body_md: `Nilai paling sederhana dari $i^{${exp}}$ dengan $i = \\sqrt{-1}$ adalah ...`,
          options: ['1', 'i', '-1', '-i'],
          correct_answer: ans,
          hints: [`Bagi pangkat ${exp} dengan 4 dan ambil sisanya (${rem}).`],
          standard_md: `$$i^{${exp}} = (i^4)^{${Math.floor(exp / 4)}} \\cdot i^{${rem}} = 1 \\cdot i^{${rem}} = ${ans}$$`,
          trick_md: `**Siklus 4:** sisa pembagian $${exp} \\div 4$ adalah $${rem} \\Rightarrow$ **${ans}**.`,
        });
      }
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
      ];
      const [a1, b1, m1] = triples[k % triples.length];
      const [a2, b2, m2] = triples[(k + 1) % triples.length];
      const ans = m1 * m2;
      return makeQ({
        body_md: isShort
          ? `Jika $z_1 = ${a1} + ${b1}i$ dan $z_2 = ${a2} - ${b2}i$, berapakah nilai modulus $|z_1 \\cdot z_2|$? *(Tulis angkanya saja)*`
          : `Modulus hasil kali bilangan kompleks $(${a1} + ${b1}i)(${a2} - ${b2}i)$ adalah ...`,
        options: buildOptions(ans, [m1 + m2, ans + 5, Math.max(5, ans - 5)], rng),
        correct_answer: ans,
        hints: [`Gunakan sifat |z1 · z2| = |z1| · |z2|.`, `Modulus z1 = ${m1} dan modulus z2 = ${m2}.`],
        standard_md: `Kalikan kedua bilangan kompleks lalu hitung $\\sqrt{\\text{Re}^2 + \\text{Im}^2} = ${ans}$.`,
        trick_md: `**Hitung Modulus Dulu:** $|z_1| = ${m1}$, $|z_2| = ${m2} \\Rightarrow |z_1 z_2| = ${m1} \\times ${m2} = ${ans}$.`,
      });
    }

    case 'a11_polinomial': {
      // P(x) divided by (x - a) rem s1, by (x - b) rem s2 => S(x) = px + q
      const a = 1 + (k % 4);
      const b = -(1 + (Math.floor(k / 4) % 4));
      const p = -3 + (Math.floor(k / 16) % 7);
      const q = 2 + (Math.floor(k / 112) % 9);
      const s1 = p * a + q;
      const s2 = p * b + q;
      const pStr = p === 0 ? `${q}` : `${p === 1 ? '' : p === -1 ? '-' : p}x + ${q}`;
      return makeQ({
        question_type: 'mcq',
        body_md: `Suatu polinomial $P(x)$ jika dibagi $(x - ${a})$ bersisa $${s1}$ dan jika dibagi $(x + ${Math.abs(b)})$ bersisa $${s2}$. Sisa pembagian $P(x)$ oleh $(x - ${a})(x + ${Math.abs(b)})$ adalah ...`,
        options: buildOptions(pStr, [`${p + 1}x + ${q}`, `${p}x - ${q}`, `${p - 1}x + ${q + 2}`], rng),
        correct_answer: pStr,
        hints: [`Misalkan sisa S(x) = px + q.`, `p = (${s1} - (${s2})) / (${a} - (${b})) = ${p}.`],
        standard_md: `Selesaikan $S(${a}) = ${s1}$ dan $S(${b}) = ${s2}$ sehingga didapat $S(x) = ${pStr}$.`,
        trick_md: `**Gradien Sisa:** $p = \\frac{${s1} - (${s2})}{${a} - (${b})} = ${p}$, $q = ${s1} - (${p})(${a}) = ${q} \\Rightarrow ${pStr}$.`,
      });
    }

    case 'a11_matriks': {
      const a = 2 + (k % 5);
      const b = 1 + (Math.floor(k / 5) % 4);
      const c = 1 + (Math.floor(k / 20) % 3);
      const d = 3 + (Math.floor(k / 60) % 5);
      const detA = a * d - b * c;
      const e = 2 + (k % 4);
      const f = 1 + ((k + 1) % 3);
      const g = 1 + ((k + 2) % 3);
      const h = 4 + (k % 4);
      const detB = e * h - f * g;
      const ans = detA * detB;
      return makeQ({
        body_md: isShort
          ? `Diketahui matriks $A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$ dan $B = \\begin{pmatrix} ${e} & ${f} \\\\ ${g} & ${h} \\end{pmatrix}$. Berapakah nilai $\\det(AB)$? *(Tulis angkanya saja)*`
          : `Jika $A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$ dan $B = \\begin{pmatrix} ${e} & ${f} \\\\ ${g} & ${h} \\end{pmatrix}$, nilai $\\det(AB)$ adalah ...`,
        options: buildOptions(ans, [detA + detB, ans + 4, ans - 4], rng),
        correct_answer: ans,
        hints: [`Tidak perlu mengalikan matriks A dan B!`, `Gunakan sifat det(AB) = det(A) · det(B).`],
        standard_md: `Hitung perkalian matriks $AB$ lalu cari determinannya $= ${ans}$.`,
        trick_md: `**Sifat Determinan:** $\\det(A) = ${detA}$, $\\det(B) = ${detB} \\Rightarrow \\det(AB) = ${detA} \\cdot ${detB} = ${ans}$.`,
      });
    }

    case 'a11_trans_matriks': {
      const a = 2 + (k % 4);
      const b = 1 + (Math.floor(k / 4) % 3);
      const c = 1 + (Math.floor(k / 12) % 3);
      const d = 3 + (Math.floor(k / 36) % 4);
      const detM = Math.abs(a * d - b * c);
      const area = 4 + (Math.floor(k / 144) % 10);
      const ans = detM * area;
      return makeQ({
        body_md: isShort
          ? `Sebuah segitiga berluas $${area}\\text{ satuan}$ ditransformasikan oleh matriks $M = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$. Berapa luas bayangannya? *(Tulis angkanya saja)*`
          : `Luas bayangan bangun berluas $${area}$ oleh transformasi matriks $M = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$ adalah ...`,
        options: buildOptions(ans, [ans + area, Math.max(2, ans - area), detM + area], rng),
        correct_answer: ans,
        hints: [`Luas bayangan = |det(M)| × Luas awal.`, `det(M) = (${a}×${d}) - (${b}×${c}) = ${a * d - b * c}.`],
        standard_md: `Dengan determinan matriks transformasi, $L' = |${a * d - b * c}| \\times ${area} = ${ans}$.`,
        trick_md: `**Trik $|\\det(M)| \\times L$:** $${detM} \\times ${area} = ${ans}$.`,
      });
    }

    case 'a11_trig_identitas': {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ];
      const [pa, pb, pc] = triples[k % triples.length];
      const s = 1 + (Math.floor(k / triples.length) % 10);
      const a = pa * s;
      const b = pb * s;
      const maks = pc * s;
      const freq = 1 + (Math.floor(k / 40) % 4);
      return makeQ({
        body_md: isShort
          ? `Berapakah nilai **maksimum** dari fungsi $f(x) = ${a}\\cos(${freq === 1 ? '' : freq}x) + ${b}\\sin(${freq === 1 ? '' : freq}x)$? *(Tulis angkanya saja)*`
          : `Nilai maksimum dari $f(x) = ${a}\\cos(${freq === 1 ? '' : freq}x) + ${b}\\sin(${freq === 1 ? '' : freq}x)$ adalah ...`,
        options: buildOptions(maks, [a + b, Math.abs(b - a), maks + 2], rng),
        correct_answer: maks,
        hints: [`Gunakan rumus maksimum a cos(kx) + b sin(kx) = √(a^2 + b^2).`],
        standard_md: `Ubah ke $k\\cos(x - \\alpha)$ dengan $k = \\sqrt{${a}^2 + ${b}^2} = ${maks}$.`,
        trick_md: `**Triple Maksimum:** $\\sqrt{${a}^2 + ${b}^2} = ${s}\\times ${pc} = ${maks}$.`,
      });
    }

    case 'a12_trans_fungsi': {
      const a = 2 + (k % 5);
      const h = 1 + (Math.floor(k / 5) % 8);
      const v = 2 + (Math.floor(k / 40) % 9);
      const x0 = 1 + (Math.floor(k / 360) % 4);
      const y0 = 3 + (k % 6);
      // Point (x0, y0) on y = f(x) -> on y = a*f(x - h) + v => x' = x0 + h, y' = a*y0 + v
      const xNew = x0 + h;
      const yNew = a * y0 + v;
      const ans = `(${xNew}, ${yNew})`;
      return makeQ({
        question_type: 'mcq',
        body_md: `Titik $(${x0}, ${y0})$ terletak pada grafik $y = f(x)$. Bayangan titik tersebut pada grafik $y = ${a}f(x - ${h}) + ${v}$ adalah ...`,
        options: buildOptions(ans, [`(${x0 - h}, ${yNew})`, `(${xNew}, ${y0 + v})`, `(${xNew}, ${a * y0 - v})`], rng),
        correct_answer: ans,
        hints: [`Di dalam kurung (x - ${h}) menggeser ke kanan +${h}.`, `Di luar kurung mengali ${a} lalu menambah ${v} pada y.`],
        standard_md: `$x' = ${x0} + ${h} = ${xNew}$ dan $y' = ${a}(${y0}) + ${v} = ${yNew} \\Rightarrow ${ans}$.`,
        trick_md: `**Dalam Terbalik, Luar Normal:** $x' = ${x0} + ${h}$, $y' = ${a}(${y0}) + ${v} \\Rightarrow ${ans}$.`,
      });
    }

    case 'a12_busur_juring': {
      const r = 4 + 2 * (k % 12);
      const arc = 5 + (Math.floor(k / 12) % 25);
      const area = (arc * r) / 2;
      return makeQ({
        body_md: isShort
          ? `Sebuah juring lingkaran berjari-jari $${r}\\text{ cm}$ memiliki panjang busur $${arc}\\text{ cm}$. Berapa $\\text{cm}^2$ luas juring tersebut? *(Tulis angkanya saja)*`
          : `Luas juring lingkaran dengan jari-jari $${r}\\text{ cm}$ dan panjang busur $${arc}\\text{ cm}$ adalah ...`,
        options: isShort ? null : buildOptions(`${area} cm²`, [`${arc * r} cm²`, `${area + r} cm²`, `${Math.max(4, area - r)} cm²`], rng),
        correct_answer: isShort ? area : `${area} cm²`,
        hints: [`Tidak perlu mencari besar sudut pusat!`, `Gunakan Luas Juring = 1/2 × Panjang Busur × r.`],
        standard_md: `Dari $\\theta = \\frac{${arc}}{${r}}$ radian, $L = \\frac{1}{2} r^2 \\theta = \\frac{1}{2}(${arc})(${r}) = ${area}\\text{ cm}^2$.`,
        trick_md: `**Busur sebagai Alas Segitiga:** $L = \\frac{1}{2} \\times ${arc} \\times ${r} = ${area}\\text{ cm}^2$.`,
      });
    }

    case 'a12_kombinatorika': {
      if (k % 2 === 0) {
        const n = 7 + (k % 9); // 7..15
        const r = 2 + (Math.floor(k / 9) % 2); // 2 or 3 -> C(n, n-r) = C(n, r)
        const val =
          r === 2 ? (n * (n - 1)) / 2 : (n * (n - 1) * (n - 2)) / 6;
        return makeQ({
          body_md: isShort
            ? `Hitung nilai kombinasi $C(${n}, ${n - r})$! *(Tulis angkanya saja)*`
            : `Nilai dari $\\binom{${n}}{${n - r}}$ adalah ...`,
          options: buildOptions(val, [val + n, Math.max(1, val - n), n * (n - 1)], rng),
          correct_answer: val,
          hints: [`Gunakan sifat simetri kombinasi: C(${n}, ${n - r}) = C(${n}, ${r}).`],
          standard_md: `$$\\frac{${n}!}{${n - r}!\\,${r}!} = ${val}$$`,
          trick_md: `**Simetri Kombinasi:** hitung $C(${n}, ${r}) = ${val}$ (jauh lebih ringkas!).`,
        });
      }
      const total = 4 + (k % 4); // 4..7 people, 2 bound together => (total-1)! * 2!
      const fact = (m) => {
        let p = 1;
        for (let i = 2; i <= m; i++) p *= i;
        return p;
      };
      const ans = fact(total - 1) * 2;
      return makeQ({
        body_md: isShort
          ? `Sebanyak $${total}$ orang siswa berfoto berjajar, dengan $2$ sahabat selalu **duduk berdampingan**. Berapa banyak susunan posisi duduk yang mungkin? *(Tulis angkanya saja)*`
          : `Banyak cara $${total}$ orang duduk berjajar jika $2$ orang tertentu harus selalu berdampingan adalah ...`,
        options: buildOptions(ans, [fact(total), fact(total - 1), ans + 12], rng),
        correct_answer: ans,
        hints: [`Ikat 2 sahabat menjadi 1 blok, sehingga total ada ${total - 1} objek.`, `Kalikan dengan 2! untuk pertukaran posisi di dalam blok.`],
        standard_md: `Jumlah susunan $= (${total - 1})! \\times 2! = ${fact(total - 1)} \\times 2 = ${ans}$.`,
        trick_md: `**Trik Blok Pengikat:** $(${total} - 1)! \\times 2! = ${ans}$.`,
      });
    }

    case 'a12_irisan_kerucut': {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ];
      const [pa, pb, pc] = triples[k % triples.length];
      const s = 1 + (Math.floor(k / triples.length) % 6);
      const isEllipse = Math.floor(k / 24) % 2 === 0;
      if (isEllipse) {
        // Ellipse: c^2 = a^2 - b^2 => a = pc*s, b = pb*s => c = pa*s
        const a = pc * s;
        const b = pb * s;
        const c = pa * s;
        return makeQ({
          body_md: isShort
            ? `Diketahui elips $\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1$. Berapakah jarak fokus ke pusat elips ($c$)? *(Tulis angkanya saja)*`
            : `Nilai fokus $c$ pada elips $\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1$ adalah ...`,
          options: buildOptions(c, [a, b, c + 2], rng),
          correct_answer: c,
          hints: [`Pada elips (+), fokus memenuhi c^2 = a^2 - b^2.`],
          standard_md: `$$c = \\sqrt{${a * a} - ${b * b}} = \\sqrt{${c * c}} = ${c}$$`,
          trick_md: `**Tanda Kebalikan Elips + Triple:** $c = ${s}\\times ${pa} = ${c}$.`,
        });
      }
      // Hyperbola: c^2 = a^2 + b^2 => a = pa*s, b = pb*s => c = pc*s
      const a = pa * s;
      const b = pb * s;
      const c = pc * s;
      return makeQ({
        body_md: isShort
          ? `Diketahui hiperbola $\\frac{x^2}{${a * a}} - \\frac{y^2}{${b * b}} = 1$. Berapakah jarak fokus ke pusat hiperbola ($c$)? *(Tulis angkanya saja)*`
          : `Nilai fokus $c$ pada hiperbola $\\frac{x^2}{${a * a}} - \\frac{y^2}{${b * b}} = 1$ adalah ...`,
        options: buildOptions(c, [b, a, c + 2], rng),
        correct_answer: c,
        hints: [`Pada hiperbola (-), fokus memenuhi c^2 = a^2 + b^2.`],
        standard_md: `$$c = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${c * c}} = ${c}$$`,
        trick_md: `**Tanda Kebalikan Hiperbola + Triple:** $c = ${s}\\times ${pc} = ${c}$.`,
      });
    }

    case 'a12_limit': {
      const mode = k % 3;
      if (mode === 0) {
        const a = 2 + (k % 15);
        const m = 1 + (Math.floor(k / 15) % 5);
        const ans = 2 * m * a;
        return makeQ({
          body_md: isShort
            ? `Hitung nilai $\\displaystyle \\lim_{x \\to ${a}} \\frac{${m === 1 ? '' : m}x^2 - ${m * a * a}}{x - ${a}}$! *(Tulis angkanya saja)*`
            : `Nilai dari $\\displaystyle \\lim_{x \\to ${a}} \\frac{${m === 1 ? '' : m}x^2 - ${m * a * a}}{x - ${a}}$ adalah ...`,
          options: buildOptions(ans, [m * a, ans + m, 0], rng),
          correct_answer: ans,
          hints: [`Substitusi x = ${a} menghasilkan 0/0.`, `Gunakan pemfaktoran atau L'Hopital.`],
          standard_md: `Faktorkan $(x-${a})$ sehingga diperoleh $${ans}$.`,
          trick_md: `**L'Hôpital:** $\\lim_{x\\to ${a}} \\frac{${2 * m}x}{1} = ${ans}$.`,
        });
      }
      if (mode === 1) {
        // Trig limit sin(ax)/tan(bx) as x -> 0
        const a = 2 + (k % 12);
        const b = 2 + (Math.floor(k / 12) % 9);
        const c = 1 + (Math.floor(k / 108) % 3);
        const ans = formatFrac(a * c, b);
        return makeQ({
          question_type: 'mcq',
          body_md: `Nilai dari $\\displaystyle \\lim_{x \\to 0} \\frac{${c === 1 ? '' : c}\\sin(${a}x)}{\\tan(${b}x)}$ adalah ...`,
          options: buildOptions(ans, [formatFrac(b, a * c), formatFrac(a, b), formatFrac(a * c + 1, b)], rng),
          correct_answer: ans,
          hints: [`Untuk x -> 0, langsung coret sin(ax) -> ax dan tan(bx) -> bx.`],
          standard_md: `Gunakan $\\lim_{x\\to 0} \\frac{\\sin ax}{ax} = 1$ dan $\\lim_{x\\to 0} \\frac{bx}{\\tan bx} = 1 \\Rightarrow ${ans}$.`,
          trick_md: `**Coret $\\sin/\\tan$:** langsung $\\frac{${c} \\cdot ${a}}{${b}} = ${ans}$.`,
        });
      }
      // Inf sqrt limit
      const aRoot = 1 + (k % 4);
      const a2 = aRoot * aRoot;
      const m = 1 + (Math.floor(k / 4) % 12);
      const q = -8 + (Math.floor(k / 48) % 16);
      const b = q + 2 * aRoot * m;
      return makeQ({
        body_md: isShort
          ? `Hitung nilai $\\displaystyle \\lim_{x \\to \\infty} \\left(\\sqrt{${a2}x^2 ${b >= 0 ? '+' : ''}${b}x + 3} - \\sqrt{${a2}x^2 ${q >= 0 ? '+' : ''}${q}x - 2}\\right)$! *(Tulis angkanya saja)*`
          : `Nilai dari $\\displaystyle \\lim_{x \\to \\infty} \\left(\\sqrt{${a2}x^2 ${b >= 0 ? '+' : ''}${b}x + 3} - \\sqrt{${a2}x^2 ${q >= 0 ? '+' : ''}${q}x - 2}\\right)$ adalah ...`,
        options: buildOptions(m, [m + 2, Math.max(1, m - 2), b - q], rng),
        correct_answer: m,
        hints: [`Koefisien x^2 sama (${a2}). Pakai (b - q)/(2√a).`],
        standard_md: `Kalikan sekawan lalu bagi $x$ untuk mendapat $${m}$.`,
        trick_md: `**Rumus Cepat:** $\\frac{${b} - (${q})}{2\\sqrt{${a2}}} = ${m}$.`,
      });
    }

    case 'a12_turunan': {
      if (k % 2 === 0) {
        const a = 1 + (k % 6);
        const p = 3 + (Math.floor(k / 6) % 4);
        const b = 1 + (Math.floor(k / 24) % 6);
        const c = 1 + (Math.floor(k / 144) % 8);
        const ans = a * p - b * 2 + c;
        return makeQ({
          body_md: isShort
            ? `Diketahui $f(x) = ${a}x^${p} - ${b}x^2 + ${c}x - 5$. Berapakah nilai $f'(1)$? *(Tulis angkanya saja)*`
            : `Jika $f(x) = ${a}x^${p} - ${b}x^2 + ${c}x - 5$, nilai $f'(1)$ adalah ...`,
          options: buildOptions(ans, [ans + 2, ans - 2, a - b + c], rng),
          correct_answer: ans,
          hints: [`Untuk f'(1), jumlahkan (koefisien × pangkat) setiap suku.`],
          standard_md: `$f'(x) = ${a * p}x^${p - 1} - ${2 * b}x + ${c} \\Rightarrow f'(1) = ${ans}$.`,
          trick_md: `**Trik $f'(1)$:** $(${a}\\cdot ${p}) - (${b}\\cdot 2) + ${c} = ${ans}$.`,
        });
      }
      const a = 2 + (k % 5);
      const b = 1 + (Math.floor(k / 5) % 8);
      const n = 3 + (Math.floor(k / 40) % 5);
      const sign = k % 4 === 1 ? '+' : '-';
      const ans = `${a * n}(${a}x ${sign} ${b})^${n - 1}`;
      return makeQ({
        question_type: 'mcq',
        body_md: `Turunan pertama dari $y = (${a}x ${sign} ${b})^${n}$ adalah ...`,
        options: buildOptions(ans, [`${n}(${a}x ${sign} ${b})^${n - 1}`, `${a}(${a}x ${sign} ${b})^${n - 1}`, `${a * n}(${a}x ${sign} ${b})^${n}`], rng),
        correct_answer: ans,
        hints: [`Turunkan pangkat (${n}) lalu kalikan turunan isi (${a}).`],
        standard_md: `Dengan aturan rantai: $y' = ${ans}$.`,
        trick_md: `**Pangkat Turun × Turunan Isi:** $(${n}\\cdot ${a})(${a}x ${sign} ${b})^${n - 1} = ${ans}$.`,
      });
    }

    case 'a12_integral': {
      const mode = k % 3;
      if (mode === 0) {
        const a = 1 + (k % 5);
        const b = 1 + (Math.floor(k / 5) % 7);
        const p = Math.floor(k / 35) % 3;
        const q = p + 1 + (Math.floor(k / 105) % 3);
        const ans = a * (Math.pow(q, 3) - Math.pow(p, 3)) + b * (q * q - p * p);
        return makeQ({
          body_md: isShort
            ? `Hitung nilai $\\displaystyle \\int_{${p}}^{${q}} (${3 * a}x^2 + ${2 * b}x)\\,dx$! *(Tulis angkanya saja)*`
            : `Nilai dari $\\displaystyle \\int_{${p}}^{${q}} (${3 * a}x^2 + ${2 * b}x)\\,dx$ adalah ...`,
          options: buildOptions(ans, [ans + 4, Math.max(1, ans - 4), ans + 10], rng),
          correct_answer: ans,
          hints: [`Anti-turunannya F(x) = ${a === 1 ? '' : a}x^3 + ${b === 1 ? '' : b}x^2.`],
          standard_md: `$$[${a === 1 ? '' : a}x^3 + ${b === 1 ? '' : b}x^2]_{${p}}^{${q}} = ${ans}$$`,
          trick_md: `Langsung hitung selisih pangkat: $${a}(${q}^3 - ${p}^3) + ${b}(${q}^2 - ${p}^2) = ${ans}$.`,
        });
      }
      if (mode === 1) {
        const a = 1 + (k % 5);
        const len = 2 + (Math.floor(k / 5) % 25);
        const ans = formatFrac(a * Math.pow(len, 3), 6);
        return makeQ({
          question_type: 'mcq',
          body_md: `Luas daerah yang dibatasi kurva $y = ${a === 1 ? '' : a}x^2 - ${a * len}x$ dan sumbu-$x$ adalah ... satuan luas.`,
          options: buildOptions(ans, [formatFrac(a * Math.pow(len, 3), 3), formatFrac(a * len * len, 6), formatFrac(a * Math.pow(len, 3), 2)], rng),
          correct_answer: ans,
          hints: [`Titik potong x = 0 dan x = ${len}. Pakai rumus cepat D√D / (6A^2).`],
          standard_md: `Integralkan pada selang $[0, ${len}]$ menghasilkan $${ans}$.`,
          trick_md: `**Rumus Cepat $D\\sqrt{D}/(6A^2)$:** $L = ${ans}$.`,
        });
      }
      const r1 = -4 + (k % 5);
      const len = 2 + (Math.floor(k / 5) % 9);
      const r2 = r1 + len;
      const dConst = 2 + (Math.floor(k / 45) % 8);
      const cConst = dConst - r1 * r2;
      const mSlope = -(r1 + r2);
      const pNum = len * len * len;
      const lineStr =
        (mSlope === 0 ? '' : mSlope === 1 ? 'x' : mSlope === -1 ? '-x' : `${mSlope}x`) +
        (mSlope === 0 ? `${dConst}` : ` + ${dConst}`);
      return makeQ({
        body_md: isShort
          ? `Luas daerah tertutup antara parabola $y = ${cConst} - x^2$ dan garis $y = ${lineStr}$ adalah $\\frac{p}{6}$ satuan luas. Berapakah nilai $p$? *(Tulis angkanya saja)*`
          : `Jika luas daerah antara $y = ${cConst} - x^2$ dan $y = ${lineStr}$ adalah $\\frac{p}{6}$, nilai $p$ adalah ...`,
        options: buildOptions(pNum, [pNum + 6, len * len, Math.max(8, pNum - 8)], rng),
        correct_answer: pNum,
        hints: [`Cari selisih akar r2 - r1 = ${len}, sehingga D = ${len * len} dan p = D√D.`],
        standard_md: `Hasil integral tentu pada $[${r1}, ${r2}]$ adalah $\\frac{${pNum}}{6} \\Rightarrow p = ${pNum}$.`,
        trick_md: `**Rumus Cepat $D\\sqrt{D}/6$:** $p = ${len}^3 = ${pNum}$.`,
      });
    }

    default:
      throw new Error(`Unknown SMP/SMA topic kind: ${topic.kind}`);
  }
}

function generateSmpSmaVariantsForGrade(grade, rng) {
  const gradeTopics = SMP_SMA_TOPICS.filter((t) => t.grade === grade);
  if (!gradeTopics.length) {
    throw new Error(`No SMP/SMA topics found for grade ${grade}`);
  }

  const baseCount = Math.floor(1000 / gradeTopics.length);
  let remainder = 1000 % gradeTopics.length;

  const variants = [];
  for (const topic of gradeTopics) {
    const quota = baseCount + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;

    let idx = 0;
    let produced = 0;
    while (produced < quota) {
      const q = generateOneSmpSmaVariant(topic, idx, rng);
      idx += 1;

      if (q.question_type === 'mcq' && (!q.options || !q.options.includes(q.correct_answer))) {
        throw new Error(`SMP/SMA Grade ${grade} Topic ${topic.id} MCQ invalid: ${q.correct_answer}`);
      }
      variants.push(q);
      produced += 1;
    }
  }

  return variants;
}

function buildBaseSmpSmaQuestions(rng) {
  return SMP_SMA_TOPICS.map((topic) => generateOneSmpSmaVariant(topic, 0, rng));
}

const SMP_SMA_MATERIALS = [];
for (let i = 0; i < SMP_SMA_TOPICS.length; i++) {
  const topic = SMP_SMA_TOPICS[i];
  const rawTopic = RAW_SMP_SMA_TOPICS[i];
  const trickInfo = { trick: rawTopic.trick, condition: rawTopic.condition };
  SMP_SMA_MATERIALS.push(
    ...getConceptMaterialsForTopic(
      topic,
      (idx, rng) => generateOneSmpSmaVariant(topic, idx, rng),
      trickInfo
    )
  );
  SMP_SMA_MATERIALS.push({
    topic_id: topic.id,
    type: 'trick',
    order_index: 1,
    title: `Trik Cepat: ${topic.title}`,
    content_md: rawTopic.trick,
    trick_condition: rawTopic.condition,
  });
}

module.exports = {
  SMP_SMA_TOPICS,
  SMP_SMA_MATERIALS,
  generateSmpSmaVariantsForGrade,
  buildBaseSmpSmaQuestions,
  generateOneSmpSmaVariant,
};
