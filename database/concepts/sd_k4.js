/**
 * Materi Paham Konsep SD Kelas 4 (14 Topik x 3 Modul = 42 Modul Konsep)
 */

const SD_K4_CONCEPTS = {
  'sd4-perkalian-dan-pembagian-multidigit': [
    {
      title: 'Perkalian Bilangan Multidigit (2×2 dan 3×2 Digit)',
      content_md: String.raw`Perkalian dua bilangan berdigit banyak dapat dipahami melalui **Model Luas (Area Model)** maupun **Cara Bersusun Panjang/Pendek**. Kuncinya adalah nilai tempat:

$$\overline{ab} \times \overline{cd} = (10a + b)(10c + d)$$

Saat mengalikan secara bersusun, misalnya $34 \times 26$:
1. **Baris 1:** Kalikan $34$ dengan satuan pengali ($6$): $34 \times 6 = 204$.
2. **Baris 2:** Kalikan $34$ dengan puluhan pengali ($20$): $34 \times 2 = 68$, digeser satu posisi ke kiri (bernilai $680$).
3. Jumlahkan kedua baris: $204 + 680 = \mathbf{884}$.`,
    },
    {
      title: 'Pembagian Multidigit Bersusun (Porogapit Puluhan)',
      content_md: String.raw`Pada pembagian oleh bilangan dua digit (misalnya $\div 12$ atau $\div 25$), lakukan taksiran perkalian pembagi terlebih dahulu sebelum menurunkan angka berikutnya.

**Langkah Porogapit:**
1. Ambil digit terdepan secukupnya hingga nilainya $\ge$ pembagi.
2. Cari kelipatan pembagi terbesar yang $\le$ bilangan yang dibagi.
3. Kurangkan, lalu turunkan tepat $1$ digit berikutnya.
4. **Penting:** Jika setelah menurunkan $1$ digit hasilnya tetap $<$ pembagi, **wajib tulis $0$ di hasil atas** sebelum menurunkan digit selanjutnya!

**Contoh Soal 1:** Hitunglah hasil dari $425 \times 18$.
1. $425 \times 8 = 3.400$.
2. $425 \times 10 = 4.250$.
3. Jumlahkan: $3.400 + 4.250 = \mathbf{7.650}$.`,
    },
    {
      title: 'Pembagian Bersisa & Kesalahan Lupa Angka Nol di Hasil Bagi',
      content_md: String.raw`Memeriksa kembali jawaban pembagian dilakukan lewat operasi kebalikannya: $\text{Hasil} \times \text{Pembagi} + \text{Sisa} = \text{Bilangan Awal}$.

**Contoh Soal 2:** Sebuah gudang menyimpan $2.496$ botol air mineral yang akan dikemas ke dalam dus berisi $24$ botol. Berapa dus yang dihasilkan?
1. Ambil dua angka depan ($24$): $24 \div 24 = 1$ (sisa $0$).
2. Turunkan $9$: $9 \div 24 = 0$ (tulis **$0$** di hasil atas!), sisa tetap $9$.
3. Turunkan $6$ sehingga menjadi $96$: $96 \div 24 = 4$.
4. Jadi terdapat **$104$ dus** ($24 \times 104 = 2.496$).

> **Kesalahan yang Sering Terjadi:** Lupa menuliskan angka **$0$** saat angka yang diturunkan lebih kecil daripada pembagi (menjawab $2.496 \div 24 = 14$, padahal $14 \times 24 = 336$), serta lupa menggeser hasil baris kedua ke kiri pada perkalian bersusun.

**Rangkuman Inti:**
- Baris kedua pada perkalian bersusun oleh puluhan **harus digeser $1$ kolom ke kiri** (atau tambahkan $0$ di belakang).
- Setiap angka yang diturunkan pada porogapit wajib menghasilkan $1$ digit di bagian atas.`,
    },
  ],

  'sd4-kelipatan-dan-faktor': [
    {
      title: 'Mengenal Kelipatan, Faktor & Bilangan Prima',
      content_md: String.raw`**Kelipatan** suatu bilangan adalah hasil perkalian bilangan tersebut dengan bilangan asli ($1, 2, 3, \dots$).
- Kelipatan $6$: $6, 12, 18, 24, 30, \dots$

**Faktor (Pembagi)** suatu bilangan adalah bilangan asli yang dapat membagi habis bilangan tersebut tanpa sisa.
- Faktor dari $12$ adalah $1, 2, 3, 4, 6, 12$ (karena $1\times 12 = 2\times 6 = 3\times 4 = 12$).

**Bilangan Prima** adalah bilangan yang hanya memiliki **tepat $2$ faktor**, yaitu $1$ dan dirinya sendiri:
$$2,\; 3,\; 5,\; 7,\; 11,\; 13,\; 17,\; 19,\; 23,\; \dots$$
*(Catatan: $1$ bukan bilangan prima karena hanya memiliki $1$ faktor, dan $2$ adalah satu-satunya bilangan prima genap).*`,
    },
    {
      title: 'Menentukan KPK & FPB dengan Faktorisasi Prima (Pohon Faktor)',
      content_md: String.raw`**KPK (Kelipatan Persekutuan Terkecil)** dan **FPB (Faktor Persekutuan Terbesar)** dapat dicari secara sistematis lewat pohon faktor:
1. Pecah setiap bilangan menjadi perkalian bilangan prima berpangkat.
2. **Aturan KPK:** Kalikan **semua** faktor prima; jika ada faktor yang sama, ambil **pangkat terbesar**.
3. **Aturan FPB:** Kalikan **hanya faktor prima yang sama** di semua bilangan; ambil **pangkat terkecil**.

**Contoh Soal 1:** Tentukan FPB dan KPK dari $24$ dan $36$.
1. Faktorisasi prima: $24 = 2^3 \times 3$ dan $36 = 2^2 \times 3^2$.
2. **FPB:** Faktor sama adalah $2$ dan $3$, ambil pangkat terkecil $\rightarrow 2^2 \times 3^1 = 4 \times 3 = \mathbf{12}$.
3. **KPK:** Ambil semua faktor dengan pangkat terbesar $\rightarrow 2^3 \times 3^2 = 8 \times 9 = \mathbf{72}$.`,
    },
    {
      title: 'Membedakan Soal Cerita KPK vs FPB & Kesalahan Umum',
      content_md: String.raw`Dalam soal cerita, perhatikan kata kuncinya agar tidak tertukar antara mencari KPK dan FPB:
- **Gunakan KPK** bila berkaitan dengan **waktu/jadwal**: *"bersama-sama lagi"*, *"setiap ... hari sekali"*, *"berkedip bersamaan"*.
- **Gunakan FPB** bila berkaitan dengan **membagi barang sama rata**: *"sebanyak-banyaknya"*, *"jumlah paling banyak"*, *"dikemas sama banyak"*.

**Contoh Soal 2:** Lampu A berkedip setiap $6$ detik dan lampu B berkedip setiap $8$ detik. Jika keduanya berkedip bersamaan pada pukul $09.00.00$, setelah berapa detik keduanya berkedip bersama lagi?
1. Soal menanyakan waktu kejadian bersama lagi $\rightarrow$ cari **KPK** dari $6$ dan $8$.
2. $6 = 2 \times 3$ dan $8 = 2^3 \Rightarrow \text{KPK} = 2^3 \times 3 = \mathbf{24\text{ detik}}$.

> **Kesalahan yang Sering Terjadi:** Tertukar aturan pangkat antara KPK dan FPB (mengambil pangkat terbesar untuk FPB), atau menganggap angka $1$ dan $9$ sebagai bilangan prima (padahal $9 = 3 \times 3$).

**Rangkuman Inti:**
- **KPK** = semua faktor, pangkat **terbesar** (untuk soal jadwal bersamaan).
- **FPB** = faktor yang sama saja, pangkat **terkecil** (untuk soal membagi terbanyak).`,
    },
  ],

  'sd4-pecahan': [
    {
      title: 'Jenis Pecahan (Biasa, Campuran) & Menyederhanakan Pecahan',
      content_md: String.raw`Di kelas 4 kita mengenal beragam bentuk pecahan:
1. **Pecahan Biasa:** $\frac{a}{b}$. Disebut pecahan murni jika $a < b$ (contoh $\frac{3}{5}$), dan tidak murni jika $a \ge b$ (contoh $\frac{7}{4}$).
2. **Pecahan Campuran:** Gabungan bilangan bulat dan pecahan murni, seperti $2\frac{1}{4}$.

**Konversi Campuran $\leftrightarrow$ Pecahan Biasa:**
$$c\frac{a}{b} = \frac{(c \times b) + a}{b}$$
Sebaliknya, untuk mengubah $\frac{11}{3}$ ke pecahan campuran: $11 \div 3 = 3$ sisa $2$, ditulis **$3\frac{2}{3}$**.

Pecahan disederhanakan dengan membagi pembilang dan penyebut oleh **FPB**-nya hingga tidak bisa dibagi lagi.`,
    },
    {
      title: 'Membandingkan & Mengurutkan Pecahan Berpenyebut Berbeda',
      content_md: String.raw`Jika dua pecahan penyebutnya berbeda, ada dua cara utama untuk membandingkannya secara adil:
1. **Menyamakan Penyebut (KPK):** Ubah kedua pecahan ke pecahan senilai dengan penyebut berupa KPK keduanya, lalu bandingkan pembilangnya.
2. **Kali Silang:** Untuk membandingkan $\frac{a}{b}$ dan $\frac{c}{d}$ (penyebut positif), bandingkan hasil kali $a \times d$ (sisi kiri) dengan $b \times c$ (sisi kanan).

**Contoh Soal 1:** Urutkan pecahan $\frac{2}{3},\; \frac{3}{4},\; \frac{5}{6}$ dari yang terkecil ke terbesar.
1. KPK dari $3, 4,$ dan $6$ adalah $12$.
2. Ubah semuanya ke penyebut $12$:
   - $\frac{2}{3} = \frac{8}{12}$, $\frac{3}{4} = \frac{9}{12}$, $\frac{5}{6} = \frac{10}{12}$.
3. Urutan dari terkecil: $\frac{8}{12} < \frac{9}{12} < \frac{10}{12} \Rightarrow \mathbf{\frac{2}{3},\; \frac{3}{4},\; \frac{5}{6}}$.`,
    },
    {
      title: 'Penjumlahan Pecahan Dasar & Kesalahan Menyederhanakan',
      content_md: String.raw`Untuk menjumlahkan atau mengurangkan pecahan yang penyebutnya berbeda, samakan penyebutnya ke KPK terlebih dahulu sebelum mengoperasikan pembilangnya.

**Contoh Soal 2:** Ibu membeli $\frac{3}{4}\text{ kg}$ tepung dan menggunakan $\frac{1}{2}\text{ kg}$ untuk membuat kue. Berapa $\text{kg}$ sisa tepung Ibu?
1. Samakan penyebut $4$ dan $2$ menjadi $4$: $\frac{1}{2} = \frac{2}{4}$.
2. Kurangkan pembilang: $\frac{3}{4} - \frac{2}{4} = \mathbf{\frac{1}{4}\text{ kg}}$.

> **Kesalahan yang Sering Terjadi:** Saat menyederhanakan pecahan, pembilang dan penyebut dibagi dengan angka yang berbeda (misalnya $\frac{6}{12}$ pembilang dibagi $2$ tapi penyebut dibagi $3$), atau salah mengubah pecahan campuran $2\frac{3}{4}$ menjadi $\frac{2 \times 3 + 4}{4}$ (seharusnya $\frac{2 \times 4 + 3}{4} = \frac{11}{4}$).

**Rangkuman Inti:**
- Kali penyebut $\times$ bilangan bulat $+$ pembilang untuk mengubah campuran ke biasa.
- Samakan penyebut lewat KPK sebelum membandingkan atau mengoperasikan.`,
    },
  ],

  'sd4-desimal': [
    {
      title: 'Memahami Nilai Tempat Desimal (Persepuluhan, Perseratusan, Perseribuan)',
      content_md: String.raw`**Bilangan desimal** adalah bilangan yang menggunakan **tanda koma (,)** untuk memisahkan bagian bilangan bulat di sebelah kiri dengan bagian pecahan persepuluhan di sebelah kanan.

| Nilai Tempat | Ribuan | ... | Satuan | , | Persepuluhan ($\frac{1}{10}$) | Perseratusan ($\frac{1}{100}$) | Perseribuan ($\frac{1}{1000}$) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Contoh **$3{,}475$** | — | — | $3$ | , | $4$ | $7$ | $5$ |
| Nilai Pecahan | — | — | $3$ | | $0{,}4 = \frac{4}{10}$ | $0{,}07 = \frac{7}{100}$ | $0{,}005 = \frac{5}{1000}$ |

Menambahkan angka nol di ujung kanan bagian desimal **tidak mengubah nilai**: $0{,}5 = 0{,}50 = 0{,}500$.`,
    },
    {
      title: 'Membandingkan, Penjumlahan & Pengurangan Desimal',
      content_md: String.raw`Aturan emas membandingkan maupun menjumlahkan/mengurangkan bilangan desimal adalah **luruskan tanda koma (,)**!
- Jika jumlah angka di belakang koma tidak sama, tambahkan angka $0$ di belakang agar panjang desimalnya sejajar.

**Contoh Soal 1:** Hitunglah hasil dari $4{,}8 + 2{,}35$ dan $6 - 1{,}45$.
1. Sejajarkan koma dan beri nol bantu ($4{,}8 = 4{,}80$):
   $$4{,}80 + 2{,}35 = \mathbf{7{,}15}$$
2. Tulis bilangan bulat $6$ sebagai $6{,}00$:
   $$6{,}00 - 1{,}45 = \mathbf{4{,}55}$$`,
    },
    {
      title: 'Aplikasi Desimal & Kesalahan Membaca Panjang Digit',
      content_md: String.raw`Dalam pengukuran berat badan, tinggi, atau panjang lintasan, bilangan desimal memudahkan kita membaca angka di antara dua bilangan bulat.

**Contoh Soal 2:** Berat semangka pertama $3{,}4\text{ kg}$ dan semangka kedua $3{,}28\text{ kg}$. Manakah yang lebih berat, dan berapa selisih beratnya?
1. Samakan jumlah angka di belakang koma: $3{,}4 = 3{,}40$.
2. Bandingkan perseratusannya: $3{,}40 > 3{,}28$, jadi **semangka pertama** lebih berat.
3. Selisihnya: $3{,}40 - 3{,}28 = \mathbf{0{,}12\text{ kg}}$.

> **Kesalahan yang Sering Terjadi:** Mengira $3{,}28 > 3{,}4$ karena melihat $28 > 4$. Pada desimal, pembandingan dilakukan dari angka paling dekat dengan koma ($4$ persepuluhan $> 2$ persepuluhan), bukan melihat banyaknya digit!

**Rangkuman Inti:**
- $1$ angka di belakang koma = per-$10$; $2$ angka = per-$100$; $3$ angka = per-$1000$.
- Selalu **sejajarkan tanda koma** saat membandingkan, menjumlah, atau mengurang.`,
    },
  ],

  'sd4-hubungan-pecahan-dan-desimal': [
    {
      title: 'Keterkaitan Pecahan Biasa, Pecahan Berpenyebut 10/100/1000 & Desimal',
      content_md: String.raw`Pecahan dan desimal sebenarnya adalah **dua cara berbeda untuk menulis nilai yang sama**. Pecahan paling mudah diubah ke desimal apabila penyebutnya berbentuk kelipatan $10$ ($10, 100, 1000$):

$$\frac{a}{10} = 0{,}a \qquad \frac{ab}{100} = 0{,}ab \qquad \frac{abc}{1000} = 0{,}abc$$

| Pecahan Biasa | Diubah Penyebut $10/100/1000$ | Bentuk Desimal |
| :---: | :---: | :---: |
| $\frac{1}{2}$ | $\frac{5}{10}$ | $0{,}5$ |
| $\frac{1}{4}$ | $\frac{25}{100}$ | $0{,}25$ |
| $\frac{3}{4}$ | $\frac{75}{100}$ | $0{,}75$ |
| $\frac{1}{5}$ | $\frac{2}{10}$ | $0{,}2$ |
| $\frac{1}{8}$ | $\frac{125}{1000}$ | $0{,}125$ |`,
    },
    {
      title: 'Mengubah Pecahan ↔ Desimal Dua Arah',
      content_md: String.raw`**1. Pecahan $\rightarrow$ Desimal:**
- **Cara Penyebut $10^n$:** Kalikan pembilang dan penyebut agar penyebut menjadi $10, 100,$ atau $1000$.
- **Cara Pembagian (Porogapit):** Bagi pembilang dengan penyebut ($a \div b$).

**2. Desimal $\rightarrow$ Pecahan Biasa:**
- Hitung banyak angka di belakang koma untuk menentukan penyebut ($10$, $100$, dst.), lalu **sederhanakan** menggunakan FPB.

**Contoh Soal 1:** Nyatakan desimal $0{,}35$ menjadi pecahan biasa paling sederhana!
1. Ada $2$ angka di belakang koma $\rightarrow$ penyebutnya $100$: $0{,}35 = \frac{35}{100}$.
2. Sederhanakan dengan membagi pembilang dan penyebut dengan FPB($35, 100$) $= 5$:
$$\frac{35 \div 5}{100 \div 5} = \mathbf{\frac{7}{20}}$$`,
    },
    {
      title: 'Mengurutkan Campuran Pecahan–Desimal & Kesalahan Umum',
      content_md: String.raw`Jika diminta mengurutkan daftar yang mencampurkan pecahan dan desimal, ubah semuanya ke **satu bentuk yang sama** (biasanya paling praktis diubah ke desimal) agar langsung bisa dibandingkan.

**Contoh Soal 2:** Urutkan bilangan $0{,}65;\; \frac{3}{5};\; \frac{3}{4}$ dari yang terbesar ke terkecil!
1. Ubah ke desimal $2$ angka di belakang koma:
   - $0{,}65 = 0{,}65$
   - $\frac{3}{5} = \frac{6}{10} = 0{,}60$
   - $\frac{3}{4} = \frac{75}{100} = 0{,}75$
2. Urutan dari terbesar: $0{,}75 > 0{,}65 > 0{,}60 \Rightarrow \mathbf{\frac{3}{4},\; 0{,}65,\; \frac{3}{5}}$.

> **Kesalahan yang Sering Terjadi:** Mengubah pecahan $\frac{1}{4}$ menjadi $0{,}4$ atau $\frac{2}{5}$ menjadi $0{,}25$ (hanya menempelkan angka pembilang dan penyebut setelah koma!). Ingat bahwa pecahan berarti **pembagian** ($1 \div 4 = 0{,}25$).

**Rangkuman Inti:**
- Hafalkan pasangan penyebut: $2\leftrightarrow 5$ ($10$), $4\leftrightarrow 25$ ($100$), $8\leftrightarrow 125$ ($1000$).
- Selalu sederhanakan pecahan setelah mengubah dari desimal.`,
    },
  ],

  'sd4-persentase': [
    {
      title: 'Pengertian Persen (%) sebagai Pecahan Perseratus',
      content_md: String.raw`Kata **persen** berasal dari *per centum* yang berarti **perseratus**. Simbol **$\%$** menyatakan pecahan dengan penyebut tepat **$100$**:

$$p\% = \frac{p}{100}$$

- **$100\%$** berarti seluruh bagian utuh ($\frac{100}{100} = 1$).
- **$50\%$** berarti setengah ($\frac{50}{100} = \frac{1}{2} = 0{,}5$).
- **$25\%$** berarti seperempat ($\frac{25}{100} = \frac{1}{4} = 0{,}25$).

Persen sangat sering digunakan dalam kehidupan sehari-hari seperti diskon belanja, nilai ujian, kandungan gizi, dan hasil survei.`,
    },
    {
      title: 'Konversi Tiga Bentuk (Persen ↔ Pecahan ↔ Desimal)',
      content_md: String.raw`Menguasai tiga perubahan bentuk persen mempermudah perhitungan apa pun:
1. **Pecahan/Desimal $\rightarrow$ Persen:** Kalikan langsung dengan $100\%$ (atau ubah penyebut menjadi $100$).
2. **Persen $\rightarrow$ Pecahan Biasa:** Tulis sebagai $\frac{p}{100}$ lalu sederhanakan.
3. **Menghitung Nilai $p\%$ dari Jumlah $N$:** Kalikan $\frac{p}{100} \times N$.

**Contoh Soal 1:** Di kelas 4 ada $40$ siswa. Sebanyak $35\%$ siswa mengikuti ekstrakurikuler futsal. Berapa banyak siswa yang ikut futsal?
1. Ubah $35\%$ menjadi $\frac{35}{100}$.
2. Kalikan dengan jumlah seluruh siswa:
$$\frac{35}{100} \times 40 = \frac{1400}{100} = \mathbf{14\text{ siswa}}$$`,
    },
    {
      title: 'Mencari Persentase Suatu Bagian & Kesalahan Umum',
      content_md: String.raw`Jika diketahui jumlah bagian ($A$) dan jumlah total seluruhnya ($T$), persentase bagian tersebut dicari dengan rumus:
$$\text{Persentase} = \frac{A}{T} \times 100\%$$

**Contoh Soal 2:** Dari $25$ butir kelereng milik Edo, sebanyak $8$ butir berwarna biru. Berapa persen kelereng yang **bukan** berwarna biru?
1. Kelereng bukan biru $= 25 - 8 = 17$ butir.
2. Hitung persentase: $\frac{17}{25} \times 100\% = 17 \times 4\% = \mathbf{68\%}$.
*(Cara alternatif: kelereng biru $\frac{8}{25} = 32\%$, maka bukan biru $= 100\% - 32\% = 68\%$)*.

> **Kesalahan yang Sering Terjadi:** Langsung menjawab persentase sama dengan jumlah barangnya (misalnya $8$ dari $25$ dianggap $8\%$, padahal $8\%$ hanya berlaku kalau totalnya $100$), atau keliru memindahkan koma saat mengubah $0{,}4$ menjadi $4\%$ (seharusnya $0{,}4 \times 100\% = 40\%$).

**Rangkuman Inti:**
- Persen selalu berarti perseratus ($\frac{p}{100}$).
- Total keseluruhan dalam bentuk persen selalu tepat **$100\%$**.`,
    },
  ],

  'sd4-bilangan-romawi': [
    {
      title: 'Tujuh Simbol Dasar Angka Romawi',
      content_md: String.raw`Sistem bilangan **Romawi** tidak mengenal angka nol ($0$) ataupun nilai tempat seperti sistem Hindu-Arab. Sebagai gantinya, bilangan Romawi menggunakan **tujuh huruf kapital** sebagai lambang bilangan:

| Simbol Romawi | I | V | X | L | C | D | M |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Nilai** | $1$ | $5$ | $10$ | $50$ | $100$ | $500$ | $1.000$ |

Angka Romawi masih sering dipakai pada jam dinding klasik, penomoran bab buku, urutan raja/paus, maupun nomor kelas/peringatan sejarah.`,
    },
    {
      title: 'Aturan Penjumlahan, Pengurangan & Pengulangan Simbol Romawi',
      content_md: String.raw`Untuk membaca dan menulis angka Romawi, ikuti 3 aturan baku berikut:
1. **Aturan Pengulangan:** Simbol $I, X, C, M$ hanya boleh ditulis berurutan **maksimal $3$ kali** ($III = 3$, $XXX = 30$). Simbol **$V, L, D$ tidak pernah boleh diulang** (tidak ada $VV$ atau $LL$).
2. **Aturan Penjumlahan:** Jika simbol di kanan nilainya $\le$ simbol di kirinya, nilai keduanya **dijumlahkan** ($VI = 5 + 1 = 6$, $LX = 50 + 10 = 60$).
3. **Aturan Pengurangan:** Jika simbol kecil berada di **sebelah kiri** simbol lebih besar, nilainya **dikurangkan** ($IV = 5 - 1 = 4$, $IX = 10 - 1 = 9$, $XL = 40$, $XC = 90$, $CD = 400$, $CM = 900$).

**Contoh Soal 1:** Ubahlah bilangan $49$ dan $94$ menjadi lambang Romawi!
1. Uraikan dulu per nilai tempat ($49 = 40 + 9$): $40 = XL$ dan $9 = IX \Rightarrow \mathbf{XLIX}$.
2. Uraikan $94 = 90 + 4$: $90 = XC$ dan $4 = IV \Rightarrow \mathbf{XCIV}$.`,
    },
    {
      title: 'Membaca Tahun Romawi & Kesalahan Pengurangan Sembarangan',
      content_md: String.raw`Tidak semua pasangan simbol boleh dikurangkan. Hanya pasangannya yang tepat satu tingkat atau dua tingkat di bawah yang sah:
- $I$ hanya boleh mengurangi $V$ dan $X$ ($IV = 4, IX = 9$).
- $X$ hanya boleh mengurangi $L$ dan $C$ ($XL = 40, XC = 90$).
- $C$ hanya boleh mengurangi $D$ dan $M$ ($CD = 400, CM = 900$).

**Contoh Soal 2:** Pada sebuah prasasti tertera tahun **MCMXCVIII**. Tahun berapakah itu?
1. Pecah dari kiri per blok nilai: $M = 1000$, $CM = 900$, $XC = 90$, $VIII = 8$.
2. Jumlahkan: $1000 + 900 + 90 + 8 = \mathbf{1998}$.

> **Kesalahan yang Sering Terjadi:** Menulis $49$ sebagai **$IL$** ($50 - 1$) atau $99$ sebagai **$IC$** ($100 - 1$), dan menulis $4$ sebagai **$IIII$**. Aturan Romawi melarang $I$ mengurangi $L$ maupun $C$, serta melarang simbol diulang $4$ kali!

**Rangkuman Inti:**
- Uraikan bilangan biasa ke ribuan, ratusan, puluhan, satuan sebelum diubah ke Romawi.
- Pengurangan hanya berlaku untuk $IV, IX, XL, XC, CD, CM$.`,
    },
  ],

  'sd4-pembulatan-dan-penaksiran': [
    {
      title: 'Aturan Pembulatan ke Puluhan, Ratusan & Ribuan Terdekat',
      content_md: String.raw`**Pembulatan** menyederhanakan suatu bilangan ke kelipatan nilai tempat terdekat agar mudah diperkirakan. Aturan universal pembulatan (*Round Half Up*):

Lihat **tepat satu digit di sebelah kanan** posisi yang akan dibulatkan:
- Jika digit kanan adalah **$0, 1, 2, 3, 4$** (kurang dari $5$): **bulatkan ke bawah** (digit tujuan tetap, digit di kanannya berubah jadi $0$).
- Jika digit kanan adalah **$5, 6, 7, 8, 9$** ($5$ atau lebih): **bulatkan ke atas** (digit tujuan **ditambah $1$**, digit di kanannya berubah jadi $0$).

Contoh pada **$4.372$**:
- Ke puluhan terdekat (lihat satuan $2 < 5$): **$4.370$**.
- Ke ratusan terdekat (lihat puluhan $7 \ge 5$): **$4.400$**.
- Ke ribuan terdekat (lihat ratusan $3 < 5$): **$4.000$**.`,
    },
    {
      title: 'Pembulatan Desimal & Tiga Jenis Penaksiran Operasi Hitung',
      content_md: String.raw`Aturan pembulatan juga berlaku sama persis pada desimal: lihat digit perseratusan untuk membulatkan ke persepuluhan terdekat, atau lihat digit persepuluhan untuk membulatkan ke **satuan terdekat**.

Untuk **menaksir** hasil operasi hitung: **bulatkan tiap bilangan terlebih dahulu, BARU hitung operasinya**!
1. **Taksiran Atas:** Semua bilangan dibulatkan naik ke atas.
2. **Taksiran Bawah:** Semua bilangan dibulatkan turun ke bawah.
3. **Taksiran Terbaik:** Setiap bilangan dibulatkan mengikuti aturan $\ge 5$ naik, $< 5$ turun.

**Contoh Soal 1:** Tentukan taksiran terbaik dari $487 \times 32$ ke puluhan terdekat!
1. $487$ dibulatkan ke puluhan terdekat $\rightarrow 490$ (satuan $7 \ge 5$).
2. $32$ dibulatkan ke puluhan terdekat $\rightarrow 30$ (satuan $2 < 5$).
3. Kalikan hasil pembulatannya: $490 \times 30 = \mathbf{14.700}$.`,
    },
    {
      title: 'Manfaat Penaksiran Belanja & Kesalahan Membulatkan Setelah Menghitung',
      content_md: String.raw`Penaksiran membantu kita memeriksa apakah uang di dompet cukup sebelum sampai di kasir, atau mengecek apakah hasil hitungan pasti kita masuk akal.

**Contoh Soal 2:** Harga sebuah buku adalah $\text{Rp}18.600$ dan harga tempat pensil adalah $\text{Rp}11.300$. Berapa taksiran terbaik total belanja ke ribuan terdekat?
1. $\text{Rp}18.600 \rightarrow \text{Rp}19.000$ (ratusan $6 \ge 5$).
2. $\text{Rp}11.300 \rightarrow \text{Rp}11.000$ (ratusan $3 < 5$).
3. Taksiran total $= 19.000 + 11.000 = \mathbf{\text{Rp}30.000}$.

> **Kesalahan yang Sering Terjadi:** Pada soal penaksiran, siswa menghitung angka aslinya dulu baru membulatkan hasil akhir (yang sering memberi hasil berbeda dari taksiran tiap suku), atau melihat dua digit sekaligus saat membulatkan ke ribuan padahal cukup memeriksa **digit ratusan saja**.

**Rangkuman Inti:**
- Kunci pembulatan: lihat **tepat $1$ digit** di kanan nilai tempat target ($<5$ turun, $\ge 5$ naik).
- Penaksiran = **bulatkan dulu**, baru hitung.`,
    },
  ],

  'sd4-segi-banyak-beraturan-dan-sifatnya': [
    {
      title: 'Membedakan Segi Banyak, Bukan Segi Banyak & Beraturan',
      content_md: String.raw`**Segi banyak (Poligon)** adalah bangun datar tertutup yang **seluruh sisinya dibatasi garis lurus** (tidak ada sisi lengkung dan tidak terputus). Contoh bukan segi banyak: lingkaran, setengah lingkaran, oval, bulan sabit.

Segi banyak terbagi menjadi dua jenis:
1. **Segi Banyak Beraturan:** **Semua sisi sama panjang** DAN **semua sudutnya sama besar**. Contoh: segitiga sama sisi, persegi, segilima beraturan (pentagon), segienam beraturan (heksagon).
2. **Segi Banyak Tidak Beraturan:** Panjang sisi atau besar sudutnya tidak semuanya sama. Contoh: persegi panjang (sudut sama $90^\circ$, tapi sisi tidak semua sama), belah ketupat (sisi sama panjang, tapi sudut tidak semua sama), trapesium.`,
    },
    {
      title: 'Nama Segi Banyak & Rumus Besar Sudut Dalamnya',
      content_md: String.raw`Jumlah besar seluruh sudut dalam suatu segi-$n$ bertambah $180^\circ$ setiap kali jumlah sisinya bertambah $1$:
$$\text{Total Sudut Segi-}n = (n - 2) \times 180^\circ$$

| Nama Segi Banyak Beraturan | Banyak Sisi ($n$) | Total Sudut Dalam | Besar $1$ Sudut Dalam |
| :--- | :---: | :---: | :---: |
| Segitiga Sama Sisi | $3$ | $180^\circ$ | $60^\circ$ |
| Persegi (Segiempat Beraturan) | $4$ | $360^\circ$ | $90^\circ$ |
| Segilima Beraturan (Pentagon) | $5$ | $540^\circ$ | $108^\circ$ |
| Segienam Beraturan (Heksagon) | $6$ | $720^\circ$ | $120^\circ$ |

**Contoh Soal 1:** Sebuah segienam beraturan memiliki keliling $54\text{ cm}$. Berapa panjang masing-masing sisinya?
1. Segienam beraturan punya $6$ sisi sama panjang.
2. Panjang tiap sisi $= 54 \div 6 = \mathbf{9\text{ cm}}$.`,
    },
    {
      title: 'Mengidentifikasi Sifat & Kesalahan Umum Mengenali Bangun',
      content_md: String.raw`Setiap segi banyak beraturan dengan $n$ sisi selalu memiliki tepat **$n$ sumbu simetri** dan **$n$ simetri putar**.

**Contoh Soal 2:** Mengapa **persegi panjang** dan **belah ketupat** bukan termasuk segi banyak beraturan?
1. **Persegi panjang** memang punya $4$ sudut sama besar ($90^\circ$), namun keempat sisinya tidak sama panjang ($p \neq l$).
2. **Belah ketupat** memang punya $4$ sisi sama panjang, namun keempat sudutnya tidak sama besar (ada sudut lancip dan tumpul).
3. Syarat segi banyak beraturan menuntut **keduanya** terpenuhi sekaligus: semua sisi sama panjang **dan** semua sudut sama besar.

> **Kesalahan yang Sering Terjadi:** Menganggap persegi panjang atau belah ketupat sebagai segi banyak beraturan karena terlihat rapi dan simetris, atau menganggap bentuk seperempat lingkaran adalah segi banyak padahal memiliki sisi lengkung.

**Rangkuman Inti:**
- Segi banyak wajib **tertutup** dan seluruh tepinya **garis lurus**.
- **Beraturan** wajib memenuhi dua syarat: semua sisi sama panjang **DAN** semua sudut sama besar.`,
    },
  ],

  'sd4-pengukuran': [
    {
      title: 'Tangga Konversi Lengkap Panjang (km–mm) & Berat (kg–mg)',
      content_md: String.raw`Di kelas 4, kita melengkapi seluruh $7$ anak tangga satuan panjang dan berat berbasis $10$:

$$\text{km} \rightarrow \text{hm} \rightarrow \text{dam} \rightarrow \text{m} \rightarrow \text{dm} \rightarrow \text{cm} \rightarrow \text{mm}$$
$$\text{kg} \rightarrow \text{hg (ons)} \rightarrow \text{dag} \rightarrow \text{g} \rightarrow \text{dg} \rightarrow \text{cg} \rightarrow \text{mg}$$

**Aturan Tangga:**
- Setiap **turun $1$ tangga** $\rightarrow$ **kali $10$** (tambah satu $0$ atau geser koma ke kanan $1$ langkah).
- Setiap **naik $1$ tangga** $\rightarrow$ **bagi $10$** (hapus satu $0$ atau geser koma ke kiri $1$ langkah).

**Satuan Berat Khusus Pasar:** $1\text{ ton} = 1.000\text{ kg}$, $1\text{ kuintal} = 100\text{ kg}$, dan $1\text{ kg} = 10\text{ ons (hg)}$.`,
    },
    {
      title: 'Konversi Bertingkat & Pembulatan Hasil Pengukuran',
      content_md: String.raw`Jika benda yang diukur panjangnya tidak berhenti tepat di angka bulat sentimeter (misalnya $12{,}7\text{ cm}$), kita dapat membulatkannya ke $\text{cm}$ terdekat ($13\text{ cm}$).

**Contoh Soal 1:** Ubahlah $3{,}5\text{ km} + 45\text{ dam}$ ke dalam satuan meter ($\text{m}$)!
1. Dari $\text{km}$ ke $\text{m}$ turun $3$ tangga ($\times 1.000$): $3{,}5 \times 1.000 = 3.500\text{ m}$.
2. Dari $\text{dam}$ ke $\text{m}$ turun $1$ tangga ($\times 10$): $45 \times 10 = 450\text{ m}$.
3. Jumlahkan dalam meter: $3.500 + 450 = \mathbf{3.950\text{ m}}$.`,
    },
    {
      title: 'Aplikasi Muatan Ton–Kuintal & Kesalahan Menghitung Anak Tangga',
      content_md: String.raw`Satuan ton dan kuintal sangat sering muncul dalam soal cerita angkutan truk atau hasil panen.

**Contoh Soal 2:** Sebuah truk mengangkut $2\text{ ton}$ beras dan $6\text{ kuintal}$ jagung. Setelah diturunkan $750\text{ kg}$ di toko pertama, berapa $\text{kg}$ sisa muatan di truk?
1. Ubah seluruhnya ke $\text{kg}$:
   - $2\text{ ton} = 2 \times 1.000 = 2.000\text{ kg}$.
   - $6\text{ kuintal} = 6 \times 100 = 600\text{ kg}$.
2. Total awal $= 2.000 + 600 = 2.600\text{ kg}$.
3. Sisa muatan $= 2.600 - 750 = \mathbf{1.850\text{ kg}}$.

> **Kesalahan yang Sering Terjadi:** Salah menghitung jumlah lompatan tangga karena ikut menghitung tangga awal (misalnya dari $\text{km}$ ke $\text{m}$ dikira $4$ tangga, padahal hanya $3$ lompatan: $\text{km}\to\text{hm}\to\text{dam}\to\text{m}$), atau keliru bahwa $1\text{ ons} = 100\text{ g}$ (bukan $10\text{ g}$).

**Rangkuman Inti:**
- Hitung **banyak lompatan** antartangga ($\times 10$ tiap turun, $\div 10$ tiap naik).
- Hafalkan: $1\text{ ton} = 1.000\text{ kg}$, $1\text{ kuintal} = 100\text{ kg}$, $1\text{ kg} = 10\text{ ons}$.`,
    },
  ],

  'sd4-pangkat-dan-akar-pangkat-dua': [
    {
      title: 'Pengertian Bilangan Kuadrat (a²) & Akar Kuadrat (√b)',
      content_md: String.raw`**Pangkat dua (kuadrat)** suatu bilangan berarti mengalikan bilangan tersebut dengan **dirinya sendiri sebanyak $2$ kali**:
$$a^2 = a \times a$$

**Akar pangkat dua ($\sqrt{b}$)** adalah kebalikan dari kuadrat: mencari bilangan positif yang jika dikuadratkan menghasilkan $b$:
$$\text{Jika } a^2 = b \quad (a \ge 0), \text{ maka } \sqrt{b} = a$$

**Tabel Kuadrat Dasar ($1^2$ sampai $12^2$):**
$$1^2=1,\; 2^2=4,\; 3^2=9,\; 4^2=16,\; 5^2=25,\; 6^2=36$$
$$7^2=49,\; 8^2=64,\; 9^2=81,\; 10^2=100,\; 11^2=121,\; 12^2=144$$`,
    },
    {
      title: 'Operasi Hitung Bilangan Pangkat Dua & Akar Kuadrat',
      content_md: String.raw`Dalam operasi hitung campuran, **pangkat dan akar lebih kuat daripada kali/bagi dan tambah/kurang**, kecuali ada tanda kurung yang mengelompokkannya.
- $(a + b)^2 \neq a^2 + b^2$! Kerjakan dalam tanda kurung lebih dulu sebelum menguadratkan.
- $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$, namun $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$.

**Contoh Soal 1:** Hitunglah nilai dari $(4 + 5)^2 - \sqrt{144} \times 3$.
1. Kerjakan di dalam kurung: $(4 + 5)^2 = 9^2 = 81$.
2. Hitung akarnya: $\sqrt{144} = 12$.
3. Dahulukan perkalian sebelum pengurangan: $12 \times 3 = 36$.
4. Hasil akhir: $81 - 36 = \mathbf{45}$.`,
    },
    {
      title: 'Hubungan dengan Luas Persegi & Kesalahan Umum Mengalikan 2',
      content_md: String.raw`Secara geometri, mencari panjang sisi persegi jika luasnya $L$ sama persis dengan menghitung akar pangkat dua:
$$s = \sqrt{L}$$

**Contoh Soal 2:** Lantai kamar mandi berbentuk persegi memiliki luas $1.225\text{ cm}^2$. Berapa $\text{cm}$ panjang sisi lantai kamar mandi tersebut?
1. Karena $L = s^2 = 1.225$, maka $s = \sqrt{1.225}$.
2. Uji puluhan: $30^2 = 900$ dan $40^2 = 1.600$, jadi satuannya di antara $30$ dan $40$.
3. Karena berakhir dengan angka $5$, coba $35$: $35 \times 35 = 1.225$.
4. Jadi panjang sisinya adalah **$35\text{ cm}$**.

> **Kesalahan yang Sering Terjadi:** Kesalahan paling klasik adalah mengira $7^2 = 7 \times 2 = 14$! Ingat: pangkat dua bukan dikali $2$, melainkan dikalikan dengan dirinya sendiri ($7^2 = 7 \times 7 = 49$).

**Rangkuman Inti:**
- $a^2 = a \times a$, **bukan** $a \times 2$.
- Sisi persegi $= \sqrt{\text{Luas Persegi}}$.`,
    },
  ],

  'sd4-luas-dan-keliling': [
    {
      title: 'Rumus Keliling & Luas Persegi, Persegi Panjang dan Segitiga',
      content_md: String.raw`Di kelas 4, selain persegi dan persegi panjang, kita mempelajari **keliling dan luas segitiga** dengan alas ($a$) dan tinggi ($t$):

| Bangun Datar | Rumus Keliling ($K$) | Rumus Luas ($L$) |
| :--- | :--- | :--- |
| **Persegi** ($s$) | $4 \times s$ | $s \times s = s^2$ |
| **Persegi Panjang** ($p, l$) | $2 \times (p + l)$ | $p \times l$ |
| **Segitiga** (sisi $s_1, s_2, s_3$) | $s_1 + s_2 + s_3$ | $\frac{1}{2} \times a \times t$ |

**Syarat Tinggi Segitiga:** Garis tinggi ($t$) selalu harus membentuk sudut **siku-siku ($90^\circ$)** terhadap garis alas ($a$) — tinggi belum tentu berupa sisi miring segitiga.`,
    },
    {
      title: 'Bangun Datar Gabungan (Komposit) & Mencari Unsur yang Hilang',
      content_md: String.raw`Untuk mencari luas bangun datar gabungan (misalnya bentuk huruf **L** atau rumah):
1. **Bagi/potong** bangun menjadi beberapa persegi, persegi panjang, atau segitiga yang mudah dihitung.
2. Hitung luas tiap bagian, lalu **jumlahkan** (atau kurangi jika berbentuk lubang).
3. Untuk keliling bangun gabungan: telusuri **hanya sisi paling luar** (garis potong di bagian dalam jangan ikut dijumlahkan!).

**Contoh Soal 1:** Sebuah segitiga siku-siku memiliki panjang alas $16\text{ cm}$, tinggi $12\text{ cm}$, dan sisi miring $20\text{ cm}$. Hitunglah keliling dan luasnya!
1. Keliling: $K = 16 + 12 + 20 = \mathbf{48\text{ cm}}$.
2. Luas: $L = \frac{1}{2} \times 16 \times 12 = 8 \times 12 = \mathbf{96\text{ cm}^2}$.`,
    },
    {
      title: 'Mencari Alas/Tinggi Segitiga Terbalik & Kesalahan Umum',
      content_md: String.raw`Dari rumus $L = \frac{1}{2} \times a \times t$, jika luasnya diketahui, kamu bisa mencari alas atau tingginya dengan mengalikan $2$ terlebih dahulu:
$$a = \frac{2 \times L}{t} \qquad \text{atau} \qquad t = \frac{2 \times L}{a}$$

**Contoh Soal 2:** Sebuah taman segitiga luasnya $120\text{ m}^2$ dan tingginya $15\text{ m}$. Berapa meter panjang alas taman itu?
1. Gunakan rumus balik: $a = \frac{2 \times 120}{15} = \frac{240}{15} = \mathbf{16\text{ m}}$.
2. Cek ulang: $\frac{1}{2} \times 16 \times 15 = 8 \times 15 = 120\text{ m}^2$ (benar!).

> **Kesalahan yang Sering Terjadi:** Lupa membagi dua ($\frac{1}{2}$) saat menghitung luas segitiga (menjawab $a \times t$), memakai sisi miring segitiga sebagai tinggi, atau ikut menambahkan panjang garis batas dalam saat menghitung keliling bangun gabungan.

**Rangkuman Inti:**
- Alas ($a$) dan tinggi ($t$) segitiga selalu saling **tegak lurus ($90^\circ$)**.
- Mencari alas/tinggi dari luas segitiga wajib dikali $2$ dulu ($\frac{2L}{t}$ atau $\frac{2L}{a}$).`,
    },
  ],

  'sd4-data-dan-diagram': [
    {
      title: 'Membuat Tabel Frekuensi & Menggambar Diagram Batang',
      content_md: String.raw`Data mentah (seperti deretan nilai ulangan $20$ siswa) sulit dibaca sekilas jika tidak diolah. Langkah menyusunnya menjadi **diagram batang**:
1. **Urutkan & Kelompokkan:** Hitung frekuensi setiap kategori atau nilai memakai turus agar tidak ada angka yang terlewat (pastikan jumlah total frekuensi $=$ banyaknya data awal).
2. **Buat Sumbu Tegak & Mendatar:** Sumbu mendatar memuat nama kategori, sedangkan sumbu tegak memuat **skala angka dengan jarak tetap** (kelipatan $1, 2, 5,$ atau $10$).
3. **Gambar Batang:** Tinggi tiap batang sejajar dengan frekuensinya, dengan lebar batang yang sama dan diberi jarak antarbatang.`,
    },
    {
      title: 'Membaca Diagram Batang Majemuk & Diagram Garis Sederhana',
      content_md: String.raw`Di kelas 4 kamu juga dapat menemui **diagram batang ganda** (membandingkan dua kelompok, misalnya jumlah siswa laki-laki dan perempuan tiap kelas) serta soal tentang selisih, total, dan nilai rata-rata sederhana.

**Contoh Soal 1:** Diagram batang menunjukkan banyak pengunjung perpustakaan selama $5$ hari: Senin ($24$), Selasa ($18$), Rabu ($30$), Kamis ($21$), dan Jumat ($27$). Berapa total pengunjung selama $5$ hari tersebut dan pada hari apa pengunjung mengalami kenaikan paling tinggi dibanding hari sebelumnya?
1. Total pengunjung $= 24 + 18 + 30 + 21 + 27 = \mathbf{120\text{ orang}}$.
2. Kenaikan paling tajam terjadi dari Selasa ($18$) ke Rabu ($30$), yaitu naik $30 - 18 = 12$ orang pada hari **Rabu**.`,
    },
    {
      title: 'Menentukan Kategori Kurang/Lebih dari Batas & Kesalahan Membaca Skala',
      content_md: String.raw`Pada diagram batang dengan skala kelipatan $2, 5,$ atau $10$, sebuah batang yang berhenti tepat di tengah-tengah antara dua angka menunjukkan nilai **setengah interval** di antaranya (misalnya tepat di antara $20$ dan $30$ berarti $25$).

**Contoh Soal 2:** Nilai ulangan Matematika kelas 4 adalah: nilai $60$ ($3$ siswa), nilai $70$ ($7$ siswa), nilai $80$ ($10$ siswa), nilai $90$ ($6$ siswa), dan nilai $100$ ($4$ siswa). Jika KKM adalah $75$, berapa siswa yang harus mengikuti remedial?
1. Siswa remedial adalah yang nilainya di bawah $75$, yaitu nilai $60$ dan nilai $70$.
2. Banyak siswa remedial $= 3 + 7 = \mathbf{10\text{ siswa}}$.

> **Kesalahan yang Sering Terjadi:** Tidak memeriksa kelipatan skala pada sumbu vertikal (misalnya mengira $1$ kotak selalu bernilai $1$ padahal skalanya kelipatan $5$), atau lupa mengecek jumlah total frekuensi sehingga ada data mentah yang terlewati saat mendata.

**Rangkuman Inti:**
- Selalu verifikasi bahwa jumlah seluruh frekuensi sama dengan total jumlah data awal.
- Perhatikan skala sumbu vertikal (kelipatan $1, 2, 5,$ atau $10$) sebelum membaca nilai batang.`,
    },
  ],

  'sd4-sudut': [
    {
      title: 'Bagian Sudut, Jenis Sudut Lengkap & Mengukur dengan Busur Derajat',
      content_md: String.raw`Sudut diukur menggunakan satuan **derajat ($^\circ$)** dengan alat **busur derajat**.
- **Sudut Lancip:** $0^\circ < \theta < 90^\circ$
- **Sudut Siku-Siku:** $\theta = 90^\circ$
- **Sudut Tumpul:** $90^\circ < \theta < 180^\circ$
- **Sudut Lurus:** $\theta = 180^\circ$
- **Satu Putaran Penuh:** $360^\circ$

**Cara Mengukur dengan Busur Derajat:**
1. Letakkan **titik pusat busur** tepat di titik sudut.
2. Impitkan salah satu kaki sudut pada **garis alas nol ($0^\circ$)**.
3. Baca skala angka di sepanjang kaki sudut lainnya **dari angka $0^\circ$** yang kamu pakai (skala dalam atau skala luar).`,
    },
    {
      title: 'Jumlah Sudut pada Segitiga, Segiempat & Jarum Jam',
      content_md: String.raw`Tiga aturan besar sudut yang sangat penting di kelas 4:
1. **Sudut pada Segitiga:** Jumlah ketiga sudut dalam segitiga apa pun selalu tepat **$180^\circ$**.
2. **Sudut pada Segiempat:** Jumlah keempat sudut dalam segiempat apa pun selalu tepat **$360^\circ$**.
3. **Sudut Jarum Jam:** Lingkaran jam penuh ($360^\circ$) terbagi ke $12$ angka, sehingga jarak setiap $1$ angka bernilai:
$$\frac{360^\circ}{12} = 30^\circ \text{ per angka}$$

**Contoh Soal 1:** Sebuah segitiga memiliki dua sudut masing-masing sebesar $55^\circ$ dan $75^\circ$. Berapakah besar sudut ketiganya?
1. Total sudut segitiga $= 180^\circ$.
2. Sudut ketiga $= 180^\circ - (55^\circ + 75^\circ) = 180^\circ - 130^\circ = \mathbf{50^\circ}$.`,
    },
    {
      title: 'Sudut Terkecil pada Jam Dinding & Kesalahan Membaca Skala Busur',
      content_md: String.raw`Pada jarum jam pukul tepat (jarum panjang di angka $12$), sudut terkecil yang terbentuk oleh kedua jarum mudah dihitung dengan mengalikan banyaknya jarak angka dengan $30^\circ$ (ambil sudut yang $\le 180^\circ$).

**Contoh Soal 2:** Berapakah besar sudut terkecil yang dibentuk oleh jarum panjang dan jarum pendek pada pukul $04.00$?
1. Pada pukul $04.00$, jarum panjang di $12$ dan jarum pendek di $4$.
2. Ada $4$ loncatan angka dari $12$ ke $4$.
3. Besar sudut $= 4 \times 30^\circ = \mathbf{120^\circ}$ (termasuk sudut tumpul).

> **Kesalahan yang Sering Terjadi:** Salah membaca skala pada busur derajat (tertukar antara deretan angka luar dan dalam) sehingga sudut lancip $50^\circ$ dibaca menjadi $130^\circ$! Sebelum menulis hasil bacaan, periksa bentuk visual sudutnya: jika terbuka sempit (lancip) nilainya pasti $< 90^\circ$.

**Rangkuman Inti:**
- Segitiga $= 180^\circ$, Segiempat $= 360^\circ$, $1$ langkah angka jam $= 30^\circ$.
- Pada busur derajat, selalu mulai membaca dari garis $0^\circ$ kaki sudut pertama.`,
    },
  ],
};

module.exports = { SD_K4_CONCEPTS };
