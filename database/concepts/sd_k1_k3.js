/**
 * Materi Paham Konsep SD Kelas 1 - 3 (20 Topik x 3 Modul = 60 Modul Konsep)
 */

const SD_K1_K3_CONCEPTS = {
  // ======================== KELAS 1 SD (3 Topik) ========================
  'sd1-bilangan-sampai-20': [
    {
      title: 'Mengenal Satuan, Belasan & Nilai Tempat 1–20',
      content_md: String.raw`Bilangan cacah dari $1$ sampai $20$ terbagi menjadi dua kelompok utama agar mudah dipahami:

1. **Bilangan Satuan ($1\text{–}9$):** Terdiri atas tepat $1$ angka yang menunjukkan jumlah benda tunggal.
2. **Bilangan Puluhan & Belasan ($10\text{–}20$):** Angka di sebelah kiri adalah **puluhan** (bernilai $10$), dan angka di sebelah kanan adalah **satuan**.

| Bilangan | Uraian Nilai Tempat | Bentuk Penjumlahan |
| :--- | :--- | :--- |
| $10$ | $1\text{ puluhan} + 0\text{ satuan}$ | $10 + 0$ |
| $14$ | $1\text{ puluhan} + 4\text{ satuan}$ | $10 + 4$ |
| $19$ | $1\text{ puluhan} + 9\text{ satuan}$ | $10 + 9$ |
| $20$ | $2\text{ puluhan} + 0\text{ satuan}$ | $10 + 10$ |

Pada garis bilangan dari kiri ke kanan ($0, 1, 2, \dots, 20$), bilangan di sebelah **kanan** selalu lebih besar ($>$) daripada bilangan di sebelah **kiri** ($<$).`,
    },
    {
      title: 'Pasangan Sepuluh (Number Bonds) & Garis Bilangan',
      content_md: String.raw`Konsep **Pasangan Sepuluh** (dalam Singapore Math disebut *Number Bonds*) membantu kamu menghitung penjumlahan dan pengurangan tanpa harus menghitung jari satu per satu:

$$1 + 9 = 10 \qquad 2 + 8 = 10 \qquad 3 + 7 = 10 \qquad 4 + 6 = 10 \qquad 5 + 5 = 10$$

**Aturan Langkah pada Garis Bilangan:**
- **Penjumlahan ($+$):** Melangkah ke **kanan**.
- **Pengurangan ($-$):** Melangkah ke **kiri**.

**Contoh Soal 1:** Hitunglah hasil dari $7 + 6$ dengan konsep kelompok $10$.
1. Bilangan $7$ membutuhkan $3$ lagi agar menjadi $10$ (karena $7 + 3 = 10$).
2. Pecah bilangan kedua: $6 = 3 + 3$.
3. Gabungkan $7$ dengan $3$ menjadi $10$, lalu tambahkan sisanya:
$$7 + 6 = (7 + 3) + 3 = 10 + 3 = 13$$`,
    },
    {
      title: 'Penerapan Penjumlahan, Pengurangan & Kesalahan Umum',
      content_md: String.raw`Dalam soal cerita sehari-hari, kata kunci **"diberi lagi"**, **"membeli lagi"**, atau **"digabung"** berarti penjumlahan ($+$), sedangkan **"diambil"**, **"diberikan ke teman"**, atau **"selisih"** berarti pengurangan ($-$).

**Contoh Soal 2:** Ibu memiliki $16$ buah jeruk di piring. Adik mengambil $7$ buah jeruk. Berapa sisa jeruk di piring sekarang?
1. Kalimat matematikanya adalah $16 - 7$.
2. Uraikan $16 = 10 + 6$.
3. Kurangkan $7$ dari $10$ terlebih dahulu: $10 - 7 = 3$.
4. Tambahkan kembali dengan $6$: $3 + 6 = 9$.
Jadi, sisa jeruk di piring ada **$9$ buah**.

> **Kesalahan yang Sering Terjadi:** Saat menghitung mundur $16 - 7$, beberapa siswa ikut menghitung angka $16$ sebagai langkah pertama ($16, 15, 14, \dots$) sehingga hasilnya salah menjadi $10$. Selalu mulai hitungan langkah pertama pada angka **setelahnya** ($15, 14, 13, 12, 11, 10, 9$).

**Rangkuman Inti:**
- Bilangan belasan selalu tersusun atas $10 + \text{satuan}$.
- Hafalkan $5$ pasangan bilangan yang jumlahnya $10$ untuk mempercepat hitungan.`,
    },
  ],

  'sd1-pengukuran': [
    {
      title: 'Mengenal Ukuran Panjang, Berat & Waktu Secara Konkret',
      content_md: String.raw`Pengukuran adalah membandingkan ukuran suatu benda dengan benda lain yang dijadikan patokan (satuan).

1. **Satuan Tidak Baku (Panjang & Berat):**
   - Panjang: **jengkal** (ujung ibu jari ke kelingking), **depa**, **langkah**, atau benda seragam seperti **klip kertas** dan **stik es krim**.
   - Berat: membandingkan dengan timbangan sederhana memakai kelereng atau balok mainan (lebih berat, lebih ringan, atau sama berat).
2. **Satuan Baku Panjang Dasar:** Penggaris menggunakan satuan **sentimeter ($\text{cm}$)**.
3. **Membaca Jam Dinding Analog:**
   - **Jarum pendek** menunjuk angka **jam**.
   - **Jarum panjang** di angka **$12$** berarti menit tepat (ditulis **$.00$**).
   - **Jarum panjang** di angka **$6$** berarti setengah jam / $30$ menit (ditulis **$.30$**).`,
    },
    {
      title: 'Cara Mengukur Benda dengan Benar & Membandingkan Selisih',
      content_md: String.raw`Saat mengukur panjang dengan penggaris atau satuan tidak baku, ada syarat wajib agar pengukuran adil dan akurat:

- Benda harus diletakkan **sejajar** dan ujung kirinya tepat mulai dari angka **$0$** (bukan dari angka $1$ atau ujung kayu penggaris yang masih kosong).
- Jika memakai klip kertas, susun berderet **tanpa celah** dan **tidak saling tumpang tindih**.

**Contoh Soal 1:** Pensil Dina diukur dengan penggaris mulai dari angka $0$ hingga angka $14$, sedangkan penghapus mulai dari $0$ hingga $5$. Berapa selisih panjang pensil dan penghapus?
1. Panjang pensil $= 14\text{ cm}$.
2. Panjang penghapus $= 5\text{ cm}$.
3. Selisih berarti ukuran lebih panjang dikurangi ukuran lebih pendek:
$$14\text{ cm} - 5\text{ cm} = 9\text{ cm}$$`,
    },
    {
      title: 'Membaca Jam Setengah & Penerapan Sehari-hari',
      content_md: String.raw`Saat jarum panjang menunjuk angka $6$, setengah jam sudah berjalan sehingga jarum pendek tidak lagi tepat di satu angka, melainkan berada **di tengah-tengah antara dua angka**. Contoh: jika jarum pendek berada di antara $8$ dan $9$ sementara jarum panjang di $6$, jam menunjukkan pukul **$08.30$** (jam setengah sembilan).

**Contoh Soal 2:** Raka mulai belajar pukul $07.00$ dan selesai pukul $09.00$. Berapa lama Raka belajar?
1. Hitung selisih jam: $9 - 7 = 2$.
2. Karena kedua menitnya sama-sama $.00$, maka lama belajar Raka adalah **$2\text{ jam}$**.

> **Kesalahan yang Sering Terjadi:** Tertukar antara **jarum pendek** (penunjuk jam) dan **jarum panjang** (penunjuk menit), serta membaca pukul $04.30$ sebagai $05.30$ karena melihat jarum pendek mendekati angka $5$.

**Rangkuman Inti:**
- Mengukur dimulai tepat di titik **$0$**.
- Jarum panjang di $12 \rightarrow .00$, di $6 \rightarrow .30$.`,
    },
  ],

  'sd1-bilangan-sampai-120': [
    {
      title: 'Mengenal Puluhan Penuh hingga Bilangan 100–120',
      content_md: String.raw`Setelah menguasai $1\text{–}20$, kita melanjutkan membilang hingga **$120$**. Kunci utamanya adalah memahami **puluhan penuh** dan pola penambahan $10$:

$$10,\; 20,\; 30,\; 40,\; 50,\; 60,\; 70,\; 80,\; 90,\; 100,\; 110,\; 120$$

Setiap bilangan $2$ angka ($21\text{–}99$) memiliki **puluhan** dan **satuan**, sedangkan bilangan $100\text{–}120$ mulai mengenal **ratusan**:

| Bilangan | Ratusan | Puluhan | Satuan | Dibaca |
| :--- | :---: | :---: | :---: | :--- |
| $47$ | $0$ | $4$ | $7$ | Empat puluh tujuh |
| $89$ | $0$ | $8$ | $9$ | Delapan puluh sembilan |
| $105$ | $1$ | $0$ | $5$ | Seratus lima |
| $118$ | $1$ | $1$ | $8$ | Seratus delapan belas |`,
    },
    {
      title: 'Membandingkan Bilangan & Loncat 10 (Skip Counting)',
      content_md: String.raw`Untuk membandingkan dua bilangan dua digit atau tiga digit sampai $120$, bandingkan dari nilai tempat **paling kiri (terbesar)** terlebih dahulu:
1. Bandingkan **ratusan** (jika salah satu bilangan punya $3$ angka seperti $104$ dan yang lain $2$ angka seperti $98$, jelas $104 > 98$).
2. Jika sama-sama $2$ angka, bandingkan **puluhan** terlebih dahulu, baru **satuan** jika puluhannya sama.

**Pola Tambah/Kurang 10:** Ketika suatu bilangan ditambah atau dikurangi $10$, **angka satuannya tetap**, hanya angka **puluhannya** yang bertambah $1$ atau berkurang $1$.

**Contoh Soal 1:** Hitunglah $64 + 20$ dan $84 - 10$.
1. $64 + 20$: angka puluhan $6$ bertambah $2$ menjadi $8$, satuannya tetap $4 \Rightarrow 84$.
2. $84 - 10$: angka puluhan $8$ berkurang $1$ menjadi $7$, satuannya tetap $4 \Rightarrow 74$.`,
    },
    {
      title: 'Urutan Bilangan, Loncatan & Kesalahan Umum',
      content_md: String.raw`Setelah angka $99$, nilai tempat berpindah dari $2$ digit menjadi $3$ digit yaitu **$100$**, kemudian $101, 102, \dots, 120$.

**Contoh Soal 2:** Ibu guru menuliskan barisan bilangan: $85,\; 95,\; \dots,\; 115$. Bilangan berapakah yang tepat mengisi titik-titik tersebut?
1. Amati pola dari $85$ ke $95$: selisihnya $95 - 85 = +10$.
2. Tambahkan $10$ pada $95$: $95 + 10 = 105$.
3. Periksa suku berikutnya: $105 + 10 = 115$ (cocok!).
Jadi bilangan yang tepat adalah **$105$**.

> **Kesalahan yang Sering Terjadi:** Menulis "seratus lima" sebagai **$1005$** karena langsung menggabungkan $100$ dan $5$. Padahal $100 + 5 = 105$ ($1$ ratusan, $0$ puluhan, $5$ satuan).

**Rangkuman Inti:**
- Bilangan tiga digit antara $100$ dan $120$ hanya memiliki $3$ angka, bukan $4$ angka.
- Penjumlahan kelipatan $10$ cukup mengubah digit puluhan saja.`,
    },
  ],

  // ======================== KELAS 2 SD (8 Topik) ========================
  'sd2-bilangan-sampai-100': [
    {
      title: 'Nilai Tempat Puluhan-Satuan & Membandingkan sampai 100',
      content_md: String.raw`Setiap bilangan dua digit dari $10$ sampai $99$ terdiri dari dua posisi nilai tempat:
$$\text{Bilangan } \overline{ab} = (a \times 10) + b$$
Misalnya pada bilangan **$73$**:
- Angka **$7$** menempati nilai tempat **puluhan** $\rightarrow$ nilainya **$70$**.
- Angka **$3$** menempati nilai tempat **satuan** $\rightarrow$ nilainya **$3$**.

Simbol perbandingan yang digunakan:
- $>$ dibaca **lebih dari** (contoh: $81 > 79$).
- $<$ dibaca **kurang dari** (contoh: $45 < 54$).
- $=$ dibaca **sama dengan** (contoh: $30 + 6 = 36$).`,
    },
    {
      title: 'Penjumlahan & Pengurangan Dua Digit (Dengan Menyimpan/Meminjam)',
      content_md: String.raw`Pada operasi hitung dua digit, kita dapat menggunakan cara bersusun pendek atau memisahkan puluhan dan satuan.

**Aturan Menyimpan (Penjumlahan):** Jika jumlah satuan $\ge 10$, simpan $1$ puluhan ke kolom puluhan.
**Aturan Meminjam (Pengurangan):** Jika satuan atas lebih kecil dari satuan bawah, pinjam $1$ puluhan ($= 10$ satuan) dari kolom puluhan.

**Contoh Soal 1:** Hitunglah $48 + 37$.
1. Jumlahkan satuan: $8 + 7 = 15$ (tulis $5$ di satuan, simpan $1$ puluhan).
2. Jumlahkan puluhan beserta simpanan: $4 + 3 + 1 = 8$ puluhan.
3. Hasilnya adalah **$85$**.`,
    },
    {
      title: 'Strategi Kompensasi & Menghindari Kesalahan Meminjam',
      content_md: String.raw`Pengurangan dua digit seperti $72 - 28$ sering memicu kekeliruan saat meminjam. Kamu juga bisa memakai teknik memisahkan atau menambah kedua bilangan dengan angka yang sama.

**Contoh Soal 2:** Di kelas 2 ada $72$ buku cerita. Sebanyak $28$ buku sedang dipinjam siswa. Berapa sisa buku di rak?
1. Cara bersusun: satuan $2$ tidak cukup dikurangi $8$, maka pinjam $1$ puluhan dari $7$ (sisa $6$ puluhan).
2. Satuan menjadi $10 + 2 = 12$, lalu $12 - 8 = 4$.
3. Puluhan menjadi $6 - 2 = 4$.
4. Jadi sisa buku di rak adalah **$44$ buku**.

> **Kesalahan yang Sering Terjadi:** Pada $72 - 28$, siswa langsung mengurangkan angka besar dengan kecil di satuan ($8 - 2 = 6$) sehingga memperoleh $56$ (keliru!). Selalu kurangkan **atas dikurangi bawah**.

**Rangkuman Inti:**
- Selalu hitung dari kolom **satuan** (paling kanan) lebih dulu saat bersusun.
- Jika satuan atas $<$ satuan bawah, wajib pinjam $10$ dari puluhan.`,
    },
  ],

  'sd2-bilangan-sampai-1000': [
    {
      title: 'Mengenal Ratusan, Puluhan & Satuan (100–1.000)',
      content_md: String.raw`Bilangan tiga digit tersusun atas **ratusan**, **puluhan**, dan **satuan**:
$$\overline{abc} = (a \times 100) + (b \times 10) + c$$

Contoh uraian bilangan **$468$**:
- Angka $4$ di tempat **ratusan**, nilainya **$400$**.
- Angka $6$ di tempat **puluhan**, nilainya **$60$**.
- Angka $8$ di tempat **satuan**, nilainya **$8$**.

| Ratusan | Puluhan | Satuan | Penulisan | Dibaca |
| :---: | :---: | :---: | :---: | :--- |
| $3$ | $0$ | $7$ | $307$ | Tiga ratus tujuh |
| $5$ | $4$ | $0$ | $540$ | Lima ratus empat puluh |
| $10$ | $0$ | $0$ | $1000$ | Seribu |`,
    },
    {
      title: 'Mengurutkan & Menghitung Operasi Bilangan Ratusan',
      content_md: String.raw`Untuk mengurutkan beberapa bilangan ratusan (misalnya dari terkecil ke terbesar):
1. Periksa digit **ratusan** terlebih dahulu.
2. Jika ratusan sama, bandingkan digit **puluhan**.
3. Jika puluhan juga sama, bandingkan digit **satuan**.

**Contoh Soal 1:** Hitunglah hasil dari $375 + 248$.
1. **Satuan:** $5 + 8 = 13 \rightarrow$ tulis $3$, simpan $1$ puluhan.
2. **Puluhan:** $7 + 4 + 1 = 12 \rightarrow$ tulis $2$, simpan $1$ ratusan.
3. **Ratusan:** $3 + 2 + 1 = 6$.
4. Jadi, $375 + 248 = \mathbf{623}$.`,
    },
    {
      title: 'Pengurangan dengan Angka Nol di Tengah & Kesalahan Umum',
      content_md: String.raw`Tantangan terbesar pada bilangan $3$ digit adalah pengurangan yang melibatkan angka $0$, seperti $500 - 146$ atau $402 - 158$.

**Contoh Soal 2:** Sebuah sekolah memiliki $500$ lembar kertas gambar. Sebanyak $146$ lembar sudah dibagikan. Berapa lembar kertas yang tersisa?
1. Uraikan $500$ menjadi $499 + 1$ atau pinjam bertingkat: $5$ ratusan dipinjam $1$ $\rightarrow$ $4$ ratusan, $9$ puluhan, $10$ satuan.
2. Kurangkan tiap kolom:
   - Satuan: $10 - 6 = 4$
   - Puluhan: $9 - 4 = 5$
   - Ratusan: $4 - 1 = 3$
3. Hasilnya adalah **$354$ lembar**.

> **Kesalahan yang Sering Terjadi:** Saat menghitung $500 - 146$, puluhan $0$ dianggap langsung menjadi $10$ tanpa ikut berkurang saat dipinjam oleh satuan (menghasilkan $364$, salah!). Jika $10$ dipinjam $1$ oleh satuan, sisanya harus **$9$**.

**Rangkuman Inti:**
- Bilangan $3$ digit ditulis sebagai $\text{Ratusan} + \text{Puluhan} + \text{Satuan}$.
- Pada pengurangan $500 - \dots$, ingat $500 = 400 + 90 + 10$.`,
    },
  ],

  'sd2-pengukuran': [
    {
      title: 'Satuan Baku Panjang (m, cm) & Massa (kg, g)',
      content_md: String.raw`Di kelas 2 SD, kita mulai menggunakan **satuan baku** agar hasil pengukuran sama di mana saja:

1. **Satuan Panjang:**
   - **Meter ($\text{m}$):** Untuk mengukur panjang benda besar (papan tulis, tinggi pintu, panjang tali).
   - **Sentimeter ($\text{cm}$):** Untuk mengukur benda kecil (pensil, buku tulis).
   $$1\text{ m} = 100\text{ cm}$$

2. **Satuan Massa (Berat):**
   - **Kilogram ($\text{kg}$)** dan **Gram ($\text{g}$)**, serta satuan pasar **ons** ($1\text{ kg} = 10\text{ ons}$).
   $$1\text{ kg} = 1000\text{ g}$$`,
    },
    {
      title: 'Konversi Satuan & Menghitung Lama Waktu (Jam – Menit)',
      content_md: String.raw`Untuk mengubah satuan yang berbeda sebelum dijumlahkan atau dikurangkan, **samakan satuannya terlebih dahulu**!
- Dari $\text{m}$ ke $\text{cm}$: kalikan $100$ (tambah dua nol di belakang).
- Dari $\text{cm}$ ke $\text{m}$: bagi $100$ (hilangkan dua nol di belakang).
- Pada jam: **$1\text{ jam} = 60\text{ menit}$**. Setiap langkah jarum panjang ke angka berikutnya bernilai **$5\text{ menit}$**.

**Contoh Soal 1:** Pita merah panjangnya $2\text{ m}$ dan pita biru panjangnya $150\text{ cm}$. Berapa $\text{cm}$ total panjang kedua pita?
1. Ubah pita merah ke $\text{cm}$: $2\text{ m} = 2 \times 100\text{ cm} = 200\text{ cm}$.
2. Jumlahkan kedua panjang:
$$200\text{ cm} + 150\text{ cm} = 350\text{ cm}$$`,
    },
    {
      title: 'Penerapan Berat, Panjang & Kesalahan Umum Satuan',
      content_md: String.raw`Saat menyelesaikan soal gabungan panjang atau berat, selalu periksa satuan yang diminta pada pertanyaan akhir (apakah dalam $\text{cm}$, $\text{m}$, $\text{g}$, atau $\text{kg}$).

**Contoh Soal 2:** Ibu membeli $2\text{ kg}$ gula dan $500\text{ g}$ tepung terigu. Berapa gram total berat belanjaan Ibu?
1. Ubah berat gula menjadi gram: $2\text{ kg} = 2 \times 1000\text{ g} = 2000\text{ g}$.
2. Tambahkan dengan berat tepung: $2000\text{ g} + 500\text{ g} = 2500\text{ g}$.

> **Kesalahan yang Sering Terjadi:** Langsung menjumlahkan angka berbeda satuan, misalnya $2\text{ m} + 150\text{ cm} = 152\text{ cm}$. Itu keliru karena $2\text{ m}$ bernilai $200\text{ cm}$, bukan $2\text{ cm}$.

**Rangkuman Inti:**
- $1\text{ m} = 100\text{ cm}$, $1\text{ kg} = 1000\text{ g}$, $1\text{ jam} = 60\text{ menit}$.
- Wajib samakan satuan sebelum menjumlah atau mengurang.`,
    },
  ],

  'sd2-perkalian-dan-pembagian': [
    {
      title: 'Perkalian sebagai Penjumlahan Berulang & Konsep Pembagian',
      content_md: String.raw`**Perkalian ($a \times b$)** artinya menjumlahkan bilangan **$b$** secara berulang sebanyak **$a$** kali:
$$a \times b = \underbrace{b + b + \dots + b}_{\text{sebanyak } a \text{ kali}}$$
Contoh: $4 \times 5 = 5 + 5 + 5 + 5 = 20$ ($4$ wadah, tiap wadah berisi $5$ permen).

**Pembagian ($p \div q$)** adalah kebalikan dari perkalian (pengurangan berulang hingga $0$ atau membagi sama rata):
$$\text{Jika } 4 \times 5 = 20, \text{ maka } 20 \div 5 = 4 \text{ dan } 20 \div 4 = 5$$`,
    },
    {
      title: 'Sifat Khusus Perkalian (0, 1 & Pertukaran)',
      content_md: String.raw`Menguasai tiga sifat dasar ini membuat kamu langsung hafal banyak fakta perkalian:
1. **Sifat Bilangan $1$:** Bilangan apa pun jika dikali $1$ hasilnya adalah bilangan itu sendiri ($a \times 1 = a$, dan $a \div 1 = a$).
2. **Sifat Bilangan $0$:** Bilangan apa pun jika dikali $0$ hasilnya selalu $0$ ($a \times 0 = 0$).
3. **Sifat Pertukaran (Komutatif):** $a \times b = b \times a$. Jadi jika tahu $3 \times 8 = 24$, kamu otomatis tahu $8 \times 3 = 24$.

**Contoh Soal 1:** Di ruang kelas ada $6$ baris meja. Setiap baris memiliki $4$ kursi. Berapa jumlah seluruh kursi?
1. Banyaknya kelompok $= 6$, isi tiap kelompok $= 4$.
2. Hitung: $6 \times 4 = 4 + 4 + 4 + 4 + 4 + 4 = 24\text{ kursi}$.`,
    },
    {
      title: 'Pembagian Sama Rata & Kesalahan Umum Arti Perkalian',
      content_md: String.raw`Pada pembagian sama rata, gunakan tabel perkalian terbalik agar lebih cepat daripada mengurang berulang satu per satu.

**Contoh Soal 2:** Guru membagikan $36$ pensil warna secara merata kepada $4$ kelompok siswa. Berapa pensil yang diterima setiap kelompok?
1. Kalimat pembagiannya: $36 \div 4$.
2. Cari bilangan yang jika dikalikan $4$ hasilnya $36$: karena $4 \times 9 = 36$, maka $36 \div 4 = 9$.
Jadi setiap kelompok mendapat **$9$ pensil warna**.

> **Kesalahan yang Sering Terjadi:** Menganggap $5 \times 0 = 5$ atau $3 \times 4$ diartikan sama dengan $3 + 4 = 7$. Ingat: $5 \times 0 = 0$ (tidak ada isi sama sekali), dan perkalian adalah **penjumlahan berulang**, bukan dijumlah satu kali.

**Rangkuman Inti:**
- $a \times b$ berarti ada $a$ kelompok yang masing-masing berisi $b$.
- Pembagian adalah kebalikan langsung dari perkalian.`,
    },
  ],

  'sd2-operasi-hitung-campuran': [
    {
      title: 'Urutan Prioritas Operasi Hitung Campuran',
      content_md: String.raw`Jika dalam satu soal muncul beberapa tanda operasi sekaligus ($+, -, \times, \div$), kita **tidak boleh** menghitung asal dari kiri ke kanan tanpa melihat aturan prioritas:

1. **Prioritas 1:** Operasi di dalam **tanda kurung** $( \dots )$ dikerjakan paling dulu.
2. **Prioritas 2:** **Perkalian ($\times$) dan Pembagian ($\div$)** sama kuat $\rightarrow$ kerjakan dari **kiri ke kanan**.
3. **Prioritas 3:** **Penjumlahan ($+$) dan Pengurangan ($-$)** sama kuat $\rightarrow$ kerjakan dari **kiri ke kanan**.`,
    },
    {
      title: 'Aturan Kiri-ke-Kanan untuk Operasi Setara',
      content_md: String.raw`Sering kali siswa mengira penjumlahan lebih kuat daripada pengurangan, atau perkalian lebih kuat daripada pembagian. Padahal:
- $+$ dan $-$ kedudukannya **setara** (kerjakan yang paling kiri dulu).
- $\times$ dan $\div$ kedudukannya **setara** (kerjakan yang paling kiri dulu).

**Contoh Soal 1:** Hitunglah nilai dari $18 + 4 \times 5$.
1. Ada tanda $+$ dan $\times$. Menurut aturan prioritas, $\times$ lebih kuat daripada $+$.
2. Kerjakan perkalian dulu: $4 \times 5 = 20$.
3. Baru jumlahkan dengan $18$:
$$18 + 20 = 38$$`,
    },
    {
      title: 'Menggunakan Tanda Kurung & Menghindari Jebakan Urutan',
      content_md: String.raw`Soal cerita yang melibatkan dua langkah (misalnya membeli beberapa bungkus lalu mengeluarkan sebagian) sebaiknya ditulis sebagai satu kalimat matematika agar urutan operasinya jelas.

**Contoh Soal 2:** Hitunglah hasil dari $24 \div (2 + 4) + 7$.
1. Kerjakan di dalam tanda kurung terlebih dahulu: $2 + 4 = 6$.
2. Kalimat menjadi $24 \div 6 + 7$.
3. Kerjakan pembagian sebelum penjumlahan: $24 \div 6 = 4$.
4. Terakhir tambahkan: $4 + 7 = 11$.

> **Kesalahan yang Sering Terjadi:** Pada $18 + 4 \times 5$, siswa menghitung dari kiri dulu $(18 + 4) \times 5 = 22 \times 5 = 110$. Padahal tanpa kurung, perkalian wajib didahulukan menjadi $18 + 20 = 38$.

**Rangkuman Inti:**
- Ingat singkatan **KuKaBaTaKu**: Kurung $\rightarrow$ Kali/Bagi $\rightarrow$ Tambah/Kurang.
- Untuk operasi yang setingkat, selalu mulai dari kiri ke kanan.`,
    },
  ],

  'sd2-uang': [
    {
      title: 'Mengenal Nilai Mata Uang Rupiah (Koin & Kertas)',
      content_md: String.raw`Mata uang resmi Indonesia adalah **Rupiah ($\text{Rp}$)**. Penulisan nominal rupiah diawali **Rp** tanpa spasi, dan tiga digit terakhir dipisahkan oleh tanda titik (misalnya **Rp5.000**).

| Jenis Uang | Pecahan yang Umum Beredar |
| :--- | :--- |
| **Uang Logam (Koin)** | $\text{Rp}100,\; \text{Rp}200,\; \text{Rp}500,\; \text{Rp}1.000$ |
| **Uang Kertas** | $\text{Rp}1.000,\; \text{Rp}2.000,\; \text{Rp}5.000,\; \text{Rp}10.000,\; \text{Rp}20.000,\; \text{Rp}50.000,\; \text{Rp}100.000$ |

Dua kumpulan uang disebut **setara (senilai)** jika total rupiahnya sama, meskipun jumlah lembar/koinnya berbeda. Misalnya $1$ lembar $\text{Rp}10.000$ setara dengan $2$ lembar $\text{Rp}5.000$.`,
    },
    {
      title: 'Menghitung Total Belanja & Penukaran Pecahan Uang',
      content_md: String.raw`Untuk menghitung total uang dari beberapa jenis pecahan:
1. Kelompokkan uang berdasarkan pecahannya masing-masing.
2. Kalikan banyaknya lembar/koin dengan nilai pecahannya.
3. Jumlahkan seluruh hasilnya dengan meluruskan posisi satuan dan ribuan.

**Contoh Soal 1:** Di dompet Budi ada $2$ lembar uang $\text{Rp}5.000$, $3$ lembar uang $\text{Rp}2.000$, dan $1$ koin $\text{Rp}500$. Berapa total uang Budi?
1. $2 \times \text{Rp}5.000 = \text{Rp}10.000$.
2. $3 \times \text{Rp}2.000 = \text{Rp}6.000$.
3. $1 \times \text{Rp}500 = \text{Rp}500$.
4. Total $= \text{Rp}10.000 + \text{Rp}6.000 + \text{Rp}500 = \mathbf{\text{Rp}16.500}$.`,
    },
    {
      title: 'Menghitung Uang Kembalian & Kesalahan Umum Nol',
      content_md: String.raw`Rumus transaksi jual beli yang selalu berlaku adalah:
$$\text{Kembalian} = \text{Uang yang Dibayarkan} - \text{Total Harga Belanja}$$

**Contoh Soal 2:** Sinta membeli buku tulis seharga $\text{Rp}4.500$ dan penghapus seharga $\text{Rp}1.500$. Jika Sinta membayar dengan $1$ lembar $\text{Rp}10.000$, berapa kembaliannya?
1. Total harga belanja $= \text{Rp}4.500 + \text{Rp}1.500 = \text{Rp}6.000$.
2. Kembalian $= \text{Rp}10.000 - \text{Rp}6.000 = \mathbf{\text{Rp}4.000}$.

> **Kesalahan yang Sering Terjadi:** Salah menghitung jumlah angka nol ($0$), misalnya mengira $\text{Rp}10.000 - \text{Rp}6.500 = \text{Rp}4.500$ (lupa meminjam $1.000$ untuk mengurangi $500$, seharusnya $\text{Rp}3.500$).

**Rangkuman Inti:**
- Gunakan pengelompokan pecahan ribuan terlebih dahulu agar lebih mudah dijumlahkan.
- $\text{Kembalian} = \text{Uang Bayar} - \text{Total Belanja}$.`,
    },
  ],

  'sd2-pecahan': [
    {
      title: 'Arti Pecahan Setengah, Sepertiga & Seperempat',
      content_md: String.raw`**Pecahan** menyatakan bagian dari **satu keseluruhan yang dibagi sama besar**. Pada penulisan $\frac{a}{b}$:
- Angka atas ($a$) disebut **pembilang** (banyak bagian yang diambil/diarsir).
- Angka bawah ($b$) disebut **penyebut** (jumlah seluruh potongan yang **sama besar**).

| Pecahan | Dibaca | Arti Visual |
| :---: | :--- | :--- |
| $\frac{1}{2}$ | Setengah / satu per dua | $1$ bagian dari $2$ potongan sama besar |
| $\frac{1}{3}$ | Sepertiga / satu per tiga | $1$ bagian dari $3$ potongan sama besar |
| $\frac{1}{4}$ | Seperempat / satu per empat | $1$ bagian dari $4$ potongan sama besar |`,
    },
    {
      title: 'Pecahan dari Kumpulan Benda & Membandingkan Besar Potongan',
      content_md: String.raw`Selain memotong $1$ kue atau kertas, pecahan juga dapat menyatakan sebagian dari **kumpulan benda**:
- Untuk mencari $\frac{1}{2}$ dari sekumpulan benda, bagi jumlah benda menjadi **$2$ kelompok sama banyak** ($\div 2$).
- Untuk mencari $\frac{1}{4}$ dari sekumpulan benda, bagi jumlah benda menjadi **$4$ kelompok sama banyak** ($\div 4$).

**Contoh Soal 1:** Ada $12$ buah stroberi di keranjang. Sepertiga ($\frac{1}{3}$) bagian diberikan kepada adik. Berapa banyak stroberi yang diterima adik?
1. Arti $\frac{1}{3}$ dari $12$ adalah membagi $12$ sama rata ke dalam $3$ kelompok.
2. Hitung: $12 \div 3 = 4\text{ stroberi}$.`,
    },
    {
      title: 'Syarat Sama Besar & Kesalahan Umum Membandingkan Pecahan',
      content_md: String.raw`Jika pembilang kedua pecahan sama-sama $1$, semakin besar angka penyebutnya berarti benda tersebut dipotong ke lebih banyak bagian — akibatnya **setiap potongan justru makin kecil**! Jadi:
$$\frac{1}{2} > \frac{1}{3} > \frac{1}{4}$$

**Contoh Soal 2:** Sebuah piza dibagi menjadi $4$ potong sama besar, sedangkan kue bolu berukuran sama dibagi menjadi $2$ potong sama besar. Mana yang ukurannya lebih besar: $1$ potong piza atau $1$ potong bolu?
1. Satu potong piza bernilai $\frac{1}{4}$, sedangkan $1$ potong bolu bernilai $\frac{1}{2}$.
2. Karena $2$ potongan berasal dari pembagian yang lebih sedikit, maka $\frac{1}{2} > \frac{1}{4}$. Jadi **$1$ potong bolu** lebih besar.

> **Kesalahan yang Sering Terjadi:** Menganggap $\frac{1}{4}$ lebih besar daripada $\frac{1}{2}$ hanya karena $4 > 2$. Selain itu, gambar yang terbagi $2$ tetapi ukurannya tidak sama besar **bukan** merupakan pecahan $\frac{1}{2}$.

**Rangkuman Inti:**
- Potongan pecahan wajib **sama besar**.
- Makin besar penyebut pada pecahan satuan ($\frac{1}{n}$), makin kecil nilainya.`,
    },
  ],

  'sd2-geometri': [
    {
      title: 'Mengenal Unsur Bangun Datar: Ruas Garis, Sisi, Sudut & Titik Sudut',
      content_md: String.raw`Bangun datar dibatasi oleh garis-garis lurus (ruas garis). Pada bangun datar terdapat tiga unsur penting:
1. **Sisi (Ruas Garis):** Garis pembatas bagian luar bangun datar.
2. **Titik Sudut:** Titik pertemuan ujung dua sisi yang membentuk pojokan.
3. **Sudut:** Daerah pojokan yang terbentuk di antara dua sisi pada titik sudut.

| Nama Bangun Datar | Jumlah Sisi | Jumlah Sudut | Jumlah Titik Sudut |
| :--- | :---: | :---: | :---: |
| **Segitiga** | $3$ | $3$ | $3$ |
| **Persegi** | $4$ | $4$ | $4$ |
| **Persegi Panjang** | $4$ | $4$ | $4$ |
| **Lingkaran** | $1$ sisi lengkung | $0$ | $0$ |`,
    },
    {
      title: 'Mengenal Bangun Ruang Dasar & Pola Barisan Bangun',
      content_md: String.raw`Berbeda dengan bangun datar yang rata, **bangun ruang** memiliki isi (ruang) di dalamnya, misalnya:
- **Kubus:** Semua $6$ sisinya berbentuk persegi sama besar (seperti dadu).
- **Balok:** Memiliki $6$ sisi berbentuk persegi panjang (seperti kotak sepatu).
- **Tabung:** Alas dan tutupnya berbentuk lingkaran (seperti kaleng susu).
- **Bola:** Seluruh permukaannya melengkung tanpa titik sudut.

**Contoh Soal 1:** Perhatikan pola bangun berikut: $\text{Segitiga, Persegi, Lingkaran, Segitiga, Persegi, \dots}$ Bangun apakah yang tepat berada di urutan ke-$7$?
1. Pola berulang setiap $3$ bangun: $(\text{Segitiga}, \text{Persegi}, \text{Lingkaran})$.
2. Urutan ke-$6$ adalah Lingkaran.
3. Urutan ke-$7$ kembali ke awal pola, yaitu **Segitiga**.`,
    },
    {
      title: 'Ciri Khusus Bangun Ruang & Kesalahan Umum',
      content_md: String.raw`Pada bangun ruang, istilah **ruas garis** disebut **rusuk**, dan sisi permukaannya bisa berbentuk datar atau lengkung. Kubus dan balok sama-sama memiliki **$6$ sisi, $12$ rusuk, dan $8$ titik sudut**, bedanya sisi kubus semuanya sama besar berbentuk persegi.

**Contoh Soal 2:** Andi mengamati benda berbentuk kotak kardus pasta gigi yang memiliki $3$ pasang sisi berhadapan yang sama besar dan $12$ rusuk. Bangun ruang apakah kotak tersebut?
1. Memiliki sisi persegi panjang yang berpasangan sama besar.
2. Jumlah sisi $= 6$, rusuk $= 12$, titik sudut $= 8$.
3. Jadi benda tersebut berbentuk **Balok**.

> **Kesalahan yang Sering Terjadi:** Menyamakan **persegi** dengan **kubus** atau **lingkaran** dengan **bola**. Ingat: persegi dan lingkaran adalah bangun datar ($2\text{D}$, rata di kertas), sedangkan kubus dan bola adalah bangun ruang ($3\text{D}$, punya volume).

**Rangkuman Inti:**
- Pada segi banyak datar: $\text{Banyak Sisi} = \text{Banyak Sudut} = \text{Banyak Titik Sudut}$.
- Kenali pola pengulangan gambar untuk menebak suku berikutnya.`,
    },
  ],

  // ======================== KELAS 3 SD (9 Topik) ========================
  'sd3-bilangan-sampai-ratusan': [
    {
      title: 'Struktur Bilangan Tiga Digit & Garis Bilangan 0–999',
      content_md: String.raw`Bilangan sampai ratusan mencakup seluruh bilangan dari $0$ hingga $999$. Setiap posisi digit punya nilai kelipatan $10$ kali lipat dari kanan ke kiri:
- Paling kanan: **Satuan** ($\times 1$)
- Tengah: **Puluhan** ($\times 10$)
- Paling kiri: **Ratusan** ($\times 100$)

**Contoh Nilai Angka:** Pada bilangan **$835$**, angka **$3$** memiliki nilai tempat puluhan dan nilai angkanya **$30$**.
Pada garis bilangan dengan interval tetap (misalnya loncat $25$ atau loncat $50$), selisih antara dua tanda berurutan selalu sama.`,
    },
    {
      title: 'Penjumlahan & Pengurangan Bilangan Ratusan (Teknik Simpan-Pinjam)',
      content_md: String.raw`Operasi hitung hingga ratusan dapat diselesaikan secara bertahap dengan cara **bersusun** maupun **mendatar (dekomposisi)**:

**Contoh Soal 1:** Hitunglah hasil dari $648 + 275$.
1. Dekomposisi per nilai tempat:
   - Ratusan: $600 + 200 = 800$
   - Puluhan: $40 + 70 = 110$
   - Satuan: $8 + 5 = 13$
2. Jumlahkan semuanya:
$$800 + 110 + 13 = 923$$`,
    },
    {
      title: 'Menemukan Bilangan di Garis Bilangan & Kesalahan Umum',
      content_md: String.raw`Dalam soal cerita maupun garis bilangan, selalu cari besar **loncatan** terlebih dahulu sebelum menentukan bilangan yang hilang.

**Contoh Soal 2:** Pak Tani memanen $720\text{ kg}$ padi pada hari Senin dan $485\text{ kg}$ pada hari Selasa. Berapa $\text{kg}$ selisih panen kedua hari tersebut?
1. Hitung $720 - 485$.
2. Satuan: $0$ pinjam $10$ dari $2$ puluhan $\rightarrow 10 - 5 = 5$ (puluhan sisa $1$).
3. Puluhan: $1$ pinjam $1$ ratusan dari $7 \rightarrow 11 - 8 = 3$ (ratusan sisa $6$).
4. Ratusan: $6 - 4 = 2$. Jadi selisihnya **$235\text{ kg}$**.

> **Kesalahan yang Sering Terjadi:** Tertukar antara **"nilai tempat"** (jawaban berupa kata: ratusan/puluhan/satuan) dan **"nilai angka"** (jawaban berupa bilangan: $800, 30, 5$).

**Rangkuman Inti:**
- Selalu sejajarkan digit satuan, puluhan, dan ratusan saat menjumlah/mengurang bersusun.
- Bedakan pertanyaan *nilai tempat* dan *nilai angka*.`,
    },
  ],

  'sd3-sifat-sifat-operasi-hitung': [
    {
      title: 'Tiga Sifat Utama Operasi Hitung (Komutatif, Asosiatif, Distributif)',
      content_md: String.raw`Terdapat tiga sifat aljabar dasar yang sangat membantu menyederhanakan hitungan:

| Nama Sifat | Rumus pada Penjumlahan | Rumus pada Perkalian |
| :--- | :--- | :--- |
| **Komutatif** (Pertukaran) | $a + b = b + a$ | $a \times b = b \times a$ |
| **Asosiatif** (Pengelompokan) | $(a + b) + c = a + (b + c)$ | $(a \times b) \times c = a \times (b \times c)$ |
| **Distributif** (Penyebaran) | — | $a \times (b + c) = (a \times b) + (a \times c)$ |

Selain itu, bilangan **$0$** adalah identitas penjumlahan ($a + 0 = a$) dan bilangan **$1$** adalah identitas perkalian ($a \times 1 = a$).`,
    },
    {
      title: 'Memanfaatkan Sifat Operasi untuk Menghitung Lebih Mudah',
      content_md: String.raw`Dengan sifat asosiatif dan komutatif, kita bebas menukar urutan atau mengelompokkan angka yang menghasilkan puluhan atau ratusan bulat ($10, 100, 1000$).

**Contoh Soal 1:** Gunakan sifat asosiatif dan komutatif untuk menghitung $37 + 84 + 63$.
1. Tukar posisi $84$ dan $63$ (komutatif), lalu kelompokkan $37$ dan $63$ (asosiatif) karena $37 + 63 = 100$:
$$(37 + 63) + 84 = 100 + 84 = 184$$`,
    },
    {
      title: 'Penerapan Sifat Distributif & Batasan yang Wajib Diingat',
      content_md: String.raw`Sifat **distributif** juga bekerja dua arah: memecah angka besar atau mengeluarkan faktor yang sama!

**Contoh Soal 2:** Hitung nilai dari $(14 \times 25) + (14 \times 75)$ menggunakan sifat distributif.
1. Kedua suku sama-sama dikali $14$. Keluarkan faktor $14$:
$$14 \times (25 + 75)$$
2. Jumlahkan dalam kurung lebih dulu: $25 + 75 = 100$.
3. Kalikan: $14 \times 100 = \mathbf{1400}$.

> **Kesalahan yang Sering Terjadi:** Menerapkan sifat komutatif atau asosiatif pada **pengurangan dan pembagian**. Padahal $10 - 4 \neq 4 - 10$ dan $24 \div 6 \neq 6 \div 24$. Sifat pertukaran dan pengelompokan **hanya berlaku pada penjumlahan ($+$) dan perkalian ($\times$)**.

**Rangkuman Inti:**
- Komutatif & Asosiatif hanya sah untuk $+$ dan $\times$.
- Distributif menyebarkan $\times$ ke dalam $+$ atau $-$.`,
    },
  ],

  'sd3-bilangan-lebih-dari-ratusan': [
    {
      title: 'Mengenal Nilai Tempat Ribuan & Puluh Ribuan (1.000–99.999)',
      content_md: String.raw`Bilangan empat angka ($1.000$ sampai $9.999$) menambahkan nilai tempat **ribuan** di sebelah kiri ratusan. Setelah ratusan, setiap $3$ angka dari kanan diberi tanda pemisah titik (**.**):
$$\overline{abcd} = (a \times 1000) + (b \times 100) + (c \times 10) + d$$

Contoh bilangan **$4.729$**:
- **$4$** = ribuan ($4.000$)
- **$7$** = ratusan ($700$)
- **$2$** = puluhan ($20$)
- **$9$** = satuan ($9$)

Pada bilangan $5$ digit (misalnya $24.500$), angka terdepan menempati nilai **puluh ribuan** ($20.000$).`,
    },
    {
      title: 'Membandingkan & Operasi Hitung Bilangan Ribuan',
      content_md: String.raw`Cara membandingkan dua bilangan ribuan sama seperti sebelumnya: periksa jumlah digit dulu (bilangan $5$ digit selalu $>$ bilangan $4$ digit), lalu bandingkan digit dari paling kiri ke kanan.

**Contoh Soal 1:** Hitunglah hasil dari $3.675 + 2.458$.
1. Satuan: $5 + 8 = 13$ (tulis $3$, simpan $1$).
2. Puluhan: $7 + 5 + 1 = 13$ (tulis $3$, simpan $1$).
3. Ratusan: $6 + 4 + 1 = 11$ (tulis $1$, simpan $1$).
4. Ribuan: $3 + 2 + 1 = 6$.
5. Hasil akhirnya adalah **$6.133$**.`,
    },
    {
      title: 'Aplikasi Jarak/Uang Ribuan & Kesalahan Penulisan Angka Nol',
      content_md: String.raw`Menuliskan bilangan dari kata-kata ke lambang bilangan harus cermat mengisi posisi ratusan, puluhan, atau satuan yang kosong dengan angka $0$.

**Contoh Soal 2:** Jarak kota A ke kota B adalah $6.250\text{ meter}$, sedangkan jarak kota B ke kota C adalah $1.875\text{ meter}$ lebih pendek. Berapa meter jarak kota B ke kota C?
1. Karena lebih pendek, gunakan pengurangan: $6.250 - 1.875$.
2. Hitung bersusun dari kanan ke kiri:
   - Satuan: $10 - 5 = 5$ (puluhan sisa $4$)
   - Puluhan: $14 - 7 = 7$ (ratusan sisa $1$)
   - Ratusan: $11 - 8 = 3$ (ribuan sisa $5$)
   - Ribuan: $5 - 1 = 4$
3. Jadi jarak kota B ke C adalah **$4.375\text{ meter}$**.

> **Kesalahan yang Sering Terjadi:** Menulis "lima ribu empat puluh dua" sebagai **$542$** atau **$5.0042$**. Padahal ribuan membutuhkan tepat $3$ digit di belakang titik, sehingga $5\text{ ribuan} + 0\text{ ratusan} + 4\text{ puluhan} + 2\text{ satuan} = \mathbf{5.042}$.

**Rangkuman Inti:**
- Selalu ada tepat $3$ angka di sebelah kanan tanda titik pemisah ribuan.
- Isikan angka $0$ pada nilai tempat yang tidak disebutkan.`,
    },
  ],

  'sd3-perkalian-dan-pembagian-beberapa-digit': [
    {
      title: 'Perkalian Bilangan Dua–Tiga Digit dengan Satu Digit',
      content_md: String.raw`Untuk mengalikan bilangan puluhan atau ratusan dengan satu angka, kita menggunakan **aturan nilai tempat** (pecah menjadi ribuan/ratusan/puluhan/satuan) atau **cara bersusun ke bawah**:

$$\overline{ab} \times c = (a \times 10 \times c) + (b \times c)$$

**Langkah Bersusun $36 \times 4$:**
1. Kalikan satuan terlebih dahulu: $6 \times 4 = 24$ (tulis $4$, simpan $2$ puluhan).
2. Kalikan puluhan lalu tambah simpanan: $(3 \times 4) + 2 = 12 + 2 = 14$.
3. Gabungkan hasilnya menjadi **$144$**.`,
    },
    {
      title: 'Pembagian Bersusun (Porogapit) & Konsep Sisa Pembagian',
      content_md: String.raw`Pembagian bilangan besar menggunakan metode bersusun (**porogapit**) yang dimulai dari digit **paling kiri (terbesar)**.

Siklus porogapit: **Bagi $\rightarrow$ Kali $\rightarrow$ Kurang $\rightarrow$ Turunkan angka berikutnya**.
Jika hasil akhir pengurangan tidak nol dan lebih kecil daripada pembagi, angka tersebut disebut **sisa**.

**Contoh Soal 1:** Hitunglah hasil dari $96 \div 4$ dengan porogapit.
1. Bagi puluhan: $9 \div 4 = 2$ (sisa $1$, karena $2 \times 4 = 8$ dan $9 - 8 = 1$).
2. Turunkan satuan $6$ di sebelah sisa $1$ sehingga membentuk $16$.
3. Bagi lagi: $16 \div 4 = 4$ (sisa $0$).
4. Jadi $96 \div 4 = \mathbf{24}$.`,
    },
    {
      title: 'Soal Cerita Perkalian/Pembagian & Kesalahan Menyimpan',
      content_md: String.raw`Pemeriksaan balik hasil pembagian dapat dilakukan dengan rumus:
$$\text{Yang Dibagi} = (\text{Pembagi} \times \text{Hasil Bagi}) + \text{Sisa}$$

**Contoh Soal 2:** Ibu membuat $125$ kue bolu dan ingin memasukkannya ke dalam kotak yang masing-masing berisi $6$ kue. Berapa kotak penuh yang terisi dan berapa kue yang tersisa?
1. Hitung $125 \div 6$:
   - Ambil dua angka depan ($12$): $12 \div 6 = 2$ (habis, sisa $0$).
   - Turunkan angka $5$: $5 \div 6 = 0$ sisa $5$.
2. Hasilnya adalah **$20$ kotak penuh** dan **sisa $5$ kue**.
3. Cek balik: $(6 \times 20) + 5 = 120 + 5 = 125$ (tepat!).

> **Kesalahan yang Sering Terjadi:** Saat menghitung $24 \times 3$, siswa menambahkan simpanan **sebelum** mengalikan ($3+1$ lalu $\times 2$) atau lupa menurunkan $0$ di akhir porogapit sehingga $125 \div 6$ dijawab $2$ sisa $5$ (seharusnya $20$ sisa $5$).

**Rangkuman Inti:**
- Perkalian bersusun: **kalikan dulu**, baru tambahkan angka simpanan.
- Pembagian bersusun berjalan dari kiri ke kanan; selalu cek $\text{Hasil} \times \text{Pembagi} + \text{Sisa}$.`,
    },
  ],

  'sd3-pecahan': [
    {
      title: 'Pecahan Biasa, Pecahan Senilai & Garis Bilangan Pecahan',
      content_md: String.raw`Dua pecahan yang berbeda angka bisa memiliki **nilai atau ukuran bagian yang sama persis** — inilah yang disebut **pecahan senilai**.

Cara membuat pecahan senilai: kalikan atau bagi **pembilang dan penyebut dengan bilangan yang sama** (bukan nol):
$$\frac{a}{b} = \frac{a \times k}{b \times k} = \frac{a \div k}{b \div k}$$

Contoh: $\frac{1}{2} = \frac{1 \times 2}{2 \times 2} = \frac{2}{4} = \frac{3}{6} = \frac{4}{8}$.
Jika semua ditaruh pada garis bilangan dari $0$ hingga $1$, $\frac{1}{2}$ dan $\frac{2}{4}$ berada di titik yang tepat sama (tengah-tengah).`,
    },
    {
      title: 'Membandingkan & Operasi Pecahan Berpenyebut Sama',
      content_md: String.raw`Jika **penyebut kedua pecahan sudah sama**:
- Untuk membandingkan: cukup bandingkan **pembilangnya** (contoh: $\frac{5}{8} > \frac{3}{8}$ karena $5 > 3$).
- Untuk menjumlahkan atau mengurangkan: **cukup operasikan pembilangnya**, sedangkan **penyebutnya TETAP**.
$$\frac{a}{c} \pm \frac{b}{c} = \frac{a \pm b}{c}$$

**Contoh Soal 1:** Hitunglah hasil dari $\frac{2}{7} + \frac{4}{7}$.
1. Kedua penyebut sudah sama yaitu $7$.
2. Jumlahkan pembilangnya: $2 + 4 = 6$.
3. Penyebut tetap $7$, sehingga hasilnya $\mathbf{\frac{6}{7}}$.`,
    },
    {
      title: 'Menyederhanakan Pecahan & Kesalahan Penyebut Ikut Dijumlahkan',
      content_md: String.raw`Suatu pecahan dikatakan paling sederhana jika pembilang dan penyebutnya tidak bisa dibagi oleh angka yang sama lagi selain $1$.

**Contoh Soal 2:** Adit memakan $\frac{3}{8}$ bagian semangka dan adiknya memakan $\frac{2}{8}$ bagian. Berapa bagian semangka yang masih tersisa dari $1$ buah semangka utuh?
1. $1$ semangka utuh $= \frac{8}{8}$.
2. Total yang dimakan $= \frac{3}{8} + \frac{2}{8} = \frac{5}{8}$.
3. Sisa semangka $= \frac{8}{8} - \frac{5}{8} = \mathbf{\frac{3}{8}}$.

> **Kesalahan yang Sering Terjadi:** Menjumlahkan baik pembilang maupun penyebutnya, misalnya $\frac{2}{7} + \frac{4}{7} = \frac{6}{14}$! Penyebut menunjukkan ukuran tiap potong kue sehingga **tidak boleh dijumlahkan**.

**Rangkuman Inti:**
- Pecahan senilai didapat dengan mengali atau membagi pembilang dan penyebut dengan angka yang sama.
- Penjumlahan/pengurangan penyebut sama hanya mengoperasikan pembilang.`,
    },
  ],

  'sd3-pengukuran': [
    {
      title: 'Tangga Satuan Panjang (km, m, cm), Berat (kg, g) & Waktu',
      content_md: String.raw`Di kelas 3, satuan panjang diperluas sampai **kilometer ($\text{km}$)**, dan satuan waktu diperluas hingga **detik**:

| Besaran | Hubungan Konversi Utama |
| :--- | :--- |
| **Panjang** | $1\text{ km} = 1.000\text{ m} \quad \text{dan} \quad 1\text{ m} = 100\text{ cm}$ |
| **Berat/Massa** | $1\text{ kg} = 1.000\text{ g} \quad \text{dan} \quad 1\text{ kg} = 10\text{ ons}$ |
| **Waktu** | $1\text{ jam} = 60\text{ menit} \quad \text{dan} \quad 1\text{ menit} = 60\text{ detik}$ |

Saat mengukur dengan timbangan jarum, perhatikan garis skala kecil di antara angka kilogram utama.`,
    },
    {
      title: 'Menghitung Durasi & Penjumlahan Waktu Jam–Menit',
      content_md: String.raw`Berbeda dengan bilangan desimal (basis $10$), penjumlahan dan pengurangan waktu menggunakan **basis $60$** ($1\text{ jam} = 60\text{ menit}$).

**Contoh Soal 1:** Rina mulai berlatih piano pukul $14.35$ selama $45\text{ menit}$. Pukul berapa Rina selesai berlatih?
1. Tambahkan menitnya terlebih dahulu: $35 + 45 = 80\text{ menit}$.
2. Karena $80\text{ menit} \ge 60\text{ menit}$, ubah $60\text{ menit}$ menjadi $1\text{ jam}$: $80\text{ menit} = 1\text{ jam } 20\text{ menit}$.
3. Tambahkan $1\text{ jam}$ ke $14$: $14 + 1 = 15$.
4. Jadi Rina selesai pukul **$15.20$**.`,
    },
    {
      title: 'Konversi Jarak Gabungan & Kesalahan Basis Waktu 100',
      content_md: String.raw`Untuk mengonversi ukuran campuran seperti $3\text{ km } 450\text{ m}$ ke meter, ubah bagian yang besar dulu ke satuan kecil lalu jumlahkan.

**Contoh Soal 2:** Jarak rumah ke sekolah adalah $2\text{ km } 350\text{ m}$. Jika Doni sudah berjalan sejauh $850\text{ m}$, berapa meter lagi sisa perjalanan Doni?
1. Ubah total jarak ke meter: $2\text{ km } 350\text{ m} = 2.000 + 350 = 2.350\text{ m}$.
2. Kurangkan jarak yang sudah ditempuh: $2.350 - 850 = \mathbf{1.500\text{ m}}$.

> **Kesalahan yang Sering Terjadi:** Menjumlahkan jam secara langsung seperti bilangan biasa, misalnya $14.35 + 0.45 = 14.80$ (salah karena menit tidak boleh melewati $59$). Setiap kelipatan $60\text{ menit}$ wajib diubah menjadi $1\text{ jam}$.

**Rangkuman Inti:**
- Pada waktu, $1\text{ jam} = 60\text{ menit}$ (bukan $100$ menit).
- $1\text{ km} = 1.000\text{ m}$ dan $1\text{ kg} = 1.000\text{ g}$.`,
    },
  ],

  'sd3-geometri': [
    {
      title: 'Jenis Sudut (Siku-Siku, Lancip, Tumpul) & Hubungan Garis',
      content_md: String.raw`**Sudut** terbentuk dari dua sinar garis yang bertemu di satu titik pangkal. Berdasarkan besar bukaannya dibandingkan sudut pojok buku (siku-siku):
1. **Sudut Siku-Siku:** Sudut yang tegak lurus persis seperti pojok kertas, besarnya tepat **$90^\circ$**.
2. **Sudut Lancip:** Sudut yang lebih sempit/kecil daripada sudut siku-siku ($< 90^\circ$).
3. **Sudut Tumpul:** Sudut yang lebih lebar/terbuka daripada sudut siku-siku ($> 90^\circ$ dan $< 180^\circ$).

Dua garis disebut **sejajar** jika tidak akan pernah berpotongan meski diperpanjang, sedangkan dua garis yang bertemu membentuk sudut $90^\circ$ disebut **tegak lurus**.`,
    },
    {
      title: 'Sifat Lengkap Bangun Datar (Segitiga & Segiempat)',
      content_md: String.raw`Bangun datar dapat dikelompokkan berdasarkan panjang sisi dan besar sudutnya:

| Bangun Datar | Ciri Panjang Sisi | Ciri Sudut | Simetri Lipat |
| :--- | :--- | :--- | :---: |
| **Persegi** | Keempat sisinya sama panjang | Keempat sudutnya siku-siku ($90^\circ$) | $4$ |
| **Persegi Panjang** | Dua pasang sisi berhadapan sama panjang | Keempat sudutnya siku-siku ($90^\circ$) | $2$ |
| **Segitiga Sama Sisi** | Ketiga sisinya sama panjang | Ketiga sudutnya lancip sama besar ($60^\circ$) | $3$ |
| **Segitiga Siku-Siku** | Dapat sama kaki atau sembarang | Mempunyai tepat satu sudut siku-siku ($90^\circ$) | $0$ atau $1$ |`,
    },
    {
      title: 'Simetri Lipat & Kesalahan Umum Mengenali Bangun Datar',
      content_md: String.raw`**Simetri lipat** adalah banyaknya cara melipat suatu bangun datar sehingga kedua bagiannya saling menutupi dengan tepat (garis lipatannya disebut **sumbu simetri**).

**Contoh Soal 2:** Sebuah belah ketupat diputar $45^\circ$ sehingga tampak menyerupai layang-layang miring, dengan keempat sisi sama panjang $8\text{ cm}$ dan dua sudut lancip + dua sudut tumpul. Mengapa bangun tersebut **bukan** persegi?
1. Persegi memang memiliki $4$ sisi sama panjang, tetapi **syarat wajibnya keempat sudut harus siku-siku ($90^\circ$)**.
2. Karena bangun ini memiliki sudut lancip dan tumpul, maka ia disebut **belah ketupat**, bukan persegi.

> **Kesalahan yang Sering Terjadi:** Mengira persegi panjang memiliki $4$ simetri lipat termasuk lipatan diagonalnya. Cobalah melipat kertas persegi panjang sepanjang diagonalnya — kedua ujung tidak akan bertemu tepat! Persegi panjang hanya punya **$2$ simetri lipat**.

**Rangkuman Inti:**
- Sudut siku-siku ($90^\circ$) adalah patokan untuk membedakan sudut lancip ($<90^\circ$) dan tumpul ($>90^\circ$).
- Persegi memiliki $4$ sisi sama panjang DAN $4$ sudut siku-siku.`,
    },
  ],

  'sd3-luas-dan-keliling': [
    {
      title: 'Perbedaan Konsep Keliling dan Luas Bangun Datar',
      content_md: String.raw`Meskipun sama-sama mengukur bangun datar, **keliling** dan **luas** mempunyai arti yang sangat berbeda:

- **Keliling ($K$):** Panjang seluruh garis tepi yang mengelilingi bangun datar (bayangkan berjalan mengelilingi pagar taman). Satuan keliling adalah satuan panjang biasa ($\text{cm}, \text{m}$).
- **Luas ($L$):** Banyaknya persegi satuan yang menutupi seluruh permukaan bagian dalam bangun datar (bayangkan memasang ubin di lantai). Satuan luas menggunakan pangkat dua ($\text{cm}^2, \text{m}^2$, atau petak satuan).`,
    },
    {
      title: 'Rumus Keliling & Luas Persegi serta Persegi Panjang',
      content_md: String.raw`Dari penjumlahan sisi tepi dan hitungan petak baris $\times$ kolom, diperoleh rumus baku:

| Bangun Datar | Rumus Keliling ($K$) | Rumus Luas ($L$) |
| :--- | :--- | :--- |
| **Persegi** (sisi $= s$) | $K = 4 \times s$ | $L = s \times s$ |
| **Persegi Panjang** (panjang $= p$, lebar $= l$) | $K = 2 \times (p + l)$ | $L = p \times l$ |

**Contoh Soal 1:** Sebuah kartu ucapan berbentuk persegi panjang memiliki panjang $15\text{ cm}$ dan lebar $9\text{ cm}$. Hitunglah keliling dan luasnya!
1. Keliling: $K = 2 \times (15 + 9) = 2 \times 24 = \mathbf{48\text{ cm}}$.
2. Luas: $L = 15 \times 9 = \mathbf{135\text{ cm}^2}$.`,
    },
    {
      title: 'Mencari Sisi Jika Keliling Diketahui & Kesalahan Umum',
      content_md: String.raw`Jika yang diketahui adalah keliling persegi, panjang sisinya dapat dicari balik dengan membagi $4$: $s = K \div 4$. Jika yang diketahui keliling persegi panjang dan panjangnya, bagi keliling dengan $2$ lebih dulu ($p + l = K \div 2$).

**Contoh Soal 2:** Keliling sebuah taman persegi adalah $36\text{ m}$. Berapakah luas taman tersebut?
1. Cari sisi persegi: $s = 36 \div 4 = 9\text{ m}$.
2. Hitung luas: $L = 9 \times 9 = \mathbf{81\text{ m}^2}$.

> **Kesalahan yang Sering Terjadi:** Tertukar rumus keliling dan luas — misalnya menghitung keliling persegi panjang hanya $p + l$ tanpa dikali $2$, atau menulis satuan luas sebagai $\text{cm}$ biasa tanpa tanda kuadrat ($\text{cm}^2$).

**Rangkuman Inti:**
- **Keliling** = jumlah seluruh sisi luar; **Luas** = isi permukaan ($\text{petak}/\text{cm}^2$).
- Sisi persegi dari keliling: $s = K \div 4$.`,
    },
  ],

  'sd3-data-dan-diagram': [
    {
      title: 'Mengumpulkan Data dengan Turus (Tally) & Membaca Tabel',
      content_md: String.raw`Data adalah kumpulan catatan atau fakta hasil pengamatan maupun survei (misalnya hobi teman sekelas atau jumlah buku yang dibaca).
Agar mudah mencatat data satu per satu tanpa salah hitung, kita menggunakan **turus** (garis lurus berkelompok $5$: $4$ garis tegak + $1$ garis miring menyilang sebagai ikatan kelima).

Setelah turus dihitung, hasilnya diringkas dalam **tabel frekuensi** berisi kolom jenis kategori dan kolom banyaknya data (**frekuensi**).`,
    },
    {
      title: 'Membaca Piktogram (Diagram Gambar) & Diagram Batang',
      content_md: String.raw`Data pada tabel dapat digambarkan secara visual agar langsung terlihat perbandingannya:
1. **Piktogram (Diagram Gambar):** Menggunakan simbol gambar (misalnya gambar bintang atau apel). **Wajib perhatikan legenda/keterangan** di bagian bawah, karena $1$ gambar bisa mewakili $2, 5,$ atau $10$ benda!
2. **Diagram Batang:** Menggunakan batang tegak atau mendatar yang tingginya sejajar dengan angka jumlah pada sumbu skala.

**Contoh Soal 1:** Pada piktogram hasil panen jeruk, $1$ gambar jeruk mewakili **$5\text{ kg}$**. Jika bulan Januari tergambar $4$ buah jeruk dan Februari tergambar $6$ buah jeruk, berapa $\text{kg}$ total panen kedua bulan tersebut?
1. Januari: $4 \times 5\text{ kg} = 20\text{ kg}$.
2. Februari: $6 \times 5\text{ kg} = 30\text{ kg}$.
3. Total: $20 + 30 = \mathbf{50\text{ kg}}$.`,
    },
    {
      title: 'Menafsirkan Selisih, Data Terbanyak & Kesalahan Skala',
      content_md: String.raw`Pada diagram batang maupun piktogram, pertanyaan umum yang sering diujikan adalah menentukan nilai **terbanyak (modus)**, **paling sedikit**, **jumlah keseluruhan**, dan **selisih** dua kategori.

**Contoh Soal 2:** Diagram batang menunjukkan nilai siswa: nilai $70$ ada $6$ anak, nilai $80$ ada $11$ anak, nilai $90$ ada $8$ anak, dan nilai $100$ ada $5$ anak. Berapa banyak siswa yang mendapat nilai lebih dari $70$?
1. Nilai lebih dari $70$ artinya nilai $80$, $90$, dan $100$ (nilai $70$ tidak ikut).
2. Jumlahkan frekuensinya: $11 + 8 + 5 = \mathbf{24\text{ siswa}}$.

> **Kesalahan yang Sering Terjadi:** Membaca piktogram dengan langsung menghitung jumlah gambarnya ($4$ gambar $= 4$) tanpa mengalikan dengan nilai skala per gambar yang tertera pada keterangan.

**Rangkuman Inti:**
- Selalu cek keterangan nilai $1$ gambar pada piktogram dan jarak angka pada sumbu diagram batang.
- Kata **"lebih dari $X$"** tidak mengikutsertakan nilai $X$ itu sendiri.`,
    },
  ],
};

module.exports = { SD_K1_K3_CONCEPTS };
