/**
 * Materi Paham Konsep SMP Kelas 7 - 9 (18 Topik x 3 Modul = 54 Modul Konsep)
 */

const SMP_K7_K9_CONCEPTS = {
  // ======================== KELAS 7 SMP (7 Topik) ========================
  'smp7-bilangan-bulat-rasional': [
    {
      title: 'Himpunan Bilangan Bulat, Rasional (ℚ) & Sifat Urutannya',
      content_md: String.raw`**Bilangan bulat** ($\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$) merupakan himpunan bagian dari **bilangan rasional** ($\mathbb{Q}$), yaitu setiap bilangan yang dapat dinyatakan sebagai pecahan $\frac{a}{b}$ dengan $a, b \in \mathbb{Z}$ dan $b \neq 0$.

- Bilangan bulat, pecahan biasa/campuran, desimal berhenti ($0{,}75 = \frac{3}{4}$), dan desimal berulang ($0{,}333\dots = \frac{1}{3}$) semuanya termasuk **bilangan rasional**.
- Nilai mutlak $|x|$ menyatakan jarak bilangan $x$ terhadap nol pada garis bilangan ($|-7| = |7| = 7$).

**Aturan Prioritas (Order of Operations / PEMDAS):**
1. Tanda kurung $( \dots )$, $[ \dots ]$.
2. Pangkat dan akar ($a^n, \sqrt{a}$).
3. Perkalian ($\times$) dan pembagian ($\div$) setingkat — dari **kiri ke kanan**.
4. Penjumlahan ($+$) dan pengurangan ($-$) setingkat — dari **kiri ke kanan**.`,
    },
    {
      title: 'Operasi Campuran Bilangan Rasional & Konversi Antarbentuk',
      content_md: String.raw`Saat mengoperasikan bentuk campuran bilangan bulat negatif, pecahan, dan desimal:
- **Perkalian & Pembagian:** Tanda sama $\rightarrow$ positif ($+$); tanda berbeda $\rightarrow$ negatif ($-$).
- **Penjumlahan & Pengurangan Pecahan Bertanda:** Samakan penyebutnya ke KPK penyebut, sementara tanda minusnya ikut melekat pada pembilang: $-\frac{a}{b} = \frac{-a}{b}$.

**Contoh Soal 1:** Hitunglah nilai dari $\left(-\frac{3}{4}\right) + 1{,}25 \div \left(-\frac{5}{8}\right)$.
1. Ubah desimal ke pecahan biasa agar presisi: $1{,}25 = \frac{5}{4}$.
2. Dahulukan pembagian sebelum penjumlahan:
   $$\frac{5}{4} \div \left(-\frac{5}{8}\right) = \frac{5}{4} \times \left(-\frac{8}{5}\right) = -2$$
3. Jumlahkan dengan $-\frac{3}{4}$:
   $$-\frac{3}{4} + (-2) = -\frac{3}{4} - \frac{8}{4} = -\frac{11}{4} = \mathbf{-2\frac{3}{4}}$$`,
    },
    {
      title: 'Penerapan Bilangan Rasional & Kesalahan Tanda Beruntun',
      content_md: String.raw`Dalam bentuk soal aljabar numerik maupun suhu/keuangan, ubah tanda berdempetan seperti $-(-b)$ menjadi $+b$ sebelum menyatukan suku-sukunya.

**Contoh Soal 2:** Hitung nilai dari $-18 - (-6) \times 3 + \frac{12}{-4}$.
1. Kerjakan perkalian dan pembagian dulu: $(-6) \times 3 = -18$, dan $\frac{12}{-4} = -3$.
2. Substitusi kembali: $-18 - (-18) + (-3) = -18 + 18 - 3 = \mathbf{-3}$.

> **Kesalahan yang Sering Terjadi:** Pada $-18 - (-6) \times 3$, siswa mengubah $-(-6)$ menjadi $+6$ lalu langsung menghitung $-18 + 6 = -12$ sebelum mengalikannya dengan $3$! Perkalian $(-6) \times 3$ wajib dievaluasi **sebelum** pengurangan di kirinya.

**Rangkuman Inti:**
- Bilangan rasional mencakup seluruh bilangan bulat, pecahan, desimal berhenti, dan desimal berulang.
- Selalu dahulukan kurung, pangkat, dan kali/bagi dari kiri ke kanan.`,
    },
  ],

  'smp7-rasio-dan-perbandingan': [
    {
      title: 'Perbandingan Senilai vs Berbalik Nilai, Laju Satuan & Skala',
      content_md: String.raw`Membedakan perbandingan **senilai** dan **berbalik nilai** adalah kunci utama materi kelas 7:

| Jenis Perbandingan | Ciri Hubungan Besaran | Rumus Matematis | Contoh Konteks |
| :--- | :--- | :--- | :--- |
| **Senilai (Lurus)** | Jika $A$ naik, $B$ ikut **naik** dengan faktor sama ($k = \frac{y}{x}$) | $\frac{a_1}{a_2} = \frac{b_1}{b_2}$ | Jarak tempuh vs bensin, barang vs harga |
| **Berbalik Nilai** | Jika $A$ naik, $B$ justru **turun** ($k = x \cdot y$) | $a_1 \cdot b_1 = a_2 \cdot b_2$ | Jumlah pekerja vs waktu selesai, kecepatan vs waktu |

**Skala Luas:** Jika skala panjang adalah $1 : k$, maka perbandingan **luas** pada denah terhadap luas sebenarnya adalah **$1 : k^2$**!`,
    },
    {
      title: 'Aritmetika Sosial (Untung, Rugi, Diskon Bertingkat, Bunga Tunggal)',
      content_md: String.raw`Persentase untung maupun rugi selalu diukur terhadap **Harga Beli (Modal)**:
- $\%U = \frac{\text{Harga Jual} - \text{Harga Beli}}{\text{Harga Beli}} \times 100\%$ &nbsp;|&nbsp; $\text{Harga Jual} = (100\% + \%U) \times \text{Harga Beli}$.
- **Bunga Tunggal Bank ($t$ bulan):** $\text{Bunga} = M \times \frac{p\%}{1} \times \frac{t}{12}$ (jika $p\%$ per tahun).

**Contoh Soal 1:** Suatu proyek direncanakan selesai dalam $24$ hari oleh $15$ pekerja. Jika proyek harus selesai dalam $18$ hari, berapa tambahan pekerja yang dibutuhkan?
1. Makin cepat waktu selesai, pekerja makin banyak $\rightarrow$ **berbalik nilai**.
2. Misal total pekerja baru $= P$: $15 \times 24 = P \times 18 \Rightarrow P = \frac{360}{18} = 20$ pekerja.
3. Tambahan pekerja $= 20 - 15 = \mathbf{5\text{ pekerja}}$.`,
    },
    {
      title: 'Proyek Terhenti & Kesalahan Menghitung Diskon Ganda serta Skala Luas',
      content_md: String.raw`Pada soal proyek yang sempat berjalan lalu terhenti selama beberapa hari, hitung dulu **sisa beban kerja** ($\text{Pekerja Awal} \times \text{Sisa Hari Rencana}$) lalu samakan dengan $(\text{Pekerja Total} \times \text{Sisa Hari Tersedia})$.

**Contoh Soal 2:** Pada denah berskala $1 : 200$, sebuah ruang aula berukuran $4\text{ cm} \times 3\text{ cm}$. Berapakah luas sebenarnya ruang aula tersebut dalam $\text{m}^2$?
1. Ubah masing-masing ukuran panjang & lebar dulu: $p = 4 \times 200 = 800\text{ cm} = 8\text{ m}$ dan $l = 3 \times 200 = 600\text{ cm} = 6\text{ m}$.
2. Luas sebenarnya $= 8 \times 6 = \mathbf{48\text{ m}^2}$.

> **Kesalahan yang Sering Terjadi:** Mengalikan luas pada peta ($12\text{ cm}^2$) dengan $200$ saja tanpa dikuadratkan ($200^2$), serta menjumlahkan diskon ganda $30\% + 20\%$ menjadi $50\%$ padahal faktor bayarnya $0{,}7 \times 0{,}8 = 0{,}56$ (diskon efektif hanya $44\%$).

**Rangkuman Inti:**
- Senilai = kali silang ($\frac{a_1}{a_2}=\frac{b_1}{b_2}$); Berbalik nilai = kali lurus ($a_1 b_1 = a_2 b_2$).
- Pada denah berskala $1:k$, ubah panjang & lebar ke ukuran nyata terlebih dulu sebelum menghitung luas.`,
    },
  ],

  'smp7-bentuk-aljabar': [
    {
      title: 'Unsur Bentuk Aljabar & Operasi Suku Sejenis',
      content_md: String.raw`Bentuk aljabar seperti $5x^2 - 3x + 7$ tersusun atas:
- **Variabel:** Huruf pengganti bilangan yang belum diketahui ($x$).
- **Koefisien:** Bilangan pengali di depan variabel ($5$ koefisien $x^2$, $-3$ koefisien $x$).
- **Konstanta:** Suku bilangan tetap tanpa variabel ($+7$).
- **Suku Sejenis:** Suku-suku dengan **variabel dan pangkat persis sama** (misalnya $4x^2y$ dan $-9x^2y$). Hanya suku sejenis yang bisa dijumlahkan atau dikurangkan koefisiennya!`,
    },
    {
      title: 'Perkalian Distributif (FOIL), Identitas Kuadrat & Pemfaktoran Dasar',
      content_md: String.raw`Untuk mengalikan dua bentuk aljabar suku dua, gunakan hukum distributif penuh (*First, Outer, Inner, Last*):
$$(a + b)(c + d) = ac + ad + bc + bd$$

Tiga **identitas aljabar istimewa** yang wajib dikuasai:
1. $(a + b)^2 = a^2 + 2ab + b^2$
2. $(a - b)^2 = a^2 - 2ab + b^2$
3. **Selisih dua kuadrat:** $a^2 - b^2 = (a - b)(a + b)$

**Contoh Soal 1:** Sederhanakanlah $(3x - 2)(2x + 5) - 4(x - 1)^2$.
1. Jabarkan suku pertama: $(3x - 2)(2x + 5) = 6x^2 + 15x - 4x - 10 = 6x^2 + 11x - 10$.
2. Jabarkan kuadratnya: $(x - 1)^2 = x^2 - 2x + 1$, lalu kalikan $-4$: $-4x^2 + 8x - 4$.
3. Gabungkan suku sejenis: $(6 - 4)x^2 + (11 + 8)x + (-10 - 4) = \mathbf{2x^2 + 19x - 14}$.`,
    },
    {
      title: 'Menyederhanakan Pecahan Aljabar & Kesalahan Mengkuadratkan Suku Dua',
      content_md: String.raw`Untuk menyederhanakan pecahan aljabar seperti $\frac{ax^2 - bx}{cx}$, **faktorkan** pembilang dan penyebutnya terlebih dahulu, baru coret faktor perkalian yang sama — dilarang mencoret suku yang masih dipisahkan tanda $+$ atau $-$!

**Contoh Soal 2:** Sederhanakan pecahan aljabar $\frac{x^2 - 9}{2x + 6}$ (untuk $x \neq -3$).
1. Faktorkan pembilang memakai selisih kuadrat: $x^2 - 9 = (x - 3)(x + 3)$.
2. Faktorkan penyebut dengan FPB: $2x + 6 = 2(x + 3)$.
3. Coret faktor $(x + 3)$ di atas dan bawah: $\mathbf{\frac{x - 3}{2}}$.

> **Kesalahan yang Sering Terjadi:** Mengira $(x + 3)^2 = x^2 + 9$ (melupakan suku tengah $+2ab = +6x$!) dan lupa mengalikan tanda minus ke seluruh suku di dalam kurung saat mengurangkan bentuk aljabar seperti $-(4x^2 - 8x + 4)$.

**Rangkuman Inti:**
- $(a \pm b)^2 = a^2 \pm 2ab + b^2$ selalu menghasilkan **$3$ suku**, sedangkan $(a-b)(a+b) = a^2 - b^2$.
- Hanya faktor **perkalian** yang boleh dicoret pada pecahan aljabar.`,
    },
  ],

  'smp7-plsv-ptlsv': [
    {
      title: 'Konsep Kesetaraan PLSV & Himpunan Penyelesaian PtLSV',
      content_md: String.raw`- **Persamaan Linear Satu Variabel (PLSV):** Kalimat terbuka dengan tanda sama dengan ($=$) dan satu variabel berpangkat tepat $1$, bentuk bakunya $ax + b = 0$ ($a \neq 0$). Solusinya berupa **tepat satu nilai $x$**.
- **Pertidaksamaan Linear Satu Variabel (PtLSV):** Memuat tanda ketaksamaan ($<, >, \le, \ge$). Solusinya berupa **interval nilai** (digambarkan dengan bulatan kosong $\circ$ untuk $<, >$ dan bulatan penuh $\bullet$ untuk $\le, \ge$).

**Prinsip Ekuivalensi:** Kedua ruas boleh ditambah, dikurangi, dikali, atau dibagi bilangan bukan nol yang sama.`,
    },
    {
      title: 'Aturan Pembalikan Tanda Pertidaksamaan & Mengatasi Penyebut Pecahan',
      content_md: String.raw`**Aturan Mutlak PtLSV:** Jika kedua ruas pertidaksamaan **dikali atau dibagi dengan bilangan NEGATIF**, maka **tanda pertidaksamaan WAJIB DIBALIK** ($< \leftrightarrow >$ dan $\le \leftrightarrow \ge$)!

Jika persamaan/pertidaksamaan memuat pecahan, **kalikan seluruh suku di kedua ruas dengan KPK penyebutnya** di langkah pertama agar menjadi bilangan bulat.

**Contoh Soal 1:** Tentukan himpunan penyelesaian dari $5 - 3(x + 2) \le 14$ untuk $x \in \mathbb{Z}$ (bilangan bulat).
1. Jabarkan tanda kurung: $5 - 3x - 6 \le 14 \Rightarrow -3x - 1 \le 14$.
2. Tambah $1$ ke kedua ruas: $-3x \le 15$.
3. Bagi kedua ruas dengan **$-3$** (bilangan negatif $\rightarrow$ **balik tanda $\le$ menjadi $\ge$**!):
$$x \ge -5 \implies \text{HP} = \{-5, -4, -3, \dots\}$$`,
    },
    {
      title: 'Pemodelan Soal Cerita PLSV/PtLSV & Kesalahan Mengalikan Pecahan',
      content_md: String.raw`Dalam soal cerita keliling, umur, atau batas maksimum biaya, nyatakan nilai yang tidak diketahui sebagai variabel $x$, susun model linearnya, lalu periksa syarat bilangan bulat/asli pada jawabannya.

**Contoh Soal 2:** Tentukan nilai $x$ yang memenuhi $\frac{2x - 1}{3} = \frac{x + 5}{2}$.
1. Kali silang atau kalikan kedua ruas dengan KPK($3, 2$) $= 6$:
   $$2(2x - 1) = 3(x + 5)$$
2. Jabarkan dan kumpulkan variabel $x$: $4x - 2 = 3x + 15 \Rightarrow 4x - 3x = 15 + 2 \Rightarrow \mathbf{x = 17}$.

> **Kesalahan yang Sering Terjadi:** Lupa membalik tanda pertidaksamaan saat membagi dengan koefisien $x$ yang negatif (menulis $-3x \le 15 \Rightarrow x \le -5$, padahal seharusnya $x \ge -5$), serta saat mengalikan dengan KPK lupa mengalikan suku konstanta yang tidak berbentuk pecahan.

**Rangkuman Inti:**
- Pada PtLSV, **kali/bagi bilangan negatif $\Rightarrow$ tanda wajib dibalik**.
- Hilangkan pecahan dengan mengalikan seluruh ruas dengan KPK penyebut.`,
    },
  ],

  'smp7-garis-dan-sudut': [
    {
      title: 'Sudut Berpenyiku (90°), Berpelurus (180°) & Bertolak Belakang',
      content_md: String.raw`Tiga hubungan pasangan sudut yang saling berdekatan atau berpotongan pada satu titik:

| Hubungan Sudut | Syarat & Sifat Utama | Persamaan |
| :--- | :--- | :--- |
| **Berpenyiku (Komplemen)** | Dua sudut membentuk siku-siku | $\alpha + \beta = 90^\circ$ |
| **Berpelurus (Suplemen)** | Dua sudut membentuk garis lurus | $\alpha + \beta = 180^\circ$ |
| **Bertolak Belakang** | Terbentuk dari $2$ garis berpotongan, posisinya saling membelakangi | $\alpha = \beta$ (**sama besar**) |`,
    },
    {
      title: 'Sudut pada Dua Garis Sejajar yang Dipotong Garis Transversal',
      content_md: String.raw`Jika dua garis sejajar ($g \parallel h$) dipotong oleh garis transversal $k$, terbentuk $8$ sudut yang sebenarnya **hanya memiliki $2$ nilai besar sudut** ($A$ dan $B$ dengan $A + B = 180^\circ$):

1. **Sama Besar ($\alpha = \beta$):**
   - **Sehadap** (posisi sama: kiri atas dengan kiri atas).
   - **Dalam Berseberangan** & **Luar Berseberangan** (membentuk huruf **Z**).
2. **Berjumlah $180^\circ$ ($\alpha + \beta = 180^\circ$):**
   - **Dalam Sepihak** & **Luar Sepihak** (berada di sisi transversal yang sama, membentuk huruf **C / U**).

**Contoh Soal 1:** Dua sudut saling berpelurus memiliki besar $(3x + 15)^\circ$ dan $(2x + 10)^\circ$. Tentukan nilai $x$ dan besar sudut pertama!
1. Jumlah sudut berpelurus $= 180^\circ$: $(3x + 15) + (2x + 10) = 180$.
2. Sederhanakan: $5x + 25 = 180 \Rightarrow 5x = 155 \Rightarrow \mathbf{x = 31}$.
3. Sudut pertama $= 3(31) + 15 = 93 + 15 = \mathbf{108^\circ}$.`,
    },
    {
      title: 'Trik Garis Bantu Sejajar & Kesalahan Sepihak vs Berseberangan',
      content_md: String.raw`Jika muncul sudut lancip zig-zag di antara dua garis sejajar (berbentuk huruf **M** atau panah), buatlah **garis bantu imajiner yang sejajar** melalui titik beloknya agar terpecah menjadi sudut dalam berseberangan!

**Contoh Soal 2:** Diketahui garis $g \parallel h$ dipotong garis $k$. Jika besar $\angle A_1 = 115^\circ$ dan $\angle B_2$ merupakan sudut **dalam sepihak** dengan $\angle A_1$, berapa besar $\angle B_2$?
1. Sudut dalam sepihak berjumlah $180^\circ$.
2. $\angle B_2 = 180^\circ - 115^\circ = \mathbf{65^\circ}$.

> **Kesalahan yang Sering Terjadi:** Mengira sudut **dalam sepihak** sama besar dengan sudut asalnya (tertipu menyamakan semua hubungan garis sejajar menjadi $=$). Ingat: **sehadap & berseberangan $\rightarrow$ sama besar**, sedangkan **sepihak $\rightarrow$ jumlahnya $180^\circ$**.

**Rangkuman Inti:**
- Penyiku $= 90^\circ$, Pelurus $= 180^\circ$, Bertolak belakang $=$ sama besar.
- Pada garis sejajar: setiap sudut lancipnya sama besar, setiap sudut tumpulnya sama besar, dan lancip $+$ tumpul $= 180^\circ$.`,
    },
  ],

  'smp7-kesebangunan-segitiga': [
    {
      title: 'Membedakan Kongruen (≅) vs Sebangun (∼) pada Segitiga',
      content_md: String.raw`Dua segitiga dikatakan:
1. **Kongruen ($\cong$):** Bentuk **dan** ukurannya **persis sama** (sudut bersesuaian sama besar DAN sisi bersesuaian sama panjang). Syaratnya: SSS, SAS, ASA, atau AAS.
2. **Sebangun ($\sim$):** Bentuknya sama tetapi ukurannya boleh diperbesar/diperkecil secara proporsional. Syarat kesebangunan dua segitiga:
   - **Sudut–Sudut (AA):** Cukup $2$ pasang sudut bersesuaian sama besar (sudut ketiga otomatis sama karena totalnya $180^\circ$).
   - **Sisi–Sisi–Sisi (SSS):** Ketiga pasang sisi bersesuaian memiliki perbandingan yang sama ($\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$).
   - **Sisi–Sudut–Sisi (SAS):** Dua pasang sisi sebanding dan sudut apitnya sama besar.`,
    },
    {
      title: 'Proporsi Segitiga Bertumpuk (Thales) & Segitiga Siku-Siku Berbagi Alas',
      content_md: String.raw`Pada $\triangle ABC$ dengan garis $DE \parallel BC$ ($D$ pada $AB$, $E$ pada $AC$), $\triangle ADE \sim \triangle ABC$. Gunakan proporsi sisi utuh segitiga kecil terhadap **sisi utuh segitiga besar**:

$$\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}$$

*(Perhatikan: $\frac{AD}{DB} = \frac{AE}{EC}$ berlaku untuk sisi samping saja, **TIDAK BOLEH** disamakan dengan $\frac{DE}{BC}$!)*

**Contoh Soal 1:** Pada $\triangle ABC$, $DE \parallel BC$ dengan $AD = 6\text{ cm}$, $DB = 4\text{ cm}$, dan $BC = 15\text{ cm}$. Berapa panjang $DE$?
1. Panjang sisi utuh $AB = AD + DB = 6 + 4 = 10\text{ cm}$.
2. Gunakan perbandingan sisi segitiga kecil ($ADE$) ke besar ($ABC$):
$$\frac{AD}{AB} = \frac{DE}{BC} \implies \frac{6}{10} = \frac{DE}{15} \implies DE = \frac{6 \times 15}{10} = \mathbf{9\text{ cm}}$$`,
    },
    {
      title: 'Mengukur Tinggi Pohon/Gedung dengan Bayangan & Kesalahan Segmentasi',
      content_md: String.raw`Kesebangunan segitiga siku-siku dipakai mengukur tinggi benda tinggi menggunakan panjang bayangan sinar matahari pada waktu yang sama: $\frac{\text{Tinggi Benda}}{\text{Bayangan Benda}} = \frac{\text{Tinggi Tongkat}}{\text{Bayangan Tongkat}}$.

**Contoh Soal 2:** Seorang anak setinggi $150\text{ cm}$ ($1{,}5\text{ m}$) memiliki bayangan $2\text{ m}$. Di saat yang sama, bayangan tiang bendera panjangnya $12\text{ m}$. Berapa tinggi tiang bendera?
1. $\frac{t_{\text{tiang}}}{12} = \frac{1{,}5}{2} \implies t_{\text{tiang}} = 12 \times 0{,}75 = \mathbf{9\text{ m}}$.

> **Kesalahan yang Sering Terjadi:** Menulis $\frac{AD}{DB} = \frac{DE}{BC}$ (memakai potongan $DB = 4$ sebagai penyebut saat mencari alas sejajar $DE$!). Selalu gunakan **sisi utuh $AB = AD + DB$** ketika melibatkan garis sejajar tengah $DE$ dan $BC$.

**Rangkuman Inti:**
- Cocokkan pasangan sisi yang berada **di depan sudut yang sama besar**.
- Untuk garis sejajar di tengah segitiga: wajib bandingkan **sisi kecil utuh ($AD$) terhadap sisi besar utuh ($AB$)**.`,
    },
  ],

  'smp7-penyajian-data-diagram': [
    {
      title: 'Data Kategorik vs Numerik & Pemilihan Diagram yang Tepat',
      content_md: String.raw`Dalam statistika SMP kelas 7, data dibagi menjadi:
- **Data Kategorik (Kualitatif):** Berupa label/nama kelompok (agama, jenis transportasi, warna favorit).
- **Data Numerik (Kuantitatif):** Berupa angka hasil ukuran atau hitungan (tinggi badan, nilai ujian, suhu).

**Pemilihan Diagram:**
- **Diagram Batang / Batang Ganda:** Membandingkan frekuensi antarkategori atau antar dua kelompok (misalnya putra vs putri).
- **Diagram Garis:** Menampilkan perubahan data berkelanjutan terhadap waktu.
- **Diagram Lingkaran:** Menunjukkan persentase/proporsi bagian terhadap keseluruhan ($100\%$ atau $360^\circ$).`,
    },
    {
      title: 'Mengonversi Data Tabel ke Persen, Derajat & Membandingkan Grup',
      content_md: String.raw`Setiap irisan (sektor) pada diagram lingkaran memiliki perbandingan yang sama baik dalam frekuensi, derajat, maupun persen:
$$\frac{f_i}{N_{\text{total}}} = \frac{\theta_i}{360^\circ} = \frac{\%_i}{100\%}$$

**Contoh Soal 1:** Tabel menunjukkan data ekskul $180$ siswa SMP kelas 7: Basket $45$ siswa, Paskibra $30$ siswa, PMR $45$ siswa, dan Pramuka $60$ siswa. Berapa derajat besar sudut pusat juring untuk **Pramuka** dan **Paskibra**?
1. Pramuka: $\frac{60}{180} \times 360^\circ = \frac{1}{3} \times 360^\circ = \mathbf{120^\circ}$.
2. Paskibra: $\frac{30}{180} \times 360^\circ = \frac{1}{6} \times 360^\circ = \mathbf{60^\circ}$.`,
    },
    {
      title: 'Membaca Grafik Secara Kritis & Kesalahan Skala Terpotong',
      content_md: String.raw`Sebuah diagram batang atau garis dapat terlihat **menyesatkan** secara visual jika sumbu vertikalnya tidak dimulai dari $0$ (*truncated axis*) atau memiliki jarak skala yang tidak seragam. Selalu baca angka skalanya, jangan hanya membandingkan tinggi batang dengan mata!

**Contoh Soal 2:** Pada diagram lingkaran peminat mata pelajaran, Matematika bersudut $144^\circ$. Jika total siswa yang disurvei ada $250$ orang, berapa siswa yang memilih Matematika?
1. Proporsi Matematika $= \frac{144^\circ}{360^\circ} = \frac{2}{5} = 40\%$.
2. Banyak siswa $= \frac{2}{5} \times 250 = \mathbf{100\text{ siswa}}$.

> **Kesalahan yang Sering Terjadi:** Memakai penyebut $100$ saat menghitung sudut derajat lingkaran, atau menaksir "dua kali lebih besar" hanya dari panjang batang grafik yang sumbunya dipotong tidak dimulai dari $0$.

**Rangkuman Inti:**
- Selalu konversikan persentase atau sudut menggunakan rasio terhadap $100\%$ atau $360^\circ$.
- Cek titik nol dan interval skala pada setiap diagram sebelum menarik kesimpulan.`,
    },
  ],

  // ======================== KELAS 8 SMP (6 Topik) ========================
  'smp8-bilangan-berpangkat-akar': [
    {
      title: 'Hukum Bilangan Berpangkat (Eksponen Bulat) & Notasi Ilmiah',
      content_md: String.raw`Bilangan berpangkat $a^n$ menyatakan perkalian berulang $a$ sebanyak $n$ faktor. Dengan basis $a, b \neq 0$, berlaku **$7$ hukum eksponen**:

| Hukum Eksponen | Rumus | Hukum Eksponen | Rumus |
| :--- | :--- | :--- | :--- |
| Perkalian basis sama | $a^m \times a^n = a^{m+n}$ | Pangkat nol | $a^0 = 1$ |
| Pembagian basis sama | $\frac{a^m}{a^n} = a^{m-n}$ | Pangkat negatif | $a^{-n} = \frac{1}{a^n}$ |
| Pangkat dipangkatkan | $(a^m)^n = a^{m \cdot n}$ | Pangkat perkalian/pecahan | $(ab)^n = a^n b^n,\; (\frac{a}{b})^n = \frac{a^n}{b^n}$ |

**Notasi Ilmiah (Bentuk Baku):** Menulis bilangan sangat besar atau kecil sebagai **$a \times 10^n$** dengan syarat wajib **$1 \le a < 10$** dan $n \in \mathbb{Z}$. Contoh: $0{,}00045 = 4{,}5 \times 10^{-4}$.`,
    },
    {
      title: 'Operasi Bentuk Akar & Merasionalkan Penyebut Pecahan',
      content_md: String.raw`Sifat operasi bentuk akar ($\sqrt{a}$ dengan $a \ge 0$):
- Menyederhanakan: $\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$ (cari faktor kuadrat terbesar seperti $4, 9, 16, 25, 36$).
- Penjumlahan/Pengurangan **hanya bisa** untuk akar sejenis: $p\sqrt{c} \pm q\sqrt{c} = (p \pm q)\sqrt{c}$.
- **Merasionalkan Penyebut:**
  - Bentuk $\frac{a}{\sqrt{b}}$: kalikan $\frac{\sqrt{b}}{\sqrt{b}}$.
  - Bentuk $\frac{c}{a + \sqrt{b}}$: kalikan **sekawannya** $\frac{a - \sqrt{b}}{a - \sqrt{b}}$ (memakai identitas $(a+\sqrt{b})(a-\sqrt{b}) = a^2 - b$).

**Contoh Soal 1:** Sederhanakanlah $\sqrt{75} + 2\sqrt{12} - \sqrt{27}$.
1. Pecah masing-masing dengan faktor kuadrat sempurna ($25, 4, 9$):
   $$\sqrt{25\cdot 3} + 2\sqrt{4\cdot 3} - \sqrt{9\cdot 3} = 5\sqrt{3} + 2(2\sqrt{3}) - 3\sqrt{3}$$
2. Gabungkan koefisien akar sejenisnya: $(5 + 4 - 3)\sqrt{3} = \mathbf{6\sqrt{3}}$.`,
    },
    {
      title: 'Merasionalkan Sekawan & Kesalahan Pangkat Negatif Jadi Bilangan Negatif',
      content_md: String.raw`Pangkat negatif tidak mengubah bilangan menjadi negatif, melainkan membalik posisi pecahan (resiprokal). Sedangkan saat merasionalkan $\frac{c}{a - \sqrt{b}}$, sekawannya berlawanan tanda menjadi $a + \sqrt{b}$.

**Contoh Soal 2:** Rasionalkan penyebut dari pecahan $\frac{10}{3 - \sqrt{5}}$.
1. Kalikan pembilang dan penyebut dengan sekawan $3 + \sqrt{5}$:
   $$\frac{10}{3 - \sqrt{5}} \times \frac{3 + \sqrt{5}}{3 + \sqrt{5}} = \frac{10(3 + \sqrt{5})}{3^2 - (\sqrt{5})^2} = \frac{10(3 + \sqrt{5})}{9 - 5} = \frac{10(3 + \sqrt{5})}{4} = \mathbf{\frac{5}{2}(3 + \sqrt{5})}$$

> **Kesalahan yang Sering Terjadi:** Mengira $2^{-3} = -8$ atau $2^{-3} = -6$! Pangkat negatif berarti seper-pangkat positif, sehingga $2^{-3} = \frac{1}{2^3} = \frac{1}{8} > 0$. Kesalahan lain: menjumlahkan $\sqrt{3} + \sqrt{2} = \sqrt{5}$ (akar tidak sejenis tidak bisa digabung!).

**Rangkuman Inti:**
- Pangkat negatif = resiprokal ($\frac{1}{a^n}$); $a^0 = 1$ ($a \neq 0$).
- Syarat mutlak notasi ilmiah $a \times 10^n$: **$1 \le a < 10$**.`,
    },
  ],

  'smp8-teorema-pythagoras': [
    {
      title: 'Bunyi Teorema Pythagoras & Penentuan Jenis Segitiga (Kebalikannya)',
      content_md: String.raw`Pada **segitiga siku-siku** dengan panjang sisi penyiku $a, b$ dan **sisi miring / hipotenusa $c$** (selalu sisi terpanjang di depan sudut $90^\circ$), berlaku:

$$c^2 = a^2 + b^2 \qquad \Longleftrightarrow \qquad a^2 = c^2 - b^2 \qquad \text{atau} \qquad b^2 = c^2 - a^2$$

**Menentukan Jenis Segitiga dari Panjang Ketiga Sisi ($a \le b < c$):**
- Jika $c^2 = a^2 + b^2 \Rightarrow$ **Segitiga Siku-Siku** (ketiganya bilangan bulat disebut **Tripel Pythagoras**).
- Jika $c^2 < a^2 + b^2 \Rightarrow$ **Segitiga Lancip**.
- Jika $c^2 > a^2 + b^2 \Rightarrow$ **Segitiga Tumpul**.`,
    },
    {
      title: 'Perbandingan Segitiga Siku-Siku Sudut Istimewa (45° dan 30°–60°)',
      content_md: String.raw`Selain memakai akar kuadrat umum, dua segitiga siku-siku istimewa mempunyai rasio sisi tetap:
1. **Sudut $45^\circ - 45^\circ - 90^\circ$ (Siku-siku sama kaki / setengah persegi):**
   $$\text{Sisi penyiku} : \text{Sisi penyiku} : \text{Hipotenusa} = 1 : 1 : \sqrt{2}$$
2. **Sudut $30^\circ - 60^\circ - 90^\circ$ (Setengah segitiga sama sisi):**
   $$\text{Depan } 30^\circ : \text{Depan } 60^\circ : \text{Depan } 90^\circ = 1 : \sqrt{3} : 2$$

**Contoh Soal 1:** Sebuah tangga sepanjang $13\text{ m}$ bersandar pada dinding vertikal. Jika jarak ujung bawah tangga ke dinding adalah $5\text{ m}$, berapa tinggi ujung atas tangga dari tanah?
1. Tangga menjadi hipotenusa ($c = 13$), jarak datar alas ($a = 5$).
2. $t = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = \mathbf{12\text{ m}}$.`,
    },
    {
      title: 'Penerapan Jarak Dua Titik Koordinat & Kesalahan Menukar Hipotenusa',
      content_md: String.raw`Teorema Pythagoras langsung menghasilkan rumus jarak antara dua titik $A(x_1, y_1)$ dan $B(x_2, y_2)$ di bidang Kartesius:
$$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$

**Contoh Soal 2:** Hitung jarak antara titik $P(-2, 1)$ dan $Q(6, 7)$!
1. Selisih mendatar $\Delta x = 6 - (-2) = 8$; selisih tegak $\Delta y = 7 - 1 = 6$.
2. Jarak $PQ = \sqrt{8^2 + 6^2} = \sqrt{64 + 36} = \sqrt{100} = \mathbf{10\text{ satuan}}$.

> **Kesalahan yang Sering Terjadi:** Selalu menjumlahkan kuadrat kedua sisi yang diketahui tanpa memeriksa apakah sisi miringnya ($c$) sudah diketahui! Jika hipotenusa $c$ sudah diketahui, mencari sisi tegak wajib **mengurangkan** $c^2 - a^2$, bukan menjumlahkannya.

**Rangkuman Inti:**
- Sisi miring ($c$) selalu berada di seberang sudut $90^\circ$ dan merupakan sisi terpanjang.
- Cari sisi miring = tambah kuadrat; cari sisi penyiku = kurang kuadrat.`,
    },
  ],

  'smp8-persamaan-garis-lurus': [
    {
      title: 'Konsep Gradien (Kemiringan Garis, m) & Bentuk Persamaan Garis',
      content_md: String.raw`**Gradien ($m$)** menyatakan tingkat kemiringan suatu garis lurus (perbandingan perubahan tegak $\Delta y$ terhadap perubahan mendatar $\Delta x$):

1. **Melalui dua titik $(x_1, y_1)$ dan $(x_2, y_2)$:**
   $$m = \frac{y_2 - y_1}{x_2 - x_1}$$
2. **Dari bentuk eksplisit $y = mx + c$:** Gradiennya langsung angka koefisien $x$, yaitu **$m$**, dan garis memotong sumbu-$Y$ di $(0, c)$.
3. **Dari bentuk implisit $ax + by + c = 0$:**
   $$m = -\frac{a}{b}$$`,
    },
    {
      title: 'Hubungan Dua Garis (Sejajar vs Tegak Lurus) & Menyusun Persamaan Garis',
      content_md: String.raw`Misalkan garis pertama bergradien $m_1$ dan garis kedua bergradien $m_2$:
- **Sejajar ($\parallel$):** Gradiennya sama persis: **$m_1 = m_2$**.
- **Tegak Lurus ($\perp$):** Hasil kali gradiennya $-1$: **$m_1 \times m_2 = -1$** (atau $m_2 = -\frac{1}{m_1}$, lawan dan kebalikan).

**Menyusun Persamaan Garis bergradien $m$ melalui $(x_1, y_1)$:**
$$y - y_1 = m(x - x_1)$$

**Contoh Soal 1:** Tentukan persamaan garis yang melalui titik $(2, -3)$ dan **sejajar** dengan garis $2x + y - 5 = 0$!
1. Cari gradien garis awal: $m_1 = -\frac{a}{b} = -\frac{2}{1} = -2$.
2. Karena sejajar, gradien garis baru juga $m_2 = -2$.
3. Gunakan rumus titik-gradien melalui $(2, -3)$:
   $$y - (-3) = -2(x - 2) \implies y + 3 = -2x + 4 \implies \mathbf{y = -2x + 1}$$`,
    },
    {
      title: 'Garis Tegak Lurus, Garis Khusus & Kesalahan Tanda Gradien',
      content_md: String.raw`Dua garis khusus di bidang Kartesius:
- Garis mendatar ($y = k$) memiliki gradien **$m = 0$**.
- Garis vertikal ($x = k$) memiliki gradien **tidak terdefinisi**.

**Contoh Soal 2:** Garis $l$ melalui titik $(4, 5)$ dan **tegak lurus** terhadap garis $y = \frac{2}{3}x - 1$. Tentukan persamaan garis $l$!
1. Gradien garis awal $m_1 = \frac{2}{3}$. Karena tegak lurus: $m_2 = -\frac{1}{2/3} = -\frac{3}{2}$.
2. Substitusi ke $y - 5 = -\frac{3}{2}(x - 4) \Rightarrow y - 5 = -\frac{3}{2}x + 6 \Rightarrow \mathbf{y = -\frac{3}{2}x + 11}$ (atau $3x + 2y - 22 = 0$).

> **Kesalahan yang Sering Terjadi:** Langsung mengambil koefisien $x$ pada bentuk implisit $2x + 3y = 6$ sebagai gradien ($m = 2$, keliru!). Pada $ax + by = c$, $y$ belum sendirian sehingga wajib memakai $m = -\frac{a}{b} = -\frac{2}{3}$.

**Rangkuman Inti:**
- Rumus gradien dua titik: $\frac{y_2 - y_1}{x_2 - x_1}$ (selisih $y$ di pembilang, selisih $x$ di penyebut).
- Sejajar $\Rightarrow m_1 = m_2$; Tegak lurus $\Rightarrow m_1 \cdot m_2 = -1$.`,
    },
  ],

  'smp8-relasi-dan-fungsi': [
    {
      title: 'Pengertian Relasi, Fungsi (Pemetaan), Domain, Kodomain & Range',
      content_md: String.raw`**Relasi** dari himpunan $A$ ke $B$ adalah aturan pemasangan anggota $A$ dengan anggota $B$ (dapat disajikan via diagram panah, himpunan pasangan berurutan, dan koordinat Kartesius).

**Fungsi (Pemetaan)** adalah relasi khusus di mana **SETIAP anggota himpunan $A$ (Domain) dipasangkan dengan TEPAT SATU anggota himpunan $B$ (Kodomain)**.
- Syarat mutlak fungsi: Anggota $A$ **tidak boleh jomblo** (kosong) dan **tidak boleh selingkuh** (memiliki lebih dari $1$ panah/pasangan)!
- **Domain:** Daerah asal ($A$). **Kodomain:** Daerah kawan ($B$). **Range:** Himpunan anggota $B$ yang benar-benar mendapat pasangan.
- **Banyaknya fungsi** yang mungkin dari $A$ ke $B$: **$n(B)^{n(A)}$**; sedangkan **korespondensi satu-satu** ($n(A)=n(B)=n$): **$n!$**.`,
    },
    {
      title: 'Notasi Fungsi, Menghitung Nilai Fungsi & Mencari Rumus f(x) = ax + b',
      content_md: String.raw`Jika fungsi ditulis sebagai $f: x \mapsto ax + b$ atau $f(x) = ax + b$, kita dapat mencari nilai $f(k)$ dengan mengganti variabel $x$ oleh $k$. Sebaliknya, jika diketahui nilai $f(x_1)$ dan $f(x_2)$, kita dapat mencari $a$ dan $b$:
$$a = \frac{f(x_2) - f(x_1)}{x_2 - x_1}$$

**Contoh Soal 1:** Diketahui fungsi linear $f(x) = ax + b$ dengan $f(2) = 7$ dan $f(5) = 19$. Tentukan nilai $f(10)$!
1. Hitung nilai $a$: $a = \frac{19 - 7}{5 - 2} = \frac{12}{3} = 4$.
2. Substitusi ke $f(2) = 7$: $4(2) + b = 7 \Rightarrow 8 + b = 7 \Rightarrow b = -1$. Jadi $f(x) = 4x - 1$.
3. Maka $f(10) = 4(10) - 1 = \mathbf{39}$.`,
    },
    {
      title: 'Uji Fungsi pada Grafik & Kesalahan Membalik Rumus n(B)ⁿ⁽ᴬ⁾',
      content_md: String.raw`Pada grafik Kartesius, suatu kurva adalah fungsi jika memenuhi **Uji Garis Vertikal**: setiap garis vertikal yang ditarik memotong grafik di paling banyak satu titik.

**Contoh Soal 2:** Diketahui $f(3x - 1) = 6x + 5$. Tentukan nilai $f(5)$!
1. Jangan langsung memasukkan $x = 5$! Cari dulu $x$ yang membuat isi di dalam kurung bernilai $5$:
   $$3x - 1 = 5 \implies 3x = 6 \implies x = 2$$
2. Substitusi $x = 2$ ke ruas kanan: $f(5) = 6(2) + 5 = \mathbf{17}$.

> **Kesalahan yang Sering Terjadi:** Memasukkan $x = 5$ langsung pada soal tipe $f(3x - 1) = 6x + 5$ (seharusnya samakan isi kurung dengan $5$ dulu!), serta tertukar rumus banyak pemetaan dari $A$ ke $B$ menjadi $n(A)^{n(B)}$ padahal yang benar adalah **$n(B)^{n(A)}$**.

**Rangkuman Inti:**
- Syarat fungsi hanya membatasi himpunan asal $A$: setiap elemen $A$ punya **tepat $1$ pasangan** di $B$.
- Pada bentuk $f(g(x))$, samakan $g(x)$ dengan target angka sebelum substitusi.`,
    },
  ],

  'smp8-spldv': [
    {
      title: 'Konsep Sistem Persamaan Linear Dua Variabel (SPLDV) & Tiga Metode Solusi',
      content_md: String.raw`**SPLDV** terdiri dari dua persamaan linear yang melibatkan dua variabel yang sama ($x$ dan $y$):
$$\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$$

Tiga metode standar menyelesaikannya:
1. **Metode Grafik:** Mencari koordinat titik potong kedua garis lurus.
2. **Metode Substitusi:** Mengubah satu persamaan menjadi $y = \dots$ (atau $x = \dots$), lalu memasukkan ke persamaan kedua.
3. **Metode Eliminasi:** Menyamakan koefisien salah satu variabel lalu menjumlahkan/mengurangkan kedua persamaan untuk menghilangkannya (gabungan Eliminasi + Substitusi paling sering dipakai).`,
    },
    {
      title: 'Menyelesaikan SPLDV dengan Metode Campuran (Eliminasi + Substitusi)',
      content_md: String.raw`Aturan tanda saat mengeliminasi variabel berkoefisien sama besar:
- Jika tandanya **sama** ($+$ dan $+$ atau $-$ dan $-$), **kurangkan** kedua persamaan.
- Jika tandanya **berlawanan** ($+$ dan $-$), **jumlahkan** kedua persamaan.

**Contoh Soal 1:** Tentukan himpunan penyelesaian dari $\begin{cases} 3x + 2y = 12 \\ 2x - y = 1 \end{cases}$.
1. **Eliminasi $y$:** Kalikan persamaan kedua dengan $2$ menjadi $4x - 2y = 2$.
2. Karena koefisien $y$ adalah $+2y$ dan $-2y$ (tanda berlawanan), **jumlahkan** keduanya:
   $$(3x + 2y) + (4x - 2y) = 12 + 2 \implies 7x = 14 \implies \mathbf{x = 2}$$
3. **Substitusi** $x = 2$ ke $2x - y = 1$: $2(2) - y = 1 \Rightarrow 4 - y = 1 \Rightarrow \mathbf{y = 3}$. Jadi $\text{HP} = \{(2, 3)\}$.`,
    },
    {
      title: 'Aplikasi Soal Cerita SPLDV & Kesalahan Kurang Mengalikan Ruas Kanan',
      content_md: String.raw`Saat memodelkan soal cerita (harga tiket, banyak kendaraan bermotor roda $2$ & roda $4$, usia, atau keliling), selalu tuliskan definisi $x$ dan $y$ dengan jelas di awal agar jawaban akhir tidak tertukar.

**Contoh Soal 2:** Di tempat parkir terdapat $30$ kendaraan terdiri atas motor (roda $2$) dan mobil (roda $4$). Jika jumlah seluruh roda adalah $84$ buah, berapakah banyak mobil?
1. Misal banyak motor $= x$ dan banyak mobil $= y$:
   $$x + y = 30 \qquad \text{dan} \qquad 2x + 4y = 84 \;\;(\div 2 \Rightarrow x + 2y = 42)$$
2. Eliminasi $x$ dengan mengurangkan persamaan kedua dan pertama:
   $$(x + 2y) - (x + y) = 42 - 30 \implies \mathbf{y = 12\text{ mobil}}$$

> **Kesalahan yang Sering Terjadi:** Saat mengalikan satu persamaan pada metode eliminasi (misal $\times 2$), siswa lupa ikut mengalikan **konstanta di ruas kanan**, serta salah tanda saat mengurangkan bilangan negatif seperti $2y - (-2y) = 0$ (padahal $2y - (-2y) = 4y$!).

**Rangkuman Inti:**
- Pada eliminasi: **tanda sama $\rightarrow$ dikurang**; **tanda beda $\rightarrow$ ditambah**.
- Wajib uji kembali pasangan $(x, y)$ ke kedua persamaan awal.`,
    },
  ],

  'smp8-statistika-peluang-dasar': [
    {
      title: 'Ukuran Pemusatan, Kuartil (Q1, Q2, Q3) & Jangkauan Interkuartil',
      content_md: String.raw`Di kelas 8, pemahaman ukuran data diperluas dengan **ukuran penyebaran berbasis kuartil** setelah data diurutkan dari terkecil ke terbesar:

- **Kuartil Tengah ($Q_2$):** Sama dengan **Median** (membagi data menjadi dua separuh yang sama).
- **Kuartil Bawah ($Q_1$):** Nilai tengah dari belahan data sebelah kiri.
- **Kuartil Atas ($Q_3$):** Nilai tengah dari belahan data sebelah kanan.
- **Jangkauan (Range):** $X_{\max} - X_{\min}$.
- **Jangkauan Interkuartil (Hamparan, $H$):** $H = Q_3 - Q_1$ &nbsp;|&nbsp; **Simpangan Kuartil:** $Q_d = \frac{1}{2}(Q_3 - Q_1)$.

**Rata-Rata Gabungan:** $\bar{x}_{\text{gab}} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2}{n_1 + n_2}$.`,
    },
    {
      title: 'Peluang Teoretik vs Peluang Empirik & Ruang Sampel',
      content_md: String.raw`- **Ruang Sampel ($S$):** Himpunan semua kemungkinan hasil yang dapat terjadi dari suatu percobaan (kardinalitasnya $n(S)$). Contoh: $1$ dadu ($n(S)=6$), $2$ koin ($n(S)=2^2=4$), $2$ dadu ($n(S)=6^2=36$).
- **Peluang Teoretik Kejadian $A$:**
  $$P(A) = \frac{n(A)}{n(S)}, \qquad \text{dengan batas } 0 \le P(A) \le 1$$
- **Peluang Empirik (Frekuensi Relatif):** $P_{\text{emp}}(A) = \frac{\text{Banyak muncul } A}{\text{Total percobaan}}$.
- **Komplemen Kejadian:** $P(A^c) = 1 - P(A)$.

**Contoh Soal 1:** Pada pelemparan dua buah dadu setimbang sekaligus, berapakah peluang munculnya mata dadu berjumlah **$9$**?
1. Banyak seluruh pasangan $(d_1, d_2)$ adalah $n(S) = 6 \times 6 = 36$.
2. Pasangan berjumlah $9$: $\{(3, 6), (4, 5), (5, 4), (6, 3)\} \Rightarrow n(A) = 4$.
3. Peluang: $P(A) = \frac{4}{36} = \mathbf{\frac{1}{9}}$.`,
    },
    {
      title: 'Rata-Rata Gabungan & Kesalahan Menganggap Pasangan (3, 6) = (6, 3)',
      content_md: String.raw`Dalam pelemparan $2$ dadu atau $2$ uang logam, urutan benda ke-$1$ dan ke-$2$ dianggap **berbeda** (contoh $(3,6)$ berbeda dari $(6,3)$), sehingga total ruang sampel $2$ dadu adalah $36$.

**Contoh Soal 2:** Nilai rata-rata kelas A ($20$ siswa) adalah $78$ dan nilai rata-rata kelas B ($30$ siswa) adalah $83$. Berapakah rata-rata nilai gabungan seluruh siswa?
1. Jangan sekadar dirata-ratakan $\frac{78+83}{2}$ karena jumlah siswanya berbeda!
2. Hitung rata-rata berbobot:
$$\bar{x}_{\text{gab}} = \frac{(20 \times 78) + (30 \times 83)}{20 + 30} = \frac{1560 + 2490}{50} = \frac{4050}{50} = \mathbf{81}$$

> **Kesalahan yang Sering Terjadi:** Merata-ratakan langsung dua nilai mean tanpa mengalikan bobot jumlah siswanya, serta mencatat peluang bernilai $> 1$ atau negatif (padahal peluang selalu di antara $0$ dan $1$).

**Rangkuman Inti:**
- Data wajib diurutkan sebelum menentukan $Q_1, Q_2, Q_3$.
- Peluang kejadian $A$ selalu $\frac{n(A)}{n(S)}$ dengan nilai $0 \le P(A) \le 1$.`,
    },
  ],

  // ======================== KELAS 9 SMP (5 Topik) ========================
  'smp9-spldv-lanjutan': [
    {
      title: 'Tiga Kondisi Geometris SPLDV (Satu Solusi, Tanpa Solusi, Tak Hingga)',
      content_md: String.raw`Pada tingkat lanjutan (kelas 9 & IGCSE), kita menganalisis sistem $\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$ baik dengan **metode grafik, substitusi pecahan/parameter, maupun identifikasi banyaknya solusi**:

| Kondisi Koefisien | Kedudukan Dua Garis | Banyak Solusi |
| :--- | :--- | :--- |
| $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ | **Berpotongan** di satu titik | **Tepat $1$ solusi** (unik) |
| $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$ | **Sejajar** dan tidak pernah bertemu | **Tidak ada solusi** ($\emptyset$) |
| $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ | **Berimpit** (dua garis yang sama) | **Tak hingga banyak solusi** |`,
    },
    {
      title: 'SPLDV Bentuk Pecahan (1/x, 1/y) & Sistem dengan Parameter',
      content_md: String.raw`Sistem persamaan non-linear yang berbentuk $\frac{a}{x} + \frac{b}{y} = c$ dapat diubah menjadi SPLDV biasa menggunakan **pemisalan variabel baru**:
$$\text{Misalkan } p = \frac{1}{x} \quad \text{dan} \quad q = \frac{1}{y} \qquad (x, y \neq 0)$$

Selesaikan untuk $(p, q)$ dengan eliminasi/substitusi seperti biasa, lalu balikkan kembali $x = \frac{1}{p}$ dan $y = \frac{1}{q}$.

**Contoh Soal 1:** Tentukan penyelesaian dari sistem $\frac{2}{x} + \frac{3}{y} = 2$ dan $\frac{4}{x} - \frac{3}{y} = 1$.
1. Misal $p = \frac{1}{x}$ dan $q = \frac{1}{y}$, sistem menjadi $2p + 3q = 2$ dan $4p - 3q = 1$.
2. Jumlahkan kedua persamaan untuk mengeliminasi $q$: $6p = 3 \Rightarrow p = \frac{1}{2} \implies \mathbf{x = 2}$.
3. Substitusi $p = \frac{1}{2}$ ke $2p + 3q = 2$: $1 + 3q = 2 \Rightarrow q = \frac{1}{3} \implies \mathbf{y = 3}$.`,
    },
    {
      title: 'Soal Aplikasi Kecepatan/Arus & Kesalahan Tidak Membalik Pemisalan',
      content_md: String.raw`Aplikasi SPLDV lanjutan yang umum diuji adalah **kecepatan perahu searah/berlawanan arus** ($v_{\text{searah}} = v_p + v_a$ dan $v_{\text{melawan}} = v_p - v_a$), **campuran larutan**, serta **kerja bersama**.

**Contoh Soal 2:** Tentukan nilai $k$ agar sistem $\begin{cases} kx + 4y = 10 \\ 3x + 2y = 5 \end{cases}$ memiliki **tak hingga banyak solusi**!
1. Syarat garis berimpit (tak hingga solusi): $\frac{k}{3} = \frac{4}{2} = \frac{10}{5}$.
2. Karena $\frac{4}{2} = 2$ dan $\frac{10}{5} = 2$, maka $\frac{k}{3} = 2 \implies \mathbf{k = 6}$.

> **Kesalahan yang Sering Terjadi:** Setelah menemukan nilai pemisalan $p = \frac{1}{x}$ dan $q = \frac{1}{y}$, siswa langsung menuliskan $(p, q)$ sebagai nilai $(x, y)$ dan lupa membalikkan nilainya kembali!

**Rangkuman Inti:**
- Rasio koefisien menentukan apakah dua garis berpotongan ($1$ solusi), sejajar ($0$ solusi), atau berimpit ($\infty$ solusi).
- Untuk pecahan $\frac{1}{x}, \frac{1}{y}$, gunakan pemisalan $p, q$ lalu balikkan kembali di langkah akhir.`,
    },
  ],

  'smp9-bangun-ruang': [
    {
      title: 'Rumus Volume & Luas Permukaan Sisi Lengkung (Tabung, Kerucut, Bola)',
      content_md: String.raw`Selain prisma & limas sisi datar, materi kelas 9 mendalami **bangun ruang sisi lengkung** dan hubungannya terhadap perubahan jari-jari/tinggi:

| Bangun Ruang | Volume ($V$) | Luas Selimut / Sisi Lengkung | Luas Permukaan Total ($LP$) |
| :--- | :--- | :--- | :--- |
| **Tabung** ($r, t$) | $\pi r^2 t$ | $2\pi r t$ | $2\pi r (r + t)$ |
| **Kerucut** ($r, t, s$) | $\frac{1}{3} \pi r^2 t$ | $\pi r s$ | $\pi r (r + s)$ |
| **Bola** ($r$) | $\frac{4}{3} \pi r^3$ | $4\pi r^2$ | $4\pi r^2$ (belahan padat: $3\pi r^2$) |

Pada **kerucut**, garis pelukis $s$, jari-jari $r$, dan tinggi $t$ selalu membentuk segitiga siku-siku dengan $s$ sebagai hipotenusa:
$$s^2 = r^2 + t^2$$`,
    },
    {
      title: 'Membiarkan π sebagai Simbol & Menghitung Bangun Sisi Lengkung Gabungan',
      content_md: String.raw`Pada tingkat SMP–SMA, jawaban volume atau luas permukaan sering kali cukup dinyatakan **dalam $\pi$** (misal $144\pi\text{ cm}^3$) agar presisi eksak tanpa pembulatan!
Untuk **bangun ruang gabungan** (misal peluru = tabung + kerucut, atau kapsul = tabung + dua setengah bola):
- **Volume Gabungan:** Jumlahkan langsung volume setiap bagian penyusunnya.
- **Luas Permukaan Gabungan:** Jumlahkan **hanya kulit luar yang tampak** — bagian lingkaran sambungan di dalam **tidak dihitung**!

**Contoh Soal 1:** Sebuah kerucut memiliki jari-jari alas $6\text{ cm}$ dan tinggi $8\text{ cm}$. Tentukan luas seluruh permukaan kerucut tersebut dalam $\pi$!
1. Hitung garis pelukis $s$ dengan Pythagoras: $s = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = 10\text{ cm}$.
2. Gunakan $LP = \pi r(r + s) = \pi (6)(6 + 10) = 6 \times 16 \pi = \mathbf{96\pi\text{ cm}^2}$.`,
    },
    {
      title: 'Perbandingan Volume saat r Diperbesar & Kesalahan t vs s serta Belahan Bola',
      content_md: String.raw`Jika jari-jari diperbesar $k$ kali ($r' = kr$) dengan tinggi tetap, volume tabung/kerucut membesar **$k^2$** kali, sedangkan volume bola membesar **$k^3$** kali.

**Contoh Soal 2:** Sebuah kubah setengah bola padat terbuat dari besi berjari-jari $7\text{ cm}$. Berapa $\text{cm}^2$ luas seluruh permukaan belahan bola padat tersebut? ($\pi = \frac{22}{7}$)
1. Kulit lengkung setengah bola $= \frac{1}{2}(4\pi r^2) = 2\pi r^2$.
2. Karena **padat**, ada tambahan alas tutup lingkaran datar ($+\pi r^2$), total menjadi **$3\pi r^2$**!
3. Hitung: $3 \times \frac{22}{7} \times 7 \times 7 = 3 \times 22 \times 7 = \mathbf{462\text{ cm}^2}$.

> **Kesalahan yang Sering Terjadi:** Memasukkan panjang garis pelukis $s$ langsung ke rumus volume kerucut $\frac{1}{3}\pi r^2 t$ (padahal rumus volume membutuhkan **tinggi tegak $t$**, bukan $s$!), serta mengira luas permukaan setengah bola **padat** adalah $2\pi r^2$ (lupa menambahkan luas bidang potong lingkaran $\pi r^2$).

**Rangkuman Inti:**
- Volume kerucut memakai $t$; luas selimut kerucut memakai $s = \sqrt{r^2 + t^2}$.
- Setengah bola berongga $= 2\pi r^2$; setengah bola padat $= 3\pi r^2$.`,
    },
  ],

  'smp9-transformasi-geometri': [
    {
      title: 'Empat Jenis Transformasi Geometri pada Bidang Kartesius',
      content_md: String.raw`Transformasi geometri memindahkan atau mengubah ukuran titik $P(x, y)$ menjadi bayangan $P'(x', y')$. Ada $3$ transformasi **isometri** (ukuran dan bentuk tidak berubah) dan $1$ transformasi pengubah ukuran (**dilatasi**):

1. **Translasi (Pergeseran) $T\binom{a}{b}$:**
   $$(x, y) \longrightarrow (x + a,\; y + b)$$
2. **Refleksi (Pencerminan):** Membalik posisi terhadap sumbu atau garis tertentu dengan jarak tegak lurus yang sama.
3. **Rotasi (Perputaran):** Memutar titik sejauh sudut $\theta$ terhadap pusat $(0,0)$ atau $(a,b)$ (positif = **berlawanan** arah jarum jam; negatif = **searah** jarum jam).
4. **Dilatasi $[P, k]$:** Memperbesar/memperkecil jarak terhadap pusat sebesar faktor skala $k$. Untuk pusat $(0,0)$:
   $$(x, y) \longrightarrow (kx,\; ky)$$`,
    },
    {
      title: 'Tabel Rumus Lengkap Refleksi & Rotasi Pusat O(0, 0)',
      content_md: String.raw`Ringkasan koordinat bayangan titik $A(x, y)$ terhadap pusat $(0,0)$:

| Jenis Transformasi | Bayangan $A'(x', y')$ | Keterangan / Pusat |
| :--- | :---: | :--- |
| Refleksi sumbu-$X$ | $(x, -y)$ | $x$ tetap, $y$ berbalik tanda |
| Refleksi sumbu-$Y$ | $(-x, y)$ | $y$ tetap, $x$ berbalik tanda |
| Refleksi garis $y = x$ | $(y, x)$ | Tukar $x$ dan $y$ |
| Refleksi garis $y = -x$ | $(-y, -x)$ | Tukar dan balik tanda |
| Refleksi garis $x = h$ / $y = k$ | $(2h - x, y)$ / $(x, 2k - y)$ | Cermin vertikal/horizontal |
| Rotasi $+90^\circ$ (atau $-270^\circ$) | $(-y, x)$ | Berlawanan jarum jam |
| Rotasi $-90^\circ$ (atau $+270^\circ$) | $(y, -x)$ | Searah jarum jam |
| Rotasi $\pm 180^\circ$ | $(-x, -y)$ | Sama untuk dua arah |

**Contoh Soal 1:** Titik $A(-3, 5)$ dicerminkan terhadap garis $y = x$, kemudian dirotasikan $90^\circ$ berlawanan arah jarum jam terhadap pusat $O(0,0)$. Tentukan bayangan akhirnya!
1. Refleksi $y = x$: $A(-3, 5) \rightarrow A'(5, -3)$.
2. Rotasi $+90^\circ$ ($O$): $(x, y) \to (-y, x) \implies A''(-(-3), 5) = \mathbf{(3, 5)}$.`,
    },
    {
      title: 'Dilatasi Pusat (a, b) & Kesalahan Arah Rotasi',
      content_md: String.raw`Jika pusat rotasi atau dilatasi bukan $(0, 0)$, melainkan titik $P(a, b)$, geser dulu ke titik pusat, transformasikan, lalu tambahkan kembali $(a, b)$:
- **Dilatasi $[P(a,b), k]$:** $x' = k(x - a) + a$ dan $y' = k(y - b) + b$.
- **Luas Bayangan Dilatasi:** Jika suatu bangun berluas $L$ didilatasi dengan skala $k$, luas bayangannya menjadi **$k^2 \times L$**.

**Contoh Soal 2:** Titik $B(4, -2)$ didilatasikan dengan faktor skala $k = 3$ terhadap pusat $P(1, 2)$. Tentukan koordinat bayangan $B'$!
1. $x' = 3(4 - 1) + 1 = 3(3) + 1 = 10$.
2. $y' = 3(-2 - 2) + 2 = 3(-4) + 2 = -10$.
3. Jadi koordinat bayangannya adalah **$(10, -10)$**.

> **Kesalahan yang Sering Terjadi:** Tertukar arah rotasi $+90^\circ$ (berlawanan jarum jam $\to (-y, x)$) dengan $-90^\circ$ (searah jarum jam $\to (y, -x)$), serta memakai rumus cermin $x = h$ menjadi $(h - x, y)$ padahal seharusnya **$(2h - x, y)$**.

**Rangkuman Inti:**
- Translasi = tambah $(+a, +b)$; Dilatasi pusat $(0,0)$ = kali $(kx, ky)$.
- Sudut rotasi positif berarti **berlawanan arah jarum jam**.`,
    },
  ],

  'smp9-peluang-frekuensi-harapan': [
    {
      title: 'Peluang Kejadian Sederhana, Komplemen & Frekuensi Harapan (Fh)',
      content_md: String.raw`**Frekuensi Harapan ($F_h$)** adalah taksiran banyaknya kali kejadian $A$ diperkirakan muncul apabila suatu percobaan diulang sebanyak **$N$ kali**:

$$F_h(A) = P(A) \times N$$

Sedangkan peluang **kejadian komplemen ($A^c$, kejadian "bukan $A$")** sangat mempermudah soal *"paling sedikit satu"* atau *"bukan..."*:
$$P(\text{bukan } A) = 1 - P(A)$$`,
    },
    {
      title: 'Kejadian Majemuk Dasar (Aturan "ATAU" & "DAN" Independen)',
      content_md: String.raw`Dalam menggabungkan dua kejadian $A$ dan $B$:
1. **Aturan Penjumlahan ("ATAU" — Kejadian Saling Lepas):** Jika $A$ dan $B$ tidak mungkin terjadi bersamaan ($A \cap B = \emptyset$), maka:
   $$P(A \text{ atau } B) = P(A) + P(B)$$
   Jika ada irisan (tidak saling lepas): $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
2. **Aturan Perkalian ("DAN" — Kejadian Saling Bebas):** Jika kejadian pertama tidak memengaruhi hasil kejadian kedua (misalnya melempar koin dan dadu bersamaan, atau pengambilan **dengan pengembalian**):
   $$P(A \text{ dan } B) = P(A) \times P(B)$$

**Contoh Soal 1:** Sebuah dadu dilempar sebanyak $180$ kali. Berapakah frekuensi harapan munculnya mata dadu **faktor dari $6$**?
1. Faktor dari $6$ adalah $\{1, 2, 3, 6\} \Rightarrow n(A) = 4$, $n(S) = 6$, maka $P(A) = \frac{4}{6} = \frac{2}{3}$.
2. Frekuensi harapan $F_h = \frac{2}{3} \times 180 = \mathbf{120\text{ kali}}$.`,
    },
    {
      title: 'Pengambilan Tanpa Pengembalian & Kesalahan Menghitung Irisan',
      content_md: String.raw`Jika mengambil $2$ bola secara berurutan **tanpa pengembalian**, jumlah total bola di pengambilan kedua berkurang $1$!

**Contoh Soal 2:** Tiga buah koin dilempar bersamaan sebanyak $160$ kali. Berapakah frekuensi harapan munculnya **paling sedikit $1$ sisi Gambar**?
1. Ruang sampel $3$ koin memiliki $n(S) = 2^3 = 8$ hasil.
2. Daripada menghitung $1, 2,$ dan $3$ gambar satu per satu, gunakan komplemen ("tidak ada gambar sama sekali" = hanya $\{AAA\}$, berpeluang $\frac{1}{8}$):
   $$P(\text{minimal } 1 \text{ Gambar}) = 1 - \frac{1}{8} = \frac{7}{8}$$
3. Frekuensi harapan $= \frac{7}{8} \times 160 = \mathbf{140\text{ kali}}$.

> **Kesalahan yang Sering Terjadi:** Menjawab frekuensi harapan dalam bentuk pecahan peluang ($\frac{7}{8}$) alih-alih mengalikannya dengan banyak percobaan ($N$), serta lupa mengurangi penyebut saat pengambilan kedua dilakukan **tanpa pengembalian**.

**Rangkuman Inti:**
- Frekuensi harapan $= P(A) \times N$ (hasilnya berupa perkiraan banyak kejadian, bukan $0\text{–}1$).
- Gunakan komplemen $1 - P(A^c)$ untuk soal *"paling sedikit satu"*.`,
    },
  ],

  'smp9-persamaan-fungsi-kuadrat': [
    {
      title: 'Bentuk Baku Persamaan Kuadrat & Tiga Cara Mencari Akar-Akarnya',
      content_md: String.raw`**Persamaan kuadrat** memiliki bentuk umum **$ax^2 + bx + c = 0$** dengan syarat wajib $a \neq 0$. Akar-akar ($x_1, x_2$) dapat dicari dengan $3$ cara:

1. **Pemfaktoran:** Untuk $x^2 + bx + c = 0$, cari $p, q$ sehingga $p + q = b$ dan $p \cdot q = c$, lalu tulis $(x + p)(x + q) = 0$.
2. **Melengkapkan Kuadrat Sempurna:** Mengubah ruas kiri menjadi $(x + \frac{b}{2a})^2 = \dots$
3. **Rumus Kuadratik (Rumus ABC — berlaku universal):**
   $$x_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

Nilai dalam akar disebut **Diskriminan ($D = b^2 - 4ac$)**:
- $D > 0 \Rightarrow 2$ akar real berbeda; $D = 0 \Rightarrow 1$ akar kembar; $D < 0 \Rightarrow$ tidak punya akar real.`,
    },
    {
      title: 'Jumlah & Hasil Kali Akar (Teorema Vieta) serta Sifat Grafik Parabola',
      content_md: String.raw`Tanpa harus mencari $x_1$ dan $x_2$ secara terpisah, dari $ax^2 + bx + c = 0$ langsung berlaku:
$$x_1 + x_2 = -\frac{b}{a} \qquad \text{dan} \qquad x_1 \cdot x_2 = \frac{c}{a}$$

Pada **Fungsi Kuadrat $f(x) = ax^2 + bx + c$** (grafik berupa parabola):
- Jika $a > 0$, parabola terbuka ke **atas** (punya nilai minimum); jika $a < 0$, terbuka ke **bawah** (nilai maksimum).
- **Sumbu Simetri & Titik Puncak $(x_p, y_p)$:**
  $$x_p = -\frac{b}{2a} \qquad \text{dan} \qquad y_p = f(x_p) = -\frac{D}{4a}$$

**Contoh Soal 1:** Tentukan akar-akar persamaan $2x^2 - 5x - 12 = 0$!
1. Kalikan $a \cdot c = 2 \cdot (-12) = -24$. Cari dua bilangan hasil kalinya $-24$ dan jumlahnya $-5$: yaitu $-8$ dan $+3$.
2. Faktorkan dengan membagi $2$: $\frac{(2x - 8)(2x + 3)}{2} = 0 \Rightarrow (x - 4)(2x + 3) = 0$.
3. Akar-akarnya adalah $\mathbf{x_1 = 4}$ dan $\mathbf{x_2 = -\frac{3}{2}}$.`,
    },
    {
      title: 'Menyusun Persamaan Kuadrat Baru & Kesalahan Melupakan Nol di Ruas Kanan',
      content_md: String.raw`Jika akar-akar suatu persamaan kuadrat adalah $\alpha$ dan $\beta$, persamaannya adalah:
$$x^2 - (\alpha + \beta)x + (\alpha \cdot \beta) = 0$$

**Contoh Soal 2:** Tentukan koordinat titik puncak grafik fungsi kuadrat $f(x) = x^2 - 6x + 5$!
1. Identifikasi $a = 1, b = -6, c = 5$.
2. Sumbu simetri: $x_p = -\frac{-6}{2(1)} = 3$.
3. Nilai optimum: $y_p = f(3) = 3^2 - 6(3) + 5 = 9 - 18 + 5 = -4$.
4. Jadi koordinat titik puncaknya adalah **$(3, -4)$** (nilai minimum).

> **Kesalahan yang Sering Terjadi:** Memfaktorkan persamaan kuadrat saat ruas kanan **belum nol** (misal $(x-2)(x-3) = 6 \Rightarrow x=2$ atau $3$, padahal harus dijabarkan dan dipindah ruas menjadi $= 0$ dulu!), serta lupa tanda minus pada $x_1 + x_2 = -\frac{b}{a}$ dan $x_p = -\frac{b}{2a}$.

**Rangkuman Inti:**
- Selalu buat satu ruas $= 0$ sebelum memfaktorkan atau memakai rumus ABC.
- $D = b^2 - 4ac$ menentukan jumlah akar real; $x_p = -\frac{b}{2a}$ adalah titik puncak parabola.`,
    },
  ],
};

module.exports = { SMP_K7_K9_CONCEPTS };
