/**
 * Materi Paham Konsep SD Kelas 5 - 6 (26 Topik x 3 Modul = 78 Modul Konsep)
 */

const SD_K5_K6_CONCEPTS = {
  // ======================== KELAS 5 SD (13 Topik) ========================
  'sd5-penjumlahan-dan-pengurangan-pecahan': [
    {
      title: 'Menyamakan Penyebut Pecahan dengan KPK & Model Pita (Bar Model)',
      content_md: String.raw`Penjumlahan atau pengurangan pecahan dengan penyebut berbeda **tidak boleh** langsung dilakukan karena ukuran setiap potongannya berbeda. Kita wajib menyamakan ukuran potongan terlebih dahulu menggunakan **KPK dari kedua penyebutnya**:

$$\frac{a}{b} \pm \frac{c}{d} \xrightarrow{\text{KPK}(b, d) = M} \frac{a \cdot (M \div b) \pm c \cdot (M \div d)}{M}$$

Secara visual (**Bar Model** Singapore Math), menyamakan penyebut berarti membagi pita pecahan menjadi petak-petak kecil yang sama lebar sehingga bisa digabungkan atau dikurangi secara langsung.`,
    },
    {
      title: 'Operasi Pecahan Campuran & Teknik Meminjam 1 Utuh',
      content_md: String.raw`Untuk mengoperasikan pecahan campuran seperti $3\frac{1}{4} - 1\frac{3}{4}$, ada dua pendekatan:
1. **Pisahkan Bilangan Bulat dan Pecahan:** Jika pecahan pengurang lebih besar ($\frac{1}{4} < \frac{3}{4}$), **pinjam $1$ bilangan bulat** dan ubah menjadi pecahan penuh ($1 = \frac{4}{4}$), sehingga $3\frac{1}{4} = 2 + \frac{4}{4} + \frac{1}{4} = 2\frac{5}{4}$.
2. **Ubah ke Pecahan Biasa:** Ubah keduanya menjadi pecahan biasa lebih dulu, operasikan, lalu kembalikan ke pecahan campuran paling sederhana.

**Contoh Soal 1:** Hitunglah hasil dari $2\frac{1}{3} + 1\frac{3}{4}$.
1. KPK dari $3$ dan $4$ adalah $12$: $\frac{1}{3} = \frac{4}{12}$ dan $\frac{3}{4} = \frac{9}{12}$.
2. Jumlahkan bilangan bulat dan pecahannya terpisah:
   $$(2 + 1) + \left(\frac{4}{12} + \frac{9}{12}\right) = 3 + \frac{13}{12}$$
3. Karena $\frac{13}{12} = 1\frac{1}{12}$, hasilnya menjadi $3 + 1\frac{1}{12} = \mathbf{4\frac{1}{12}}$.`,
    },
    {
      title: 'Penerapan Sisa Bagian & Kesalahan Penyebut Dijumlahkan',
      content_md: String.raw`Dalam soal cerita sisa bahan atau panjang pita, angka awal "satu keseluruhan" dinyatakan sebagai **$1$** (atau $\frac{n}{n}$ mengikuti penyebut KPK).

**Contoh Soal 2:** Ibu memiliki $4\frac{1}{6}\text{ kg}$ gula pasir, lalu digunakan $1\frac{1}{2}\text{ kg}$ untuk membuat sirup. Berapa $\text{kg}$ sisa gula pasir Ibu?
1. Samakan penyebut menjadi $6$: $\frac{1}{2} = \frac{3}{6}$, jadi soalnya $4\frac{1}{6} - 1\frac{3}{6}$.
2. Karena $\frac{1}{6} < \frac{3}{6}$, pinjam $1$ utuh ($=\frac{6}{6}$) dari $4$: $4\frac{1}{6} = 3\frac{7}{6}$.
3. Kurangkan: $(3 - 1) + \left(\frac{7}{6} - \frac{3}{6}\right) = 2\frac{4}{6} = \mathbf{2\frac{2}{3}\text{ kg}}$.

> **Kesalahan yang Sering Terjadi:** Pada $4\frac{1}{6} - 1\frac{3}{6}$, siswa langsung menulis $3\frac{2}{6}$ (membalik $\frac{3}{6} - \frac{1}{6}$), atau menjumlahkan penyebut saat menggabungkan pecahan ($\frac{1}{3} + \frac{3}{4} = \frac{4}{7}$).

**Rangkuman Inti:**
- Wajib samakan penyebut menggunakan KPK sebelum mengoperasikan pembilang.
- Pada pengurangan pecahan campuran dengan pembilang kurang, pinjam $1 = \frac{b}{b}$ dari bilangan bulatnya.`,
    },
  ],

  'sd5-perkalian-dan-pembagian-pecahan': [
    {
      title: 'Makna Perkalian Pecahan & Konsep Kebalikan (Resiprokal)',
      content_md: String.raw`Mengalikan suatu bilangan dengan pecahan $\frac{a}{b}$ berarti mengambil sebagian $\frac{a}{b}$ bagian dari bilangan tersebut (**"dari"** berarti kali). Berbeda dengan penjumlahan, perkalian **tidak perlu menyamakan penyebut**:

$$\frac{a}{b} \times \frac{c}{d} = \frac{a \times c}{b \times d}$$

**Kebalikan (Resiprokal):** Kebalikan dari pecahan $\frac{c}{d}$ adalah $\frac{d}{c}$ (tukar posisi pembilang dan penyebut), sebab $\frac{c}{d} \times \frac{d}{c} = 1$. Untuk pembagian pecahan, ubah menjadi perkalian dengan kebalikannya:
$$\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}$$`,
    },
    {
      title: 'Aturan Wajib Pecahan Campuran & Teknik Coret Silang',
      content_md: String.raw`**Aturan Emas:** Sebelum mengalikan atau membagi pecahan campuran atau bilangan bulat:
1. Ubah **semua pecahan campuran** ke **pecahan biasa** terlebih dahulu!
2. Ubah bilangan bulat $k$ menjadi $\frac{k}{1}$.
3. Sebelum mengalikan pembilang dengan pembilang, lakukan **penyederhanaan silang (coret silang)** dengan membagi pasangan pembilang-penyebut yang memiliki FPB $> 1$ agar angkanya tetap kecil.

**Contoh Soal 1:** Hitunglah hasil dari $2\frac{1}{4} \times \frac{8}{15}$.
1. Ubah pecahan campuran ke pecahan biasa: $2\frac{1}{4} = \frac{9}{4}$.
2. Kalikan dan coret silang ($8$ dan $4$ dibagi $4$; $9$ dan $15$ dibagi $3$):
$$\frac{9}{4} \times \frac{8}{15} = \frac{3}{1} \times \frac{2}{5} = \frac{6}{5} = \mathbf{1\frac{1}{5}}$$`,
    },
    {
      title: 'Pembagian ke Dalam Wadah & Kesalahan Membalik Pecahan yang Salah',
      content_md: String.raw`Pembagian pecahan sering muncul dalam soal membagi kain, tali, atau air menjadi beberapa bagian yang ukurannya pecahan.

**Contoh Soal 2:** Ibu mempunyai $3\frac{3}{4}\text{ liter}$ madu yang akan dituang ke dalam botol kecil berkapasitas $\frac{3}{8}\text{ liter}$. Berapa botol yang terisi penuh?
1. Kalimat matematikanya: $3\frac{3}{4} \div \frac{3}{8}$.
2. Ubah ke pecahan biasa: $\frac{15}{4} \div \frac{3}{8}$.
3. Balik pecahan **pembagi** ($\frac{3}{8} \to \frac{8}{3}$) dan ubah $\div$ menjadi $\times$:
$$\frac{15}{4} \times \frac{8}{3} = \frac{5}{1} \times \frac{2}{1} = \mathbf{10\text{ botol}}$$

> **Kesalahan yang Sering Terjadi:** Membalik pecahan **pertama** (yang dibagi) bukan pecahan pembagi, atau mengalikan pecahan campuran dengan cara $2\frac{1}{4} \times 1\frac{1}{2} = (2\times 1) + (\frac{1}{4}\times \frac{1}{2})$ — ini sangat keliru karena mengabaikan sifat distributif!

**Rangkuman Inti:**
- Pada $\times$ dan $\div$, **wajib ubah semua pecahan campuran ke pecahan biasa**.
- Pada pembagian $\frac{a}{b} \div \frac{c}{d}$, yang dibalik selalu pecahan sebelah **kanan** ($\frac{c}{d} \to \frac{d}{c}$).`,
    },
  ],

  'sd5-persentase': [
    {
      title: 'Aplikasi Persentase: Diskon, Bunga Sederhana, Untung & Rugi',
      content_md: String.raw`Di kelas 5, persentase dipakai untuk menyelesaikan masalah keuangan dan perbandingan bagian:
- **Nilai bagian dari total:** $\text{Bagian} = \frac{p}{100} \times \text{Total}$
- **Diskon (Potongan Harga):** $\text{Besar Diskon} = \%\text{Diskon} \times \text{Harga Awal}$, lalu $\text{Harga Bayar} = \text{Harga Awal} - \text{Diskon} = (100\% - \%\text{Diskon}) \times \text{Harga Awal}$.
- **Kenaikan/Bunga:** $\text{Nilai Akhir} = (100\% + \%\text{Kenaikan}) \times \text{Nilai Awal}$.`,
    },
    {
      title: 'Mencari Nilai Awal (100%) Jika Nilai Persen Tertentu Diketahui',
      content_md: String.raw`Dengan **Metode Kesatuan (Unitary Method)**, jika $p\%$ bernilai $X$, kamu dapat menemukan $1\%$ atau $100\%$ dengan mudah:
$$\text{Nilai Total } (100\%) = X \times \frac{100}{p}$$

**Contoh Soal 1:** Setelah mendapat diskon $20\%$, harga sepasang sepatu menjadi $\text{Rp}240.000$. Berapakah harga sepatu sebelum didiskon?
1. Harga setelah diskon $20\%$ setara dengan $100\% - 20\% = 80\%$ dari harga awal.
2. Maka $80\%$ bagian $= \text{Rp}240.000$.
3. Harga awal ($100\%$):
$$\text{Rp}240.000 \times \frac{100}{80} = \text{Rp}3.000 \times 100 = \mathbf{\text{Rp}300.000}$$`,
    },
    {
      title: 'Persentase Perubahan & Kesalahan Mengalikan Persen ke Harga Diskon',
      content_md: String.raw`Untuk mencari persentase kenaikan atau penurunan, pembanding di penyebut **selalu nilai awal (mula-mula)**, bukan nilai akhir:
$$\%\text{Perubahan} = \frac{\text{Selisih}}{\text{Nilai Awal}} \times 100\%$$

**Contoh Soal 2:** Jumlah anggota klub sains bulan lalu adalah $25$ siswa dan bulan ini naik menjadi $30$ siswa. Berapa persen kenaikannya?
1. Kenaikan $= 30 - 25 = 5$ siswa.
2. Bandingkan dengan jumlah **awal** ($25$ siswa): $\frac{5}{25} \times 100\% = \mathbf{20\%}$.

> **Kesalahan yang Sering Terjadi:** Saat mencari harga sebelum diskon $20\%$ dari $\text{Rp}240.000$, siswa langsung menambah $20\% \times \text{Rp}240.000 = \text{Rp}288.000$! Padahal $20\%$ dihitung dari harga awal ($100\%$), sehingga $\text{Rp}240.000$ adalah $80\%$-nya.

**Rangkuman Inti:**
- Harga bayar setelah diskon $d\%$ adalah $(100 - d)\%$ dari harga awal.
- Persentase perubahan selalu dibagi **nilai awal**.`,
    },
  ],

  'sd5-penjumlahan-dan-pengurangan-desimal': [
    {
      title: 'Penjumlahan & Pengurangan Desimal Hingga Perseribuan',
      content_md: String.raw`Aturan inti operasi tambah dan kurang bilangan desimal hingga $3$ angka di belakang koma (perseribuan) adalah **kesetaraan nilai tempat**:
- Satuan lurus dengan satuan.
- Tanda koma ($,$) **wajib sejajar vertikal**.
- Persepuluhan, perseratusan, dan perseribuan lurus pada kolomnya masing-masing.

Jika bilangan bulat dikurangi desimal (misalnya $12 - 3{,}475$), ubah bilangan bulat tersebut dengan menambahkan koma dan nol di belakangnya ($12{,}000 - 3{,}475$) agar proses meminjam berjalan rapi tanpa kolom yang kosong.`,
    },
    {
      title: 'Operasi Campuran Desimal & Pecahan Sederhana',
      content_md: String.raw`Jika dalam satu ekspresi terdapat penjumlahan/pengurangan beruntun atau campuran bilangan bulat dan desimal, kerjakan berurutan dari kiri ke kanan sambil memastikan koma tetap lurus.

**Contoh Soal 1:** Hitunglah nilai dari $15{,}4 - 6{,}78 + 2{,}35$.
1. Hitung $15{,}40 - 6{,}78$ dulu dengan meminjam:
   $$15{,}40 - 6{,}78 = 8{,}62$$
2. Tambahkan $2{,}35$:
   $$8{,}62 + 2{,}35 = \mathbf{10{,}97}$$`,
    },
    {
      title: 'Aplikasi Pengukuran Panjang/Massa & Kesalahan Menyejajarkan Digit Kanan',
      content_md: String.raw`Dalam praktikum sains maupun belanja bahan kue, angka pengukuran sering memiliki jumlah digit desimal yang berbeda.

**Contoh Soal 2:** Sebatang kawat panjangnya $8\text{ meter}$. Dipotong berturut-turut sepanjang $2{,}45\text{ m}$ dan $1{,}8\text{ m}$. Berapa meter sisa kawat sekarang?
1. Jumlah kawat yang dipotong: $2{,}45 + 1{,}80 = 4{,}25\text{ m}$.
2. Sisa kawat: $8{,}00 - 4{,}25 = \mathbf{3{,}75\text{ m}}$.

> **Kesalahan yang Sering Terjadi:** Meluruskan angka desimal dari ujung paling kanan seperti bilangan bulat (misalnya $2{,}45 + 1{,}8$ ditaruh angka $8$ di bawah angka $5$ menghasilkan $2{,}63$). Selalu luruskan **posisi tanda komanya**, bukan rata kanannya!

**Rangkuman Inti:**
- Tambahkan angka $0$ di belakang koma agar banyak angka di kanan koma sama rata.
- Koma selalu lurus vertikal ke bawah, termasuk pada hasilnya.`,
    },
  ],

  'sd5-perkalian-dan-pembagian-desimal': [
    {
      title: 'Aturan Menghitung Posisi Koma pada Perkalian Desimal',
      content_md: String.raw`Berbeda dengan penjumlahan, pada **perkalian desimal** tanda koma **tidak perlu diluruskan**.
1. Abaikan koma sementara dan kalikan kedua bilangan seperti bilangan bulat biasa.
2. Hitung **jumlah seluruh angka di belakang koma** dari kedua faktor pengali.
3. Letakkan koma pada hasil akhir dengan menghitung sejumlah langkah tersebut **dari paling kanan**.

$$\text{Banyak desimal hasil} = (\text{desimal faktor 1}) + (\text{desimal faktor 2})$$
Contoh: $0{,}3 \times 0{,}25 \rightarrow 3 \times 25 = 75$. Total $1 + 2 = 3$ angka di belakang koma $\Rightarrow \mathbf{0{,}075}$.`,
    },
    {
      title: 'Pembagian Desimal dengan Cara Menggeser Koma (Dikali 10ⁿ)',
      content_md: String.raw`Membagi oleh bilangan desimal (seperti $4{,}8 \div 0{,}12$) paling aman dilakukan dengan **mengubah pembagi menjadi bilangan bulat** terlebih dahulu:
1. Kalikan **pembagi dan yang dibagi** dengan kelipatan $10$ yang sama ($10, 100,$ atau $1.000$) sampai pembaginya tidak punya koma lagi.
2. Lakukan porogapit biasa dengan memperhatikan kapan koma mulai dilewati.

**Contoh Soal 1:** Hitunglah hasil dari $7{,}2 \div 0{,}15$.
1. Pembagi $0{,}15$ punya $2$ angka di belakang koma $\rightarrow$ kalikan keduanya dengan $100$:
   $$(7{,}2 \times 100) \div (0{,}15 \times 100) = 720 \div 15$$
2. Bagi seperti bilangan bulat: $720 \div 15 = \mathbf{48}$.`,
    },
    {
      title: 'Perkalian/Pembagian oleh 10, 100, 1000 & Kesalahan Letak Koma',
      content_md: String.raw`Mengalikan dengan $0{,}1$ (atau $\frac{1}{10}$) hasilnya justru lebih kecil, sedangkan membagi oleh $0{,}1$ hasilnya membesar $10$ kali lipat!

**Contoh Soal 2:** Harga $1\text{ kg}$ jeruk adalah $\text{Rp}24.000$. Ibu membeli $1{,}75\text{ kg}$ jeruk. Berapakah yang harus dibayar Ibu?
1. Hitung $1{,}75 \times 24.000$: kalikan $175 \times 24.000 = 4.200.000$.
2. Geser koma ke kiri $2$ langkah (hilangkan $2$ angka nol di akhir): $\mathbf{\text{Rp}42.000}$.

> **Kesalahan yang Sering Terjadi:** Menganggap hasil pembagian selalu lebih kecil daripada bilangan yang dibagi (misalnya mengira $6 \div 0{,}5 = 3$, padahal dalam $6$ terdapat **$12$ buah setengah** sehingga $6 \div 0{,}5 = 12$!).

**Rangkuman Inti:**
- Perkalian desimal: kalikan tanpa koma dulu, lalu jumlahkan total digit desimal.
- Pembagian desimal: geser koma **yang dibagi** dan **pembagi** sama banyak ke kanan hingga pembagi menjadi bilangan bulat.`,
    },
  ],

  'sd5-pangkat-dan-akar-pangkat': [
    {
      title: 'Bilangan Pangkat Tiga (Kubik, a³) & Akar Pangkat Tiga (∛b)',
      content_md: String.raw`Setelah pangkat dua di kelas 4, di kelas 5 kita mempelajari **pangkat tiga (kubik)** yang berkaitan erat dengan volume kubus:
$$a^3 = a \times a \times a$$

**Akar pangkat tiga ($\sqrt[3]{b}$)** mencari bilangan yang jika dipangkatkan tiga hasilnya tepat sama dengan $b$:
$$\text{Jika } a^3 = b, \text{ maka } \sqrt[3]{b} = a$$

**Hafalan Kubik $1^3\text{–}10^3$ (Perhatikan Angka Satuannya):**
$$1^3=1,\; 2^3=8,\; 3^3=27,\; 4^3=64,\; 5^3=125$$
$$6^3=216,\; 7^3=343,\; 8^3=512,\; 9^3=729,\; 10^3=1.000$$`,
    },
    {
      title: 'Operasi Campuran Pangkat Tiga & Mencari Rusuk Kubus',
      content_md: String.raw`Volume sebuah kubus dengan panjang rusuk $s$ adalah $V = s^3$. Maka jika volume kubus diketahui, panjang rusuknya dapat ditemukan lewat akar pangkat tiga:
$$s = \sqrt[3]{V}$$

**Contoh Soal 1:** Hitunglah nilai dari $6^3 - \sqrt[3]{343} \times 4$.
1. Hitung pangkat dan akarnya terlebih dahulu: $6^3 = 6 \times 6 \times 6 = 216$ dan $\sqrt[3]{343} = 7$.
2. Dahulukan perkalian: $7 \times 4 = 28$.
3. Kurangkan: $216 - 28 = \mathbf{188}$.`,
    },
    {
      title: 'Aplikasi Volume Kubus & Kesalahan Umum Menghitung Pangkat Tiga',
      content_md: String.raw`Semua satuan volume dalam liter juga bisa diubah ke $\text{cm}^3$ atau $\text{dm}^3$ sebelum diakarpangkattigakan ($1\text{ liter} = 1\text{ dm}^3 = 1.000\text{ cm}^3$).

**Contoh Soal 2:** Sebuah bak mandi berbentuk kubus terisi penuh air sebanyak $1.728\text{ liter}$. Berapa $\text{dm}$ panjang rusuk bak mandi tersebut?
1. Karena $1\text{ liter} = 1\text{ dm}^3$, maka $V = 1.728\text{ dm}^3$ dan $s = \sqrt[3]{1.728}$.
2. Uji: $10^3 = 1.000$ dan $20^3 = 8.000$. Karena ekor bilangan adalah $8$ (berasal dari $2^3 = 8$), coba $12^3$: $12 \times 12 \times 12 = 1.728$.
3. Jadi panjang rusuknya adalah **$12\text{ dm}$** ($= 120\text{ cm}$).

> **Kesalahan yang Sering Terjadi:** Menghitung $4^3$ sebagai $4 \times 3 = 12$ (seharusnya $4 \times 4 \times 4 = 64$), atau tertukar menuliskan satuan akar pangkat tiga tanpa membedakan $\text{dm}^3$ dan $\text{cm}^3$.

**Rangkuman Inti:**
- $a^3 = a \times a \times a$ (dikalikan berulang $3$ kali).
- Panjang rusuk kubus $= \sqrt[3]{\text{Volume Kubus}}$.`,
    },
  ],

  'sd5-pengukuran': [
    {
      title: 'Konversi Volume (m³, dm³/liter, cm³/mL), Kecepatan & Debit',
      content_md: String.raw`Di kelas 5 terdapat tiga konsep pengukuran terapan penting:
1. **Tangga Satuan Volume Kubik ($^3$) & Liter:**
   - Pada tangga kubik ($\text{km}^3\text{–mm}^3$), tiap turun $1$ tangga dikali **$1.000$** ($10^3$), tiap naik $1$ tangga dibagi **$1.000$**.
   - **Jembatan Emas Volume:** $1\text{ dm}^3 = 1\text{ liter}$ dan $1\text{ cm}^3 = 1\text{ cc} = 1\text{ mL}$.
2. **Kecepatan ($v$):** Hubungan jarak ($s$), kecepatan ($v$), dan waktu ($t$):
   $$v = \frac{s}{t} \qquad s = v \times t \qquad t = \frac{s}{v}$$
3. **Debit ($Q$):** Volume air ($V$) yang mengalir tiap satuan waktu ($t$):
   $$Q = \frac{V}{t} \qquad V = Q \times t \qquad t = \frac{V}{Q}$$`,
    },
    {
      title: 'Menghitung Kecepatan Rata-Rata & Berpapasan Dasar',
      content_md: String.raw`Saat memakai rumus $v = \frac{s}{t}$, **satuan waktu pada kecepatan dan waktu tempuh wajib selaras**! Jika kecepatan dalam $\text{km/jam}$, waktu harus dalam **jam** (misalnya $30\text{ menit} = \frac{1}{2}\text{ jam} = 0{,}5\text{ jam}$).

**Contoh Soal 1:** Sebuah mobil berangkat pukul $08.15$ dan tiba di kota tujuan berjarak $150\text{ km}$ pada pukul $10.45$. Berapakah kecepatan rata-rata mobil tersebut?
1. Hitung lama perjalanan: dari $08.15$ ke $10.45$ adalah $2\text{ jam } 30\text{ menit} = 2{,}5\text{ jam}$ ($\frac{5}{2}\text{ jam}$).
2. Hitung kecepatan:
$$v = \frac{s}{t} = \frac{150}{2{,}5} = \mathbf{60\text{ km/jam}}$$`,
    },
    {
      title: 'Menghitung Debit & Kesalahan Konversi Satuan Waktu/Volume',
      content_md: String.raw`Pada soal debit seperti $\text{liter/detik}$ ke $\text{liter/menit}$, perhatikan bahwa waktu berada di **penyebut** ($1\text{ menit} = 60\text{ detik}$). Jadi aliran selama $1\text{ menit}$ tentu **$60$ kali lebih banyak** daripada aliran selama $1\text{ detik}$!

**Contoh Soal 2:** Sebuah keran mengisi bak berkapasitas $240\text{ liter}$ hingga penuh dalam waktu $12\text{ menit}$. Berapakah debit air tersebut dalam $\text{liter/menit}$ dan $\text{liter/jam}$?
1. $Q = \frac{240\text{ liter}}{12\text{ menit}} = \mathbf{20\text{ liter/menit}}$.
2. Dalam $1\text{ jam}$ ($60\text{ menit}$): $20 \times 60 = \mathbf{1.200\text{ liter/jam}}$.

> **Kesalahan yang Sering Terjadi:** Menulis $2\text{ jam } 30\text{ menit}$ sebagai $2{,}3\text{ jam}$ saat menghitung kecepatan! Karena $30\text{ menit} = \frac{30}{60}\text{ jam} = 0{,}5\text{ jam}$, maka $2\text{ jam } 30\text{ menit}$ yang benar adalah **$2{,}5\text{ jam}$**.

**Rangkuman Inti:**
- Jembatan volume: $1\text{ dm}^3 = 1\text{ L}$ dan $1\text{ cm}^3 = 1\text{ mL}$; tangga kubik turun/naik kelipatan **$1.000$**.
- Ubah menit ke jam dengan membagi $60$, bukan menggeser koma desimal.`,
    },
  ],

  'sd5-geometri-dua-dimensi': [
    {
      title: 'Sifat Bangun Segiempat Lanjutan (Jajar Genjang, Trapesium, Belah Ketupat, Layang-Layang)',
      content_md: String.raw`Selain persegi dan persegi panjang, ada empat bangun segiempat penting dengan sifat simetri dan diagonal masing-masing:

| Bangun Datar | Sisi Sejajar / Sama Panjang | Sifat Diagonal | Rumus Luas |
| :--- | :--- | :--- | :--- |
| **Jajar Genjang** | $2$ pasang sisi sejajar & sama panjang | Saling membagi dua sama panjang | $a \times t$ |
| **Trapesium** | **Tepat $1$ pasang** sisi sejajar ($a \parallel b$) | Pada sama kaki, panjangnya sama | $\frac{(a + b) \times t}{2}$ |
| **Belah Ketupat** | Keempat sisi sama panjang | Berpotongan **tegak lurus** & saling bagi dua | $\frac{d_1 \times d_2}{2}$ |
| **Layang-Layang** | $2$ pasang sisi berdekatan sama panjang | Berpotongan **tegak lurus**, $1$ diagonal membagi $2$ sama | $\frac{d_1 \times d_2}{2}$ |`,
    },
    {
      title: 'Mengenal Unsur Lingkaran Dasar & Bangun Datar Gabungan',
      content_md: String.raw`Pada jajar genjang dan trapesium, garis tinggi ($t$) **selalu tegak lurus** terhadap sisi alas/sisi sejajar (bukan sisi miringnya!). Sementara pada belah ketupat dan layang-layang, $d_1$ dan $d_2$ adalah panjang penuh kedua diagonal dari ujung ke ujung.

**Contoh Soal 1:** Sebuah trapesium siku-siku memiliki panjang sisi sejajar $14\text{ cm}$ dan $22\text{ cm}$, serta tinggi $10\text{ cm}$. Berapakah luas trapesium tersebut?
1. Jumlahkan kedua sisi sejajar: $a + b = 14 + 22 = 36\text{ cm}$.
2. Gunakan rumus luas trapesium:
$$L = \frac{(14 + 22) \times 10}{2} = \frac{36 \times 10}{2} = 18 \times 10 = \mathbf{180\text{ cm}^2}$$`,
    },
    {
      title: 'Penerapan Diagonal & Kesalahan Memakai Setengah Diagonal',
      content_md: String.raw`Sering kali di dalam gambar belah ketupat atau layang-layang hanya dituliskan panjang dari titik pusat ke tepi (setengah diagonal). Kamu harus menjumlahkannya menjadi panjang **diagonal penuh** sebelum memasukkan ke rumus!

**Contoh Soal 2:** Suatu layang-layang mempunyai diagonal masing-masing $16\text{ cm}$ dan $25\text{ cm}$. Hitunglah luas layang-layang tersebut!
1. Langsung gunakan $L = \frac{d_1 \times d_2}{2}$.
2. $L = \frac{16 \times 25}{2} = 8 \times 25 = \mathbf{200\text{ cm}^2}$.

> **Kesalahan yang Sering Terjadi:** Memakai sisi miring jajar genjang/trapesium sebagai tinggi ($t$), atau lupa membagi $2$ pada rumus luas trapesium, belah ketupat, dan layang-layang.

**Rangkuman Inti:**
- Rumus tinggi pada jajar genjang & trapesium wajib tegak lurus sisi sejajar.
- Belah ketupat & layang-layang menggunakan perkalian kedua diagonal penuh dibagi $2$.`,
    },
  ],

  'sd5-rasio': [
    {
      title: 'Pengertian Rasio (Perbandingan), Skala & Bentuk Paling Sederhana',
      content_md: String.raw`**Rasio** membandingkan dua atau lebih besaran sejenis dan ditulis dengan tanda titik dua ($a : b$, dibaca *"a berbanding b"*).

Aturan dasar penulisan rasio:
1. **Satuan harus sama** sebelum dibandingkan (misalnya ubah $\text{cm}$ dan $\text{m}$ ke $\text{cm}$ semua).
2. **Sederhanakan** membagi semua suku dengan FPB-nya (contoh: $12 : 18 = 2 : 3$).
3. **Urutan penting:** Rasio $A : B$ berbeda arti dari $B : A$.

**Skala Peta** adalah rasio antara jarak pada gambar dan jarak sebenarnya dalam satuan $\text{cm}$:
$$\text{Skala} = \frac{\text{Jarak pada Peta}}{\text{Jarak Sebenarnya}}$$`,
    },
    {
      title: 'Menghitung Nilai Sebenarnya dari Rasio (Model Batang / Unitary)',
      content_md: String.raw`Jika rasio $A : B = p : q$ diketahui, pikirkan angka rasio sebagai **banyak bagian/kotak sama besar**:
- Nilai $1$ bagian $= \frac{\text{Nilai yang Diketahui}}{\text{Angka Rasio Pembandingnya}}$.
- Jika diketahui **jumlah** $A + B$, penyebut pembandingnya adalah **$p + q$**.
- Jika diketahui **selisih** $|A - B|$, penyebut pembandingnya adalah **$|p - q|$**.

**Contoh Soal 1:** Perbandingan kelereng Andi dan Budi adalah $3 : 5$. Jika **selisih** kelereng mereka adalah $16$ butir, berapakah banyak kelereng masing-masing?
1. Selisih bagian rasio $= 5 - 3 = 2$ bagian.
2. Nilai $1$ bagian $= 16 \div 2 = 8$ butir.
3. Kelereng Andi $= 3 \times 8 = \mathbf{24\text{ butir}}$; kelereng Budi $= 5 \times 8 = \mathbf{40\text{ butir}}$.`,
    },
    {
      title: 'Konversi Suhu & Skala Peta serta Kesalahan Penyebut Rasio',
      content_md: String.raw`Skala peta maupun perbandingan suhu ($C : R : (F - 32) = 5 : 4 : 9$) bekerja dengan konsep rasio yang sama persis.

**Contoh Soal 2:** Jarak dua kota pada peta adalah $6\text{ cm}$ dengan skala $1 : 500.000$. Berapa $\text{km}$ jarak sebenarnya kedua kota tersebut?
1. Jarak sebenarnya $= 6\text{ cm} \times 500.000 = 3.000.000\text{ cm}$.
2. Ubah $\text{cm}$ ke $\text{km}$ (naik $5$ tangga $\Rightarrow \div 100.000$):
$$\frac{3.000.000}{100.000} = \mathbf{30\text{ km}}$$

> **Kesalahan yang Sering Terjadi:** Saat diketahui *selisih*, siswa memakai jumlah rasio ($p + q$) sebagai pembagi, atau terbalik memakai $p : q$ untuk mencari nilai yang ditanya, serta lupa mengubah $\text{cm}$ ke $\text{km}$ pada soal skala peta.

**Rangkuman Inti:**
- **Diketahui jumlah** $\rightarrow$ bagi dengan **jumlah rasio** ($p + q$); **diketahui selisih** $\rightarrow$ bagi dengan **selisih rasio** ($|p - q|$).
- Skala selalu membandingkan satuan yang sama ($\text{cm}$).`,
    },
  ],

  'sd5-denah-dan-koordinat': [
    {
      title: 'Delapan Arah Mata Angin & Membaca Posisi pada Denah Berpetak',
      content_md: String.raw`Pada peta atau denah konvensional, arah atas selalu menunjuk ke **Utara (U)**. Kedelapan arah mata angin searah jarum jam berurutan tiap $45^\circ$:

$$\text{Utara} \to \text{Timur Laut} \to \text{Timur} \to \text{Tenggara} \to \text{Selatan} \to \text{Barat Daya} \to \text{Barat} \to \text{Barat Laut}$$

Pada denah grid alfanumerik (kolom huruf $A, B, C, \dots$ dan baris angka $1, 2, 3, \dots$), posisi suatu tempat ditulis dalam pasangan **(Kolom, Baris)**, misalnya **(C, 4)**.`,
    },
    {
      title: 'Sistem Koordinat Kartesius (x, y) pada Kuadran I',
      content_md: String.raw`Dalam koordinat Kartesius, letak sebuah titik dinyatakan oleh pasangan terurut **$(x, y)$**:
- Angka pertama **$x$ (absis):** Menunjukkan posisi mendatar pada sumbu horizontal ($X$ — kanan/kiri).
- Angka kedua **$y$ (ordinat):** Menunjukkan posisi tegak pada sumbu vertikal ($Y$ — atas/bawah).
- Titik asal perpotongan kedua sumbu adalah **$(0, 0)$**.

**Aturan Penting:** Selalu baca dan tulis **mendatar ($x$) terlebih dahulu, baru tegak ($y$)** — ingat abjad *"X dulu baru Y"*!

**Contoh Soal 1:** Titik $A(2, 1)$, $B(7, 1)$, dan $C(7, 5)$ merupakan tiga titik sudut sebuah persegi panjang $ABCD$. Di koordinat manakah titik $D$ harus diletakkan?
1. Sisi $AB$ sejajar sumbu-$X$ (ketinggian $y = 1$) dari $x = 2$ ke $x = 7$ (panjang $5$).
2. Sisi $BC$ tegak lurus ke atas dari $y = 1$ ke $y = 5$ pada $x = 7$.
3. Agar membentuk persegi panjang, titik $D$ harus segaris mendatar dengan $C$ ($y = 5$) dan segaris tegak dengan $A$ ($x = 2$), sehingga $D = \mathbf{(2, 5)}$.`,
    },
    {
      title: 'Menentukan Pergeseran Titik & Kesalahan Terbalik (y, x)',
      content_md: String.raw`Jika suatu titik $(x, y)$ bergeser:
- Ke **kanan** (Timur) sejauh $a$: $x$ bertambah ($x + a$).
- Ke **kiri** (Barat) sejauh $a$: $x$ berkurang ($x - a$).
- Ke **atas** (Utara) sejauh $b$: $y$ bertambah ($y + b$).
- Ke **bawah** (Selatan) sejauh $b$: $y$ berkurang ($y - b$).

**Contoh Soal 2:** Dari titik awal $P(3, 2)$, sebuah pion bergerak $4$ satuan ke timur dan $3$ satuan ke utara. Di koordinat berapakah posisi akhir pion?
1. Timur berarti kanan ($+4$ pada $x$): $3 + 4 = 7$.
2. Utara berarti atas ($+3$ pada $y$): $2 + 3 = 5$.
3. Koordinat akhir adalah **$(7, 5)$**.

> **Kesalahan yang Sering Terjadi:** Terbalik menuliskan $(y, x)$ saat membaca grafik atau tertukar arah Barat dan Timur pada kompas (ingat kata **U-S-B-T** atau *"Ular Suka Beli Tomat"*: atas Utara, bawah Selatan, kiri Barat, kanan Timur).

**Rangkuman Inti:**
- Koordinat selalu ditulis **$(x, y)$**: langkah mendatar dulu, baru langkah tegak.
- Timur $= +x$, Barat $= -x$, Utara $= +y$, Selatan $= -y$.`,
    },
  ],

  'sd5-geometri-tiga-dimensi': [
    {
      title: 'Mengenal Unsur Bangun Ruang: Sisi, Rusuk, Titik Sudut & Diagonal',
      content_md: String.raw`Di kelas 5 kita mendalami bangun ruang sisi datar dan lengkung khususnya **kubus** dan **balok** beserta sifat komponennya:

| Bangun Ruang | Banyak Sisi | Banyak Rusuk | Banyak Titik Sudut | Bentuk Sisi |
| :--- | :---: | :---: | :---: | :--- |
| **Kubus** | $6$ | $12$ (sama panjang) | $8$ | $6$ persegi kongruen |
| **Balok** | $6$ | $12$ ($3\times 4$ rusuk sejajar) | $8$ | $3$ pasang persegi panjang |
| **Prisma Segitiga** | $5$ | $9$ | $6$ | $2$ segitiga + $3$ persegi panjang |
| **Limas Segiempat** | $5$ | $8$ | $5$ | $1$ segiempat + $4$ segitiga |`,
    },
    {
      title: 'Volume & Luas Permukaan Kubus serta Balok',
      content_md: String.raw`Untuk **kubus** dengan panjang rusuk $s$ dan **balok** dengan ukuran $p \times l \times t$:
- **Volume Kubus:** $V = s^3$ &nbsp;|&nbsp; **Luas Permukaan Kubus:** $LP = 6 \times s^2$
- **Volume Balok:** $V = p \times l \times t$ &nbsp;|&nbsp; **Luas Permukaan Balok:** $LP = 2(pl + pt + lt)$
- **Total Panjang Rusuk:** Kubus $= 12s$; Balok $= 4(p + l + t)$.

**Contoh Soal 1:** Sebuah akuarium berbentuk balok berukuran panjang $60\text{ cm}$, lebar $40\text{ cm}$, dan tinggi $50\text{ cm}$. Berapa liter kapasitas penuh akuarium tersebut?
1. Hitung volume dalam $\text{cm}^3$: $V = 60 \times 40 \times 50 = 120.000\text{ cm}^3$.
2. Ubah ke liter ($1\text{ liter} = 1.000\text{ cm}^3$):
$$\frac{120.000}{1.000} = \mathbf{120\text{ liter}}$$`,
    },
    {
      title: 'Mencari Dimensi yang Hilang & Kesalahan Tertukar Volume vs Luas Permukaan',
      content_md: String.raw`Apabila volume balok diketahui bersama dua ukurannya, ukuran ketiga (misalnya tinggi $t$) dicari dengan membagi volume dengan luas alas:
$$t = \frac{V}{p \times l}$$

**Contoh Soal 2:** Sebuah balok tanpa tutup terbuat dari kayu dengan panjang $10\text{ cm}$, lebar $8\text{ cm}$, dan tinggi $5\text{ cm}$. Jika ingin mengecat seluruh sisi **luar**nya, berapa luas permukaan yang dicat?
1. Karena **tanpa tutup**, sisi atas ($p \times l$) tidak dihitung $2$ kali, melainkan hanya $1$ kali (alasnya saja)!
2. Hitung: $LP = (p \times l) + 2(p \times t) + 2(l \times t) = (10\times 8) + 2(10\times 5) + 2(8\times 5) = 80 + 100 + 80 = \mathbf{260\text{ cm}^2}$.

> **Kesalahan yang Sering Terjadi:** Memakai rumus penuh $2(pl + pt + lt)$ padahal soal menyatakan wadah **"tanpa tutup"**, atau mengalikan seluruh dimensi ($p \times l \times t$) ketika yang ditanyakan adalah luas permukaan atau jumlah panjang rusuk.

**Rangkuman Inti:**
- Volume mengukur isi ($\text{cm}^3/\text{liter}$); Luas permukaan mengukur luas kulit luar ($\text{cm}^2$).
- Perhatikan keterangan *"tanpa tutup"* sebelum memakai rumus luas permukaan.`,
    },
  ],

  'sd5-jaring-jaring-bangun-tiga-dimensi': [
    {
      title: 'Pengertian Jaring-Jaring & Pola Jaring Kubus (11 Pola Sah)',
      content_md: String.raw`**Jaring-jaring** adalah pembelahan suatu bangun ruang sepanjang rusuk-rusuknya sehingga membentang rata di bidang datar tanpa bagian yang terpisah atau bertumpuk saat dilipat kembali.

Pada **kubus**, terdapat tepat **$11$ pola jaring-jaring yang sah** yang dikelompokkan berdasarkan deretan persegi lurus terpanjang:
- **Pola 1–4–1 ($6$ pola):** $4$ persegi berjajar lurus di tengah, $1$ di satu sisi dan $1$ di sisi berseberangan.
- **Pola 2–3–1 ($3$ pola):** $3$ persegi di tengah, $2$ di satu sisi, $1$ di sisi lain.
- **Pola 2–2–2 ($1$ pola):** Berbentuk tangga berundak.
- **Pola 3–3 ($1$ pola):** Dua baris masing-masing $3$ persegi saling bergeser.`,
    },
    {
      title: 'Menentukan Sisi Berhadapan & Jaring-Jaring Balok, Prisma, Limas',
      content_md: String.raw`Ciri khas jaring-jaring **balok** adalah terdapatnya $3$ pasang persegi panjang yang berhadapan sama besar, sedangkan pada jaring-jaring **prisma segitiga** terdapat $2$ segitiga kongruen di sisi berlawanan dari $3$ persegi panjang, dan **limas segiempat** terdiri dari $1$ alas segiempat yang dikelilingi $4$ segitiga.

**Aturan Sisi Berhadapan pada Kubus:** Pada barisan lurus $3$ atau $4$ persegi berurutan, dua sisi yang **berhadapan** selalu **terpisah oleh tepat $1$ kotak** (melompati $1$ persegi di antaranya).

**Contoh Soal 1:** Sebuah jaring-jaring kubus berpola $1\text{–}4\text{–}1$ mempunyai deretan mendatar berisi persegi berturut-turut bernomor $2, 3, 4, 5$, dengan persegi nomor $1$ menempel di atas nomor $3$ dan nomor $6$ menempel di bawah nomor $5$. Jika nomor $3$ menjadi **alas**, nomor berapakah yang menjadi **tutup**?
1. Nomor $3$ dan $5$ berada di deretan lurus yang sama dan terpisah tepat $1$ kotak (nomor $4$).
2. Maka saat dilipat ke atas, yang berhadapan tepat di atas nomor $3$ (menjadi tutup) adalah nomor **$5$**.`,
    },
    {
      title: 'Mengenali Jaring-Jaring yang Gagal (Bertumpuk) & Kesalahan Umum',
      content_md: String.raw`Sebuah rangkaian $6$ persegi **gagal** menjadi jaring-jaring kubus jika memiliki salah satu ciri berikut:
- Membentuk simpul $4$ persegi membentuk kotak besar $2\times 2$.
- Ada $5$ atau $6$ persegi berderet lurus.
- Kedua kotak penutup berada pada sisi yang sama (sejajar sebelah atas saja, tanpa penyeimbang di sisi bawah).

**Contoh Soal 2:** Mengapa $6$ persegi yang disusun membentuk $1$ baris $4$ kotak dengan **kedua** kotak sayap berada di sisi atas yang sama tidak dapat membentuk kubus?
1. Saat $4$ kotak tengah dilipat membentuk $4$ dinding samping, kedua kotak sayap di sisi atas akan melipat ke posisi **tutup yang sama (bertumpuk)**, sementara bagian alas bawahnya tetap terbuka/bolong!

> **Kesalahan yang Sering Terjadi:** Mengira sembarang rangkaian $6$ persegi yang menempel satu sama lain pasti membentuk kubus, padahal susunan dengan dua sayap di sisi yang sama atau berbentuk huruf $U$ rapat akan saling bertumpuk saat dilipat.

**Rangkuman Inti:**
- Pada jaring-jaring kubus, dua sisi yang berhadapan selalu **selang satu petak** pada jalur lurus.
- Sayap kanan/kiri pada pola 1–4–1 harus berada di **dua sisi berseberangan**.`,
    },
  ],

  'sd5-data-dan-diagram': [
    {
      title: 'Diagram Garis, Diagram Lingkaran Dasar & Mengurutkan Data Tunggal',
      content_md: String.raw`Di kelas 5, penyajian data berkembang menjadi tiga bentuk utama sesuai tujuan pembacaannya:
1. **Diagram Batang:** Membandingkan banyak data antarkategori.
2. **Diagram Garis:** Mengamati **perubahan atau tren naik-turunnya data dari waktu ke waktu** (misalnya suhu badan pasien, tinggi kecambah harian, atau hasil penjualan bulanan).
3. **Diagram Lingkaran (Persen/Derajat Dasar):** Menunjukkan porsi bagian terhadap $1$ keseluruhan ($100\%$ atau $360^\circ$).`,
    },
    {
      title: 'Menghitung Besar Bagian pada Diagram Lingkaran (% dan °)',
      content_md: String.raw`Dalam diagram lingkaran penuh:
- Jika memakai **persen**: Total $= 100\% \Rightarrow \text{Jumlah Kategori } A = \frac{\%A}{100\%} \times \text{Total Data}$.
- Jika memakai **sudut derajat**: Total $= 360^\circ \Rightarrow \text{Jumlah Kategori } A = \frac{\text{Sudut } A}{360^\circ} \times \text{Total Data}$.
- Tanda siku-siku ($\llcorner$) pada juring diagram lingkaran selalu berarti tepat **$90^\circ$ atau $25\%$ ($\frac{1}{4}$ lingkaran)**!

**Contoh Soal 1:** Diagram lingkaran menunjukkan hobi $40$ siswa kelas 5: Futsal $40\%$, Basket $25\%$, Lukis $20\%$, dan sisanya Musik. Berapa siswa yang menyukai Musik?
1. Hitung persen Musik terlebih dahulu: $100\% - (40\% + 25\% + 20\%) = 100\% - 85\% = 15\%$.
2. Hitung banyak siswa:
$$\frac{15}{100} \times 40 = \frac{600}{100} = \mathbf{6\text{ siswa}}$$`,
    },
    {
      title: 'Membaca Tren Diagram Garis & Kesalahan Memakai 100 vs 360',
      content_md: String.raw`Jika yang diketahui bukan total keseluruhan, melainkan jumlah salah satu sektor ($X$), gunakan perbandingan antara sektor yang ditanya dan sektor $X$:
$$\text{Jumlah Ditanya} = \frac{\text{Persen/Sudut Ditanya}}{\text{Persen/Sudut Diketahui}} \times \text{Jumlah Diketahui}$$

**Contoh Soal 2:** Pada diagram lingkaran jenis buah kesukaan, juring Mangga bersudut $120^\circ$ dan juring Apel bersudut $90^\circ$. Jika siswa yang suka Apel ada $18$ anak, berapa anak yang suka Mangga?
1. Gunakan rasio langsung sudutnya: $\text{Mangga} = \frac{120^\circ}{90^\circ} \times 18 = \frac{4}{3} \times 18 = \mathbf{24\text{ anak}}$.

> **Kesalahan yang Sering Terjadi:** Tertukar antara penyebut **$100$** (saat label memakai persen $\%$) dan penyebut **$360$** (saat label memakai derajat $^\circ$), serta tidak menyadari bahwa sudut siku-siku pada lingkaran bernilai $25\%$ atau $90^\circ$.

**Rangkuman Inti:**
- Diagram garis paling tepat untuk data berkelanjutan dari waktu ke waktu.
- Lingkaran penuh $= 100\% = 360^\circ$; sudut siku-siku $= 25\% = 90^\circ$.`,
    },
  ],

  // ======================== KELAS 6 SD (13 Topik) ========================
  'sd6-sifat-sifat-operasi-hitung': [
    {
      title: 'Penguatan Sifat Komutatif, Asosiatif & Distributif pada Bilangan Besar & Negatif',
      content_md: String.raw`Pada bilangan bulat besar, negatif, maupun pecahan di kelas 6, ketiga sifat operasi hitung menjadi alat utama untuk menyederhanakan soal panjang tanpa menghitung mentah:

1. **Komutatif:** $a + b = b + a$ dan $a \times b = b \times a$.
2. **Asosiatif:** $(a + b) + c = a + (b + c)$ dan $(a \times b) \times c = a \times (b \times c)$.
3. **Distributif (Perkalian terhadap Penjumlahan & Pengurangan):**
   $$a \times (b + c) = (a \times b) + (a \times c) \qquad \text{dan} \qquad a \times (b - c) = (a \times b) - (a \times c)$$`,
    },
    {
      title: 'Menggunakan Sifat Distributif Dua Arah (Memecah & Mengeluarkan Faktor)',
      content_md: String.raw`Sifat distributif sangat berguna untuk mengubah perkalian angka "hampir bulat" (seperti $\times 99$ atau $\times 102$) menjadi perkalian ratusan/ribuan, serta menfaktorkan suku yang berulang.

**Contoh Soal 1:** Hitunglah hasil dari $(36 \times 147) - (36 \times 47)$ tanpa mengalikan satu per satu!
1. Perhatikan faktor pengali $36$ muncul di kedua suku.
2. Gunakan sifat distributif terbalik:
$$36 \times (147 - 47) = 36 \times 100 = \mathbf{3.600}$$`,
    },
    {
      title: 'Sifat Distributif pada Bilangan Negatif & Kesalahan Tanda',
      content_md: String.raw`Saat menerapkan sifat distributif atau asosiatif pada bilangan negatif, tanda minus **melekat pada bilangannya**.

**Contoh Soal 2:** Hitunglah $(-25) \times 17 \times (-4)$ secara efisien.
1. Dengan sifat komutatif dan asosiatif perkalian, pasangakan $(-25)$ dengan $(-4)$ terlebih dahulu karena $(-25) \times (-4) = +100$.
2. Kalikan sisanya: $100 \times 17 = \mathbf{1.700}$.

> **Kesalahan yang Sering Terjadi:** Melakukan sifat distributif pada pembagian secara keliru dari kiri, seperti mengira $120 \div (6 + 4) = (120 \div 6) + (120 \div 4) = 50$! Padahal $120 \div 10 = 12$. Pembagian **tidak bersifat distributif di penyebut**!

**Rangkuman Inti:**
- Manfaatkan pasangan bulat ($25\times 4 = 100$, $125\times 8 = 1000$) dengan sifat komutatif/asosiatif.
- Distributif berlaku untuk perkalian terhadap tambah/kurang, bukan membagi sebuah konstanta dengan penjumlahan di penyebut.`,
    },
  ],

  'sd6-konversi-pecahan-dan-desimal': [
    {
      title: 'Jembatan Konversi Penuh: Pecahan Biasa, Campuran, Desimal & Persen',
      content_md: String.raw`Di kelas 6, kamu diharapkan mahir berpindah secara instan di antara keempat bentuk bilangan rasional: pecahan biasa, pecahan campuran, desimal, dan persen.

| Pecahan | Desimal | Persen | Pecahan | Desimal | Persen |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $\frac{1}{2}$ | $0{,}5$ | $50\%$ | $\frac{1}{8}$ | $0{,}125$ | $12{,}5\%$ |
| $\frac{1}{4}$ | $0{,}25$ | $25\%$ | $\frac{3}{8}$ | $0{,}375$ | $37{,}5\%$ |
| $\frac{3}{4}$ | $0{,}75$ | $75\%$ | $\frac{5}{8}$ | $0{,}625$ | $62{,}5\%$ |
| $\frac{1}{5}$ | $0{,}2$ | $20\%$ | $\frac{7}{8}$ | $0{,}875$ | $87{,}5\%$ |

Untuk pecahan yang penyebutnya bukan faktor dari $1000$ (seperti $\frac{1}{3}$ atau $\frac{2}{7}$), lakukan **porogapit** hingga desimal berulang ($0{,}333\dots \approx 0{,}33$).`,
    },
    {
      title: 'Mengubah Persen Berkoma & Desimal Berulang Menjadi Pecahan',
      content_md: String.raw`Apabila persennya mengandung desimal (misalnya $12{,}5\%$ atau $62{,}5\%$), tuliskan dulu sebagai $\frac{12{,}5}{100}$, lalu kalikan pembilang dan penyebut dengan $10$ agar menjadi bilangan bulat ($\frac{125}{1000}$), barulah disederhanakan ($\frac{1}{8}$).

**Contoh Soal 1:** Urutkan bilangan berikut dari yang **terbesar ke terkecil**: $0{,}72;\; 75\%;\; \frac{5}{8};\; \frac{7}{10}$.
1. Ubah seluruhnya ke bentuk persen (atau desimal $3$ angka):
   - $0{,}72 = 72\%$
   - $75\% = 75\%$
   - $\frac{5}{8} = 0{,}625 = 62{,}5\%$
   - $\frac{7}{10} = 0{,}70 = 70\%$
2. Urutkan dari yang terbesar: $75\% > 72\% > 70\% > 62{,}5\% \Rightarrow \mathbf{75\%,\; 0{,}72,\; \frac{7}{10},\; \frac{5}{8}}$.`,
    },
    {
      title: 'Aplikasi Konversi di Soal Cerita & Kesalahan Membulatkan Terlalu Dini',
      content_md: String.raw`Saat mengubah pecahan campuran menjadi desimal atau persen, bilangan bulat di depannya cukup ditaruh di sebelah kiri koma (contoh: $2\frac{3}{4} = 2 + 0{,}75 = 2{,}75 = 275\%$).

**Contoh Soal 2:** Nyatakan bentuk paling sederhana dari $145\%$ sebagai pecahan campuran dan desimal!
1. Desimal: $145\% = \frac{145}{100} = \mathbf{1{,}45}$.
2. Pecahan campuran: $1 + \frac{45}{100} = 1 + \frac{45 \div 5}{100 \div 5} = \mathbf{1\frac{9}{20}}$.

> **Kesalahan yang Sering Terjadi:** Menulis $0{,}5\%$ sama dengan $50\%$! Ingat $0{,}5 = 50\%$, sedangkan $0{,}5\% = \frac{0{,}5}{100} = 0{,}005$ (setengah persen, jauh lebih kecil dari $1\%$).

**Rangkuman Inti:**
- Hafalkan konversi kelipatan $\frac{1}{4}, \frac{1}{5}, \frac{1}{8}$ untuk mempercepat soal perbandingan.
- Hati-hati membedakan desimal $0{,}5$ ($=50\%$) dengan $0{,}5\%$ ($=0{,}005$).`,
    },
  ],

  'sd6-operasi-hitung-pecahan': [
    {
      title: 'Operasi Hitung Campuran Antar-Pecahan (+, −, ×, ÷)',
      content_md: String.raw`Di kelas 6, soal operasi pecahan menggabungkan tanda $+, -, \times, \div$ sekaligus beserta pecahan campuran dan tanda kurung. Aturan prioritas tetap **KuKaBaTaKu**:

1. **Ubah semua pecahan campuran** ke pecahan biasa jika memuat operasi $\times$ atau $\div$.
2. Kerjakan operasi **di dalam tanda kurung** terlebih dahulu.
3. Kerjakan **perkalian dan pembagian** dari kiri ke kanan (ingat: $\div \frac{c}{d}$ menjadi $\times \frac{d}{c}$).
4. Terakhir kerjakan **penjumlahan dan pengurangan** dengan menyamakan penyebut (KPK).`,
    },
    {
      title: 'Menyederhanakan Langkah Kerja & Contoh Operasi Gabungan',
      content_md: String.raw`Jika ada perkalian atau pembagian berurutan seperti $\frac{a}{b} \times \frac{c}{d} \div \frac{e}{f}$, ubah sekaligus menjadi perkalian semua ($\frac{a}{b} \times \frac{c}{d} \times \frac{f}{e}$) lalu coret silang faktor persekutuannya sebelum mengalikan!

**Contoh Soal 1:** Hitunglah nilai dari $\frac{3}{4} + 1\frac{1}{2} \div \frac{3}{5}$.
1. Jangan jumlahkan dulu! Dahulukan pembagian $1\frac{1}{2} \div \frac{3}{5}$:
   $$\frac{3}{2} \div \frac{3}{5} = \frac{3}{2} \times \frac{5}{3} = \frac{5}{2}$$
2. Baru jumlahkan dengan $\frac{3}{4}$ dengan menyamakan penyebut ke $4$:
   $$\frac{3}{4} + \frac{5}{2} = \frac{3}{4} + \frac{10}{4} = \frac{13}{4} = \mathbf{3\frac{1}{4}}$$`,
    },
    {
      title: 'Penerapan Pecahan Bertingkat & Kesalahan Prioritas Operasi',
      content_md: String.raw`Soal cerita pecahan kelas 6 sering berbentuk sisa dari sisa (*"setengah dari sisanya digunakan..."*). Baca teliti apakah pecahan kedua dihitung dari **total awal** atau dari **sisa**!

**Contoh Soal 2:** Pak Ali memanen $120\text{ kg}$ mangga. Sebanyak $\frac{1}{4}$ bagian diberikan ke tetangga, dan $\frac{2}{3}$ **dari sisanya** dijual ke pasar. Berapa $\text{kg}$ mangga yang masih ada?
1. Diberikan ke tetangga: $\frac{1}{4} \times 120 = 30\text{ kg}$, sehingga **sisa tahap 1** $= 120 - 30 = 90\text{ kg}$.
2. Dijual $\frac{2}{3}$ dari sisa: $\frac{2}{3} \times 90 = 60\text{ kg}$.
3. Mangga tersisa akhir $= 90 - 60 = \mathbf{30\text{ kg}}$.

> **Kesalahan yang Sering Terjadi:** Mengurangkan langsung $\frac{1}{4}$ dan $\frac{2}{3}$ dari total awal padahal soal menyebut *"dari sisanya"*, atau menjumlahkan dulu sebelum membagi pada ekspresi $\frac{3}{4} + 1\frac{1}{2} \div \frac{3}{5}$.

**Rangkuman Inti:**
- Selalu patuhi urutan **KuKaBaTaKu** meskipun bilangannya berupa pecahan.
- Bedakan *"dari keseluruhan"* vs *"dari sisanya"* dalam soal cerita.`,
    },
  ],

  'sd6-operasi-hitung-desimal': [
    {
      title: 'Operasi Campuran Desimal & Pembulatan Hasil Akhir',
      content_md: String.raw`Operasi hitung desimal kelas 6 menggabungkan $+, -, \times, \div$ dalam bentuk desimal maupun campuran dengan pecahan/persen.

**Ringkasan Aturan Empat Operasi Desimal:**
- **Tambah & Kurang ($+, -$):** Luruskan **koma ($,$)** secara vertikal.
- **Kali ($\times$):** Kalikan seperti bilangan bulat, total angka di belakang koma adalah **penjumlahan** banyak digit desimal kedua faktor.
- **Bagi ($\div$):** Kalikan kedua bilangan dengan $10^n$ hingga **pembagi menjadi bilangan bulat**, baru bagi seperti biasa.`,
    },
    {
      title: 'Mengubah Bentuk Campuran (Desimal + Pecahan + Persen) ke Satu Format',
      content_md: String.raw`Ketika satu soal memuat berbagai bentuk sekaligus, pilih format yang paling menguntungkan:
- Jika hasil akhir yang diminta berbentuk **desimal**, ubah semua pecahan dan persen menjadi desimal.
- Jika pembagian menghasilkan angka desimal berulang yang panjang (misal $\div 0{,}3$), lebih akurat mengubah desimalnya ke **pecahan biasa** terlebih dahulu!

**Contoh Soal 1:** Hitunglah nilai dari $2{,}5 \times 0{,}4 + 1{,}8 \div 0{,}3$.
1. Kerjakan perkalian dan pembagian secara terpisah terlebih dahulu:
   - $2{,}5 \times 0{,}4$: $25 \times 4 = 100$, geser koma $1 + 1 = 2$ langkah $\rightarrow 1{,}00 = 1$.
   - $1{,}8 \div 0{,}3 = 18 \div 3 = 6$.
2. Jumlahkan kedua hasilnya: $1 + 6 = \mathbf{7}$.`,
    },
    {
      title: 'Soal Cerita Desimal & Kesalahan Menghilangkan Angka Nol Penting',
      content_md: String.raw`Perhatikan letak angka nol yang muncul di tengah antara koma dan angka bukan nol (misalnya $0{,}05$ sangat berbeda dengan $0{,}5$).

**Contoh Soal 2:** Ibu mempunyai $4{,}5\text{ kg}$ tepung. Sebanyak $40\%$ dipakai membuat kue bolu, lalu Ibu membeli lagi $1{,}25\text{ kg}$. Berapa $\text{kg}$ tepung Ibu sekarang?
1. Tepung yang dipakai $= 40\% \times 4{,}5 = 0{,}4 \times 4{,}5 = 1{,}8\text{ kg}$.
2. Sisa setelah dipakai $= 4{,}5 - 1{,}8 = 2{,}7\text{ kg}$.
3. Ditambah pembelian baru $= 2{,}70 + 1{,}25 = \mathbf{3{,}95\text{ kg}}$.

> **Kesalahan yang Sering Terjadi:** Saat menghitung $2{,}5 \times 0{,}4$, siswa menulis hasilnya $10$ atau $0{,}1$ karena salah menghitung banyak geseran koma, atau mengira $1{,}8 \div 0{,}3 = 0{,}6$ (lupa ikut menggeser koma pada angka $1{,}8$!).

**Rangkuman Inti:**
- Jika pembagi desimal digeser $k$ langkah ke kanan, bilangan yang dibagi juga **wajib digeser $k$ langkah ke kanan**.
- Selalu cek kewajaran ukuran hasil akhir dengan taksiran kasar.`,
    },
  ],

  'sd6-bilangan-negatif': [
    {
      title: 'Garis Bilangan Bulat (Negatif, Nol, Positif) & Nilai Mutlak Jarak',
      content_md: String.raw`**Bilangan bulat** ($\mathbb{Z}$) terdiri dari **bilangan bulat negatif** ($\dots, -3, -2, -1$), **nol** ($0$), dan **bilangan bulat positif** ($1, 2, 3, \dots$).

Pada garis bilangan mendatar:
- Makin ke **kanan**, nilainya makin **besar**.
- Makin ke **kiri**, nilainya makin **kecil** (sehingga $-2 > -10$ karena $-2$ lebih kanan daripada $-10$!).
- Nol ($0$) bukan positif maupun negatif, dan membagi garis bilangan secara simetris: lawan dari $+a$ adalah $-a$.

**Selisih / Jarak Antar Dua Suhu atau Ketinggian:** $\text{Selisih} = \text{Nilai Tertinggi} - \text{Nilai Terendah}$.`,
    },
    {
      title: 'Aturan Empat Operasi pada Bilangan Bulat Positif & Negatif',
      content_md: String.raw`1. **Penjumlahan & Pengurangan:**
   - Ubah tanda berdempetan lebih dulu: $a + (-b) = a - b$ dan $a - (-b) = a + b$.
   - Jika bertanda sama: jumlahkan angkanya, tanda mengikuti keduanya (misal $-7 + (-5) = -12$).
   - Jika berlawanan tanda: cari selisih angkanya, tanda hasil mengikuti bilangan yang angkanya lebih besar (misal $-15 + 9 = -6$).
2. **Perkalian & Pembagian:**
   - **Tanda SAMA $\rightarrow$ Positif ($+$):** $(+)\times(+)=+$ dan $(-)\times(-)=+$.
   - **Tanda BERBEDA $\rightarrow$ Negatif ($-$):** $(+)\times(-)=-$ dan $(-)\times(+)=-$.

**Contoh Soal 1:** Hitunglah nilai dari $-18 + (-7) - (-12)$.
1. Ubah tanda berdempetan: $-18 - 7 + 12$.
2. Kerjakan dari kiri: $-18 - 7 = -25$.
3. Terakhir: $-25 + 12 = \mathbf{-13}$.`,
    },
    {
      title: 'Aplikasi Suhu & Kedalaman Laut serta Kesalahan Membandingkan Negatif',
      content_md: String.raw`Bilangan negatif dipakai untuk menyatakan suhu di bawah $0^\circ\text{C}$, kedalaman di bawah permukaan laut, serta posisi mundur atau kerugian.

**Contoh Soal 2:** Suhu di dalam kulkas adalah $-4^\circ\text{C}$, sedangkan suhu ruangan di luar adalah $27^\circ\text{C}$. Berapa derajat Celcius **selisih** suhu ruangan dan kulkas?
1. Selisih $=$ Suhu lebih tinggi $-$ Suhu lebih rendah $= 27 - (-4)$.
2. Karena $-(-)$ menjadi $+$, maka $27 + 4 = \mathbf{31^\circ\text{C}}$.

> **Kesalahan yang Sering Terjadi:** Mengira $(-5) + (-3) = +8$ (mencampur aturan perkalian tanda sama ke dalam penjumlahan!) dan mengira selisih antara $27$ dan $-4$ adalah $27 - 4 = 23^\circ\text{C}$ (tertipu melupakan tanda minus milik $-4$).

**Rangkuman Inti:**
- Aturan *"negatif ketemu negatif jadi positif"* berlaku pada **perkalian, pembagian, dan tanda berdempetan $-(-)$**, **bukan** pada penjumlahan dua bilangan negatif!
- Semakin besar angka di belakang tanda minus, nilainya justru semakin kecil.`,
    },
  ],

  'sd6-operasi-hitung-campuran': [
    {
      title: 'Urutan KuKaBaTaKu Lanjutan dengan Bilangan Bulat Negatif & Pangkat',
      content_md: String.raw`Operasi hitung campuran kelas 6 mengintegrasikan bilangan bulat ribuan, bilangan negatif, tanda kurung, serta empat operasi sekaligus.

**Hierarki Prioritas Resmi (dari tertinggi ke terendah):**
1. **Tanda Kurung** $( \dots )$ — kerjakan bagian terdalam terlebih dahulu.
2. **Perpangkatan & Akar** ($a^2, \sqrt{b}, a^3$).
3. **Perkalian ($\times$) dan Pembagian ($\div$)** — setingkat, kerjakan berurutan dari **kiri ke kanan**.
4. **Penjumlahan ($+$) dan Pengurangan ($-$)** — setingkat, kerjakan berurutan dari **kiri ke kanan**.`,
    },
    {
      title: 'Langkah Sistematis Membongkar Ekspresi Panjang',
      content_md: String.raw`Agar tidak melakukan kesalahan ceroboh pada soal bertingkat, garis bawahi bagian yang berhak dikerjakan lebih dulu di setiap baris lalu tulis ulang sisanya dengan rapi.

**Contoh Soal 1:** Hitunglah hasil dari $120 + (-36) \div 6 \times (-4) - 18$.
1. Ada $\div$ dan $\times$ berurutan: kerjakan dari **kiri ke kanan**!
   - $(-36) \div 6 = -6$.
   - $(-6) \times (-4) = +24$.
2. Ekspresi menyusut menjadi $120 + 24 - 18$.
3. Hitung dari kiri ke kanan: $144 - 18 = \mathbf{126}$.`,
    },
    {
      title: 'Soal Cerita Skor Ujian & Kesalahan Mendahulukan Kali dari Bagi',
      content_md: String.raw`Tipe soal campuran yang paling sering keluar di ujian akhir adalah aturan skor tes (benar, salah, tidak dijawab).

**Contoh Soal 2:** Dalam lomba matematika berisi $40$ soal, jawaban benar mendapat skor $+4$, salah $-2$, dan kosong $-1$. Jika Rani menjawab benar $28$ soal, salah $7$ soal, dan sisanya tidak dijawab, berapakah total skor Rani?
1. Soal kosong $= 40 - (28 + 7) = 5$ soal.
2. Skor total $= (28 \times 4) + (7 \times (-2)) + (5 \times (-1)) = 112 - 14 - 5 = \mathbf{93}$.

> **Kesalahan yang Sering Terjadi:** Menganggap perkalian *selalu* lebih tinggi derajatnya daripada pembagian, sehingga pada $24 \div 6 \times 2$ siswa mengalikan $6 \times 2 = 12$ lebih dulu ($24 \div 12 = 2$). Padahal $\div$ dan $\times$ **sama kuat** dan wajib dikerjakan dari kiri ($24 \div 6 = 4$, lalu $4 \times 2 = 8$)!

**Rangkuman Inti:**
- $\times$ dan $\div$ setara (kiri ke kanan); $+$ dan $-$ setara (kiri ke kanan).
- Jangan pernah melompati kurung atau mengerjakan $+$ sebelum $\times/\div$.`,
    },
  ],

  'sd6-bangun-datar-dan-bangun-ruang': [
    {
      title: 'Klasifikasi Sifat Bangun Datar & Bangun Ruang Lengkap',
      content_md: String.raw`Di kelas 6, seluruh bangun datar dan bangun ruang dirangkum dalam satu peta konsep sifat geometris:

**Bangun Ruang Utama:**
- **Prisma Tegak ($n$-segi):** Memiliki alas dan tutup **sama bentuk dan sejajar**, sisi tegaknya berbentuk persegi panjang. Untuk prisma segi-$n$: jumlah sisi $= n + 2$, rusuk $= 3n$, titik sudut $= 2n$.
- **Limas ($n$-segi):** Memiliki **satu alas** segi-$n$ dan satu titik puncak lancip, sisi tegaknya berbentuk segitiga. Untuk limas segi-$n$: sisi $= n + 1$, rusuk $= 2n$, titik sudut $= n + 1$.
- **Tabung:** $3$ sisi ($2$ lingkaran + $1$ selimut persegi panjang), $2$ rusuk lengkung, **$0$ titik sudut**.
- **Kerucut:** $2$ sisi ($1$ lingkaran + $1$ selimut juring), $1$ rusuk lengkung, **$1$ titik puncak**.
- **Bola:** $1$ sisi lengkung utuh, $0$ rusuk, $0$ titik sudut.`,
    },
    {
      title: 'Membedakan Prisma vs Limas & Diagonal Bidang/Ruang',
      content_md: String.raw`Kata kunci membedakan prisma dan limas adalah bentuk atapnya:
- Jika alas dan atap sama kongruen $\rightarrow$ **Prisma** (kubus dan balok juga merupakan prisma tegak segiempat!).
- Jika sisi atas mengerucut ke satu titik puncak $\rightarrow$ **Limas**.

**Contoh Soal 1:** Sebuah bangun ruang memiliki $7$ sisi, $15$ rusuk, dan $10$ titik sudut, dengan alas dan tutup berbentuk segilima beraturan. Bangun ruang apakah itu?
1. Memiliki alas dan tutup yang sama (sejajar), ciri khas **Prisma**.
2. Karena alasnya segilima ($n = 5$): sisi $= 5 + 2 = 7$, rusuk $= 3 \times 5 = 15$, titik sudut $= 2 \times 5 = 10$ (cocok semua!).
3. Nama bangun ruang tersebut adalah **Prisma Segilima**.`,
    },
    {
      title: 'Menentukan Bangun dari Ciri & Kesalahan Menghitung Rusuk Tabung/Kerucut',
      content_md: String.raw`Nama sebuah prisma atau limas selalu ditentukan oleh **bentuk alasnya**, bukan sisi tegaknya — bahkan jika prismanya digambarkan dalam posisi terbaring!

**Contoh Soal 2:** Perhatikan sebuah tenda yang sisi depan dan belakangnya berupa segitiga kongruen, sementara alas dan kedua atap miringnya berupa persegi panjang. Tenda tersebut berbentuk bangun ruang apa?
1. Meskipun "alas" yang menyentuh tanah berbentuk persegi panjang, dua sisi yang **sejajar dan kongruen** adalah kedua segitiga di depan dan belakang.
2. Jadi tenda tersebut berbentuk **Prisma Segitiga** (dalam posisi terbaring).

> **Kesalahan yang Sering Terjadi:** Mengira alas prisma selalu sisi yang menempel di bawah padahal alas dan tutup adalah **dua sisi yang sejajar dan kongruen**, serta mengira tabung mempunyai $2$ titik sudut.

**Rangkuman Inti:**
- Rumus cepat prisma segi-$n$: Sisi $= n+2$, Rusuk $= 3n$, Titik Sudut $= 2n$.
- Rumus cepat limas segi-$n$: Sisi $= n+1$, Rusuk $= 2n$, Titik Sudut $= n+1$.`,
    },
  ],

  'sd6-luas-dan-keliling': [
    {
      title: 'Luas & Keliling Bangun Datar Gabungan (Komposit SD Kelas 6)',
      content_md: String.raw`Bangun datar gabungan di kelas 6 memadukan persegi, persegi panjang, segitiga, jajar genjang, trapesium, hingga seperempat/setengah lingkaran.

**Strategi Dua Metode:**
1. **Metode Penjumlahan (Partisi):** Potong bangun menjadi $2$ atau lebih bangun dasar yang ukurannya jelas, lalu jumlahkan luas masing-masing.
2. **Metode Pengurangan (Pelubangan):** Hitung luas persegi panjang besar yang membungkusnya, lalu **kurangi** dengan luas bagian yang terpotong/tidak diarsir.`,
    },
    {
      title: 'Menghitung Keliling Bangun Gabungan dengan Teliti',
      content_md: String.raw`Berbeda dengan luas yang dijumlahkan langsung, **keliling bangun gabungan BUKAN hasil penjumlahan keliling tiap bangun pembentuknya**!
- Sisi-sisi yang berimpit di bagian dalam **hilang** dari tepi luar dan tidak dihitung sebagai keliling.
- Cara paling aman: tandai satu titik awal di tepi paling luar, lalu berjalan memutari **garis batas luar** sambil menjumlahkan setiap segmen tepi hingga kembali ke titik awal.

**Contoh Soal 1:** Sebuah bangun berbentuk huruf L tersusun dari dua persegi panjang: bagian tegak berukuran lebar $4\text{ cm}$ dan tinggi $10\text{ cm}$, sedangkan bagian datar memanjang ke kanan dengan panjang total alas $12\text{ cm}$ dan tinggi $4\text{ cm}$. Berapakah luas dan kelilingnya?
1. **Luas:** Potong menjadi persegi panjang tegak ($4 \times 10 = 40\text{ cm}^2$) dan sisa sayap kanan berukuran $(12 - 4) \times 4 = 8 \times 4 = 32\text{ cm}^2$. Total Luas $= 40 + 32 = \mathbf{72\text{ cm}^2}$.
2. **Keliling:** Telusuri tepi luar: $10 + 4 + (10 - 4) + (12 - 4) + 4 + 12 = 10 + 4 + 6 + 8 + 4 + 12 = \mathbf{44\text{ cm}}$.`,
    },
    {
      title: 'Menghitung Bagian Daerah Terarsir & Kesalahan Keliling Gabungan',
      content_md: String.raw`Pada soal mencari luas daerah yang diarsir di dalam bingkai, hitung luas bingkai luarnya lebih dulu lalu kurangkan luas bangun putih di dalamnya.

**Contoh Soal 2:** Taman berbentuk persegi panjang berukuran $20\text{ m} \times 14\text{ m}$. Di tengahnya dibuat kolam belah ketupat dengan panjang diagonal $10\text{ m}$ dan $8\text{ m}$, sisanya ditanami rumput. Berapakah luas area rumput?
1. Luas persegi panjang $= 20 \times 14 = 280\text{ m}^2$.
2. Luas kolam belah ketupat $= \frac{10 \times 8}{2} = 40\text{ m}^2$.
3. Luas rumput $= 280 - 40 = \mathbf{240\text{ m}^2}$.

> **Kesalahan yang Sering Terjadi:** Menjumlahkan keliling dua bangun datar yang ditempel (padahal garis sambungannya berada di dalam sehingga tidak termasuk keliling luar!), atau salah mengurangi ukuran sisi saat membelah bangun L.

**Rangkuman Inti:**
- **Luas gabungan** boleh dipotong-jumlah atau bungkus-kurang.
- **Keliling gabungan** hanya menjumlahkan **garis pembatas terluar**.`,
    },
  ],

  'sd6-lingkaran': [
    {
      title: 'Unsur-Unsur Lingkaran & Nilai Konstanta π (Pi)',
      content_md: String.raw`**Lingkaran** adalah himpunan titik-titik yang berjarak sama terhadap satu titik tetap yang disebut **titik pusat**.

- **Jari-jari ($r$):** Jarak dari titik pusat ke tepi lingkaran.
- **Diameter ($d$):** Tali busur terpanjang yang melewati titik pusat, panjangnya tepat dua kali jari-jari: $d = 2r$ atau $r = \frac{d}{2}$.
- **Busur, Tali Busur, Juring, dan Tembereng:** Busur adalah garis lengkung tepi; juring adalah potongan "slice piza" dibatasi $2$ jari-jari; tembereng dibatasi busur dan tali busur.

**Konstanta $\pi$ (Pi):** Perbandingan keliling terhadap diameter selalu tetap ($\approx 3{,}14159\dots$). Dalam perhitungan SD dipakai:
- $\pi = \frac{22}{7}$ jika $r$ atau $d$ **kelipatan $7$**.
- $\pi = 3{,}14$ jika $r$ atau $d$ **bukan kelipatan $7$**.`,
    },
    {
      title: 'Rumus Keliling & Luas Lingkaran Penuh maupun Bagian Lingkaran',
      content_md: String.raw`Rumus utama lingkaran penuh:
$$K = 2\pi r = \pi d \qquad \text{dan} \qquad L = \pi r^2$$

Untuk bagian lingkaran ($\frac{1}{2}$, $\frac{1}{4}$, atau $\frac{3}{4}$ lingkaran):
- **Luas Bagian:** Cukup kalikan $\frac{1}{2}$, $\frac{1}{4}$, atau $\frac{3}{4}$ dengan $\pi r^2$.
- **Keliling Bagian (Wajib Hati-Hati!):** Panjang busur lengkung **ditambah** panjang garis lurus penutupnya ($+ 2r$ atau $+ d$)! Contoh: Keliling $\frac{1}{2}$ lingkaran tertutup $= \frac{1}{2}\pi d + d$.

**Contoh Soal 1:** Sebuah roda sepeda memiliki jari-jari $21\text{ cm}$. Berapakah keliling dan luas permukaan roda tersebut? ($\pi = \frac{22}{7}$)
1. Karena $r = 21$ kelipatan $7$, gunakan $\pi = \frac{22}{7}$ dan $d = 2 \times 21 = 42\text{ cm}$.
2. Keliling: $K = \frac{22}{7} \times 42 = 22 \times 6 = \mathbf{132\text{ cm}}$.
3. Luas: $L = \frac{22}{7} \times 21 \times 21 = 22 \times 3 \times 21 = \mathbf{1.386\text{ cm}^2}$.`,
    },
    {
      title: 'Jarak Tempuh Roda Berputar & Kesalahan Diameter vs Jari-Jari',
      content_md: String.raw`Jika roda berputar sebanyak $n$ kali tanpa selip, panjang lintasan yang ditempuh adalah $n \times \text{Keliling Roda}$.

**Contoh Soal 2:** Sebuah taman berbentuk **setengah lingkaran** berdiameter $20\text{ m}$ akan dipasangi pagar di sekelilingnya (termasuk sisi lurusnya). Berapakah panjang pagar yang diperlukan? ($\pi = 3{,}14$)
1. Panjang bagian lengkung ($\frac{1}{2}$ busur) $= \frac{1}{2} \times 3{,}14 \times 20 = 31{,}4\text{ m}$.
2. Tambahkan panjang garis lurus (diameter $d = 20\text{ m}$) agar tertutup:
   $$\text{Panjang pagar} = 31{,}4 + 20 = \mathbf{51{,}4\text{ m}}$$

> **Kesalahan yang Sering Terjadi:** Memasukkan diameter ($d$) langsung ke dalam rumus luas $\pi r^2$ (seharusnya dibagi $2$ dulu menjadi $r$!), serta lupa menambahkan panjang diameter ($+d$) saat menghitung keliling bangun setengah atau seperempat lingkaran.

**Rangkuman Inti:**
- Rumus luas lingkaran memakai **jari-jari** ($r = \frac{d}{2}$), bukan diameter.
- Keliling setengah/seperempat lingkaran tertutup $= \text{busur lengkung} + d$.`,
    },
  ],

  'sd6-volume-dan-luas-permukaan-bangun-ruang': [
    {
      title: 'Rumus Umum Volume Prisma & Limas serta Bangun Ruang Lengkung',
      content_md: String.raw`Semua bangun ruang beraturan kelas 6 mengikuti dua keluarga rumus yang mudah diingat:

1. **Keluarga Prisma (Alas & Tutup Sama) — termasuk Kubus, Balok, Prisma Segitiga, Tabung:**
   $$V = \text{Luas Alas} \times t$$
   - Tabung: $V = \pi r^2 t$ &nbsp;|&nbsp; $LP = 2\pi r(r + t)$
   - Prisma Segitiga: $V = L_{\triangle} \times t_{\text{prisma}}$ &nbsp;|&nbsp; $LP = (2 \times L_{\text{alas}}) + (\text{Keliling Alas} \times t_{\text{prisma}})$
2. **Keluarga Limas (Memiliki Titik Puncak Lancip) — termasuk Kerucut:**
   $$V = \frac{1}{3} \times \text{Luas Alas} \times t$$
   - Kerucut: $V = \frac{1}{3}\pi r^2 t$ &nbsp;|&nbsp; **Bola:** $V = \frac{4}{3}\pi r^3$, $LP = 4\pi r^2$.`,
    },
    {
      title: 'Menghitung Volume & Luas Permukaan Tabung dan Prisma',
      content_md: String.raw`Pada prisma segitiga maupun tabung, teliti membedakan **"tinggi alas segitiga"** dengan **"tinggi prisma"** saat menghitung volumenya!

**Contoh Soal 1:** Sebuah kaleng susu berbentuk tabung berjari-jari $7\text{ cm}$ dan tinggi $20\text{ cm}$. Hitunglah volume dan luas seluruh permukaan kaleng tersebut! ($\pi = \frac{22}{7}$)
1. **Volume:** $V = \frac{22}{7} \times 7 \times 7 \times 20 = 154 \times 20 = \mathbf{3.080\text{ cm}^3}$.
2. **Luas Permukaan:** $LP = 2 \times \frac{22}{7} \times 7 \times (7 + 20) = 44 \times 27 = \mathbf{1.188\text{ cm}^2}$.`,
    },
    {
      title: 'Bangun Ruang Gabungan & Kesalahan Lupa Faktor 1/3',
      content_md: String.raw`Volume bangun ruang gabungan (misal tabung ditumpuk kerucut atau kubus ditumpuk limas) diperoleh langsung dengan menjumlahkan volume tiap bagiannya. Namun untuk **luas permukaan gabungan**, luas alas sambungan yang tertempel di dalam **tidak ikut dihitung**!

**Contoh Soal 2:** Sebuah kerucut memiliki diameter alas $12\text{ cm}$ dan tinggi $15\text{ cm}$. Hitunglah volumenya! ($\pi = 3{,}14$)
1. Jari-jari $r = 12 \div 2 = 6\text{ cm}$.
2. Gunakan rumus kerucut dengan faktor $\frac{1}{3}$:
   $$V = \frac{1}{3} \times 3{,}14 \times 6 \times 6 \times 15 = 3{,}14 \times 6 \times 6 \times 5 = 3{,}14 \times 180 = \mathbf{565{,}2\text{ cm}^3}$$

> **Kesalahan yang Sering Terjadi:** Lupa mengalikan faktor **$\frac{1}{3}$** saat menghitung volume limas atau kerucut, serta membiarkan diameter masuk menggantikan jari-jari pada rumus tabung/kerucut/bola.

**Rangkuman Inti:**
- Alas & tutup kongruen $\rightarrow V = L_{\text{alas}} \times t$; berpuncak lancip $\rightarrow V = \frac{1}{3} L_{\text{alas}} \times t$.
- Selalu ubah diameter menjadi $r = \frac{d}{2}$ terlebih dahulu.`,
    },
  ],

  'sd6-koordinat': [
    {
      title: 'Empat Kuadran pada Bidang Koordinat Kartesius Lengkap',
      content_md: String.raw`Setelah belajar bilangan negatif, bidang koordinat Kartesius diperluas dari $1$ kuadran menjadi **empat kuadran** penuh yang dipisahkan oleh sumbu-$X$ (mendatar) dan sumbu-$Y$ (tegak) di pusat $O(0, 0)$:

| Kuadran | Tanda Absis ($x$) | Tanda Ordinat ($y$) | Letak Titik | Contoh |
| :---: | :---: | :---: | :--- | :---: |
| **Kuadran I** | Positif ($+$) | Positif ($+$) | Kanan Atas | $(3, 5)$ |
| **Kuadran II** | Negatif ($-$) | Positif ($+$) | Kiri Atas | $(-4, 2)$ |
| **Kuadran III** | Negatif ($-$) | Negatif ($-$) | Kiri Bawah | $(-2, -6)$ |
| **Kuadran IV** | Positif ($+$) | Negatif ($-$) | Kanan Bawah | $(5, -3)$ |`,
    },
    {
      title: 'Menggambar Bangun Datar & Menghitung Luasnya dari Koordinat',
      content_md: String.raw`Jika titik-titik sudut bangun datar diketahui koordinatnya:
- Jarak mendatar dua titik dengan $y$ sama ($A(x_1, y)$ dan $B(x_2, y)$) adalah $|x_2 - x_1|$ satuan.
- Jarak tegak dua titik dengan $x$ sama ($A(x, y_1)$ dan $C(x, y_2)$) adalah $|y_2 - y_1|$ satuan.

**Contoh Soal 1:** Diketahui persegi panjang $PQRS$ dengan titik $P(-3, -2)$, $Q(5, -2)$, dan $R(5, 4)$. Tentukan koordinat titik $S$ dan hitung luas $PQRS$ dalam satuan luas!
1. Panjang $PQ$ pada $y = -2$: $5 - (-3) = 8$ satuan.
2. Tinggi $QR$ pada $x = 5$: $4 - (-2) = 6$ satuan.
3. Titik $S$ harus sejajar $P$ ($x = -3$) dan sejajar $R$ ($y = 4$), jadi $S = \mathbf{(-3, 4)}$.
4. Luas $PQRS = 8 \times 6 = \mathbf{48\text{ satuan luas}}$.`,
    },
    {
      title: 'Pencerminan Sederhana Terhadap Sumbu & Kesalahan Urutan Kuadran',
      content_md: String.raw`Titik yang tepat berada di atas sumbu-$X$ selalu mempunyai $y = 0$ (contoh: $(4, 0)$), sedangkan titik yang berada di atas sumbu-$Y$ selalu mempunyai $x = 0$ (contoh: $(0, -5)$).

**Contoh Soal 2:** Titik $A(-4, 7)$ digeser ke kanan sejauh $9$ satuan dan ke bawah sejauh $10$ satuan hingga mencapai $A'$. Di kuadran manakah $A'$ berada?
1. Geser kanan $9$: $x' = -4 + 9 = +5$.
2. Geser bawah $10$: $y' = 7 - 10 = -3$.
3. Karena $A'(5, -3)$ bertanda $(+, -)$, maka $A'$ berada di **Kuadran IV**.

> **Kesalahan yang Sering Terjadi:** Membaca urutan titik sumbu $Y$ dulu baru $X$ — terutama saat salah satu koordinatnya bernilai nol (misalnya titik $(0, 5)$ pada sumbu-$Y$ sering keliru dianggap $(5, 0)$). Selain itu, penomoran kuadran berputar **berlawanan arah jarum jam** mulai dari kanan atas!

**Rangkuman Inti:**
- Selalu tulis $(x, y)$: mendatar dulu, baru tegak.
- Urutan Kuadran I $\to$ II $\to$ III $\to$ IV berputar berlawanan arah jarum jam.`,
    },
  ],

  'sd6-data-1-diagram': [
    {
      title: 'Mengolah Data ke Diagram Batang, Garis & Lingkaran Secara Akurat',
      content_md: String.raw`Pada bagian pertama statistika kelas 6, fokusnya adalah **membaca, mengonversi antar-diagram, dan menyusun diagram lingkaran** dari tabel frekuensi:

**Langkah Mengubah Tabel Frekuensi ke Diagram Lingkaran:**
1. Jumlahkan seluruh frekuensi menjadi $N_{\text{total}}$.
2. Hitung sudut tiap kategori: $\theta_i = \frac{f_i}{N_{\text{total}}} \times 360^\circ$.
3. Hitung persentase tiap kategori: $\%_i = \frac{f_i}{N_{\text{total}}} \times 100\%$.
4. Pastikan jumlah semua sudut tepat $360^\circ$ dan jumlah semua persen tepat $100\%$.`,
    },
    {
      title: 'Menyelesaikan Soal Diagram Lingkaran Dua Tahap (Diketahui Selisih/Sebagian)',
      content_md: String.raw`Tidak selalu total seluruh responden ($100\%$ atau $360^\circ$) diketahui sejak awal. Terkadang soal hanya memberi **selisih dua juring**. Gunakan rasio:
$$\text{Jumlah Target} = \frac{\text{Bagian Target}}{\text{Selisih Bagian Diketahui}} \times \text{Selisih Jumlah Nyata}$$

**Contoh Soal 1:** Diagram lingkaran menunjukkan alat transportasi siswa: Jalan Kaki $15\%$, Sepeda $25\%$, Motor $40\%$, dan sisanya Mobil. Jika selisih siswa yang naik Motor dan Jalan Kaki adalah $50$ anak, berapakah banyak siswa yang naik Mobil?
1. Persen Mobil $= 100\% - (15\% + 25\% + 40\%) = 20\%$.
2. Selisih persen Motor dan Jalan Kaki $= 40\% - 15\% = 25\%$.
3. Karena $25\%$ bernilai $50$ anak, maka Mobil ($20\%$):
$$\frac{20\%}{25\%} \times 50 = 20 \times 2 = \mathbf{40\text{ anak}}$$`,
    },
    {
      title: 'Menafsirkan Diagram Batang/Garis & Kesalahan Memotong Sumbu',
      content_md: String.raw`Saat membaca diagram garis maupun batang, perhatikan apakah skala vertikal dimulai dari angka $0$ dan berapa besar jarak per garisnya agar tidak tertipu kesan visual batang yang terlihat jauh lebih tinggi.

**Contoh Soal 2:** Hasil penjualan buku selama $4$ bulan: Jan ($80$), Feb ($120$), Mar ($100$), Apr ($140$). Jika ingin disajikan dalam diagram lingkaran, berapakah besar sudut pusat juring untuk bulan **April**?
1. Total penjualan $= 80 + 120 + 100 + 140 = 440$ buku.
2. Besar sudut bulan April $= \frac{140}{440} \times 360^\circ = \frac{7}{22} \times 360^\circ \approx \mathbf{114{,}5^\circ}$.
*(Jika totalnya $450$, misalnya Mar $= 110$, maka $\frac{140}{450} \times 360^\circ = 112^\circ$ — periksa selalu total frekuensi!)*

> **Kesalahan yang Sering Terjadi:** Memakai $100\%$ langsung sebagai pengali padahal data soal berupa **selisih dua kategori**, atau lupa menjumlah seluruh frekuensi terlebih dahulu saat mengonversi tabel menjadi diagram lingkaran.

**Rangkuman Inti:**
- Gunakan $\times 360^\circ$ untuk sudut lingkaran dan $\times 100\%$ untuk persentase.
- Pada soal selisih juring, bandingkan langsung terhadap selisih persen/derajatnya.`,
    },
  ],

  'sd6-data-2-mean-median-modus-jangkauan': [
    {
      title: 'Empat Ukuran Utama Data: Mean, Median, Modus & Jangkauan',
      content_md: String.raw`Pada bagian kedua statistika kelas 6, kita meringkas sekumpulan data menjadi empat ukuran pemusatan dan penyebaran:

1. **Mean (Rata-Rata, $\bar{x}$):** Jumlah seluruh nilai data dibagi banyaknya data:
   $$\bar{x} = \frac{\text{Jumlah Seluruh Data}}{\text{Banyak Data }(n)}$$
2. **Median (Nilai Tengah):** Nilai yang berada tepat di tengah setelah data **DIURUTKAN** dari terkecil ke terbesar.
   - Jika $n$ ganjil: data urutan ke-$\frac{n+1}{2}$.
   - Jika $n$ genap: rata-rata dua data tengah (urutan ke-$\frac{n}{2}$ dan $\frac{n}{2}+1$).
3. **Modus:** Nilai (atau kategori) yang **paling sering muncul** (frekuensi tertinggi).
4. **Jangkauan (Range):** Selisih nilai maksimum dan minimum ($\text{Terbesar} - \text{Terkecil}$).`,
    },
    {
      title: 'Menghitung Mean & Median dari Data Tunggal maupun Tabel Frekuensi',
      content_md: String.raw`Jika data disajikan dalam tabel nilai dan frekuensi ($f$), **banyak data** adalah jumlah semua frekuensi ($\sum f$), sedangkan **jumlah seluruh data** adalah $\sum (\text{nilai} \times \text{frekuensi})$ — jangan cuma menjumlahkan kolom nilai!

**Contoh Soal 1:** Tentukan **Median** dan **Mean** dari data nilai berikut: $8, 6, 9, 7, 10, 6, 8, 9$.
1. Urutkan data dari terkecil ($n = 8$, genap): $6, 6, 7, 8, 8, 9, 9, 10$.
2. Karena $n = 8$ genap, mediannya rata-rata data ke-$4$ dan ke-$5$:
   $$\text{Median} = \frac{8 + 8}{2} = \mathbf{8}$$
3. Hitung Mean:
   $$\bar{x} = \frac{6+6+7+8+8+9+9+10}{8} = \frac{63}{8} = \mathbf{7{,}875}$$`,
    },
    {
      title: 'Mencari Nilai Data Susulan & Kesalahan Tidak Mengurutkan Data',
      content_md: String.raw`Soal ujian paling populer di kelas 6 adalah mencari nilai baru yang bergabung atau nilai susulan agar rata-rata berubah menjadi target tertentu. Gunakan rumus total nilai: $\text{Total Nilai} = \text{Banyak Data} \times \text{Mean}$.

**Contoh Soal 2:** Rata-rata nilai $9$ siswa adalah $80$. Setelah Dani ikut ujian susulan, rata-rata dari $10$ siswa menjadi $82$. Berapakah nilai ulangan Dani?
1. Total nilai $9$ siswa awal $= 9 \times 80 = 720$.
2. Total nilai $10$ siswa setelah Dani ikut $= 10 \times 82 = 820$.
3. Nilai Dani $= 820 - 720 = \mathbf{100}$.

> **Kesalahan yang Sering Terjadi:** Menghitung **Median tanpa mengurutkan data terlebih dahulu** sehingga langsung mengambil angka di tengah soal! Selain itu, saat mencari modus pada tabel frekuensi, siswa sering menuliskan **angka frekuensinya** ($12$) bukan **nilainya** ($80$).

**Rangkuman Inti:**
- **Wajib urutkan** data sebelum mencari Median dan Jangkauan.
- **Total Nilai** $= n \times \bar{x}$ adalah kunci mencari nilai data susulan atau data hilang.`,
    },
  ],
};

module.exports = { SD_K5_K6_CONCEPTS };
