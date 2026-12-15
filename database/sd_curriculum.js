/**
 * Kurikulum SD (Kelas 1 - 6): 60 Topik Resmi Lengkap + 694 Materi (634 Konsep & 60 Trik Bersyarat)
 * serta Generator 6.000 Varian Soal (1.000 varian unik per kelas 1-6).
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

function formatMixed(num, den) {
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (d === 1) return `${n}`;
  if (Math.abs(n) > d) {
    const sign = n < 0 ? '-' : '';
    const absN = Math.abs(n);
    return `${sign}${Math.floor(absN / d)} ${absN % d}/${d}`;
  }
  return `${n}/${d}`;
}

function formatRp(amount) {
  return 'Rp' + Number(amount).toLocaleString('id-ID').replace(/,/g, '.');
}

function toRoman(num) {
  const map = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let n = num;
  let out = '';
  for (const [val, sym] of map) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}

function buildOptions(correct, candidates, rng) {
  const set = new Set([String(correct)]);
  for (const c of candidates) {
    const s = String(c);
    if (s && s !== 'NaN' && !set.has(s)) {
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
      set.add(`${correct} (${bump})`);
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

// ============================================================================
// 60 EXACT SD TOPICS (IDs 1..60)
// ============================================================================

const RAW_SD_TOPICS = [
  // Kelas 1 (3 topik: ID 1..3)
  {
    grade: 1,
    slug: 'sd1-bilangan-sampai-20',
    title: 'Bilangan sampai 20',
    description: 'Mengenal bilangan cacah 1–20, membandingkan banyak benda, serta penjumlahan dan pengurangan dengan pasangan 10.',
    curricula: [3, 4, 2],
    concept: String.raw`Bilangan $1$ sampai $20$ tersusun dari satuan ($1\text{–}9$) dan belasan ($10 + \text{satuan}$).

**Pasangan Sepuluh (Number Bonds):**
$$1+9 = 2+8 = 3+7 = 4+6 = 5+5 = 10$$
Gunakan garis bilangan: melangkah ke kanan untuk menambah ($+$) dan ke kiri untuk mengurang ($-$).`,
    trick: String.raw`**Trik Making 10:** Pecah angka kedua untuk menggenapkan angka pertama menjadi $10$ terlebih dahulu.

**Contoh:** $8 + 7 = (8 + 2) + 5 = 10 + 5 = 15$.`,
    condition: String.raw`Optimal untuk penjumlahan dua angka satuan yang hasilnya lebih dari $10$ (seperti $7+5$, $8+6$, $9+4$).`,
    kind: 'k1_bil20',
  },
  {
    grade: 1,
    slug: 'sd1-pengukuran',
    title: 'Pengukuran',
    description: 'Membandingkan panjang, berat, waktu (jam tepat dan setengah jam), serta satuan tak baku dan baku awal.',
    curricula: [3, 2, 4],
    concept: String.raw`Pengukuran di kelas 1 membandingkan **lebih panjang/pendek**, **lebih berat/ringan**, serta membaca jam analog:
- Jarum pendek menunjukkan **jam**, jarum panjang di angka $12$ berarti tepat pukul tersebut ($07.00$).
- $1\text{ minggu} = 7\text{ hari}$, $1\text{ hari} = 24\text{ jam}$.`,
    trick: String.raw`**Trik Jam & Panjang:**
- Jarum panjang di **$12$** $\rightarrow$ menit **$.00$**; di **$6$** $\rightarrow$ menit **$.30$**.
- Untuk membandingkan panjang dengan jengkal/kubus satuan, hitung langsung selisih banyaknya satuan.`,
    condition: String.raw`Pastikan kedua benda diukur menggunakan **satuan yang sama** (misal sama-sama cm atau sama-sama klip kertas) sebelum membandingkan.`,
    kind: 'k1_pengukuran',
  },
  {
    grade: 1,
    slug: 'sd1-bilangan-sampai-120',
    title: 'Bilangan sampai 120',
    description: 'Membaca, menulis, mengurutkan bilangan hingga 120 serta memahami nilai tempat ratusan, puluhan, dan satuan.',
    curricula: [3, 4, 5],
    concept: String.raw`Setiap bilangan 2 dan 3 angka hingga $120$ memiliki nilai tempat:
- $84 = 8\text{ puluhan} + 4\text{ satuan} = 80 + 4$
- $115 = 1\text{ ratusan} + 1\text{ puluhan} + 5\text{ satuan} = 100 + 10 + 5$.`,
    trick: String.raw`**Trik Loncat 10:** Menambah $10$ cukup menaikkan digit **puluhan** sebesar $1$ tanpa mengubah satuannya!
**Contoh:** $47 + 10 = 57$, dan $97 + 10 = 107$.`,
    condition: String.raw`Berlaku untuk penambahan atau pengurangan tepat kelipatan $10$ ($+10, +20, -10$).`,
    kind: 'k1_bil120',
  },

  // Kelas 2 (8 topik: ID 4..11)
  {
    grade: 2,
    slug: 'sd2-bilangan-sampai-100',
    title: 'Bilangan sampai 100',
    description: 'Nilai tempat puluhan dan satuan hingga 100, membilang loncat, serta penjumlahan dan pengurangan cepat 2 digit.',
    curricula: [3, 4, 2],
    concept: String.raw`Untuk membandingkan bilangan sampai $100$, periksa digit **puluhan** terlebih dahulu. Jika puluhannya sama, baru bandingkan digit **satuan**.`,
    trick: String.raw`**Trik Menggenapkan Puluhan:** Untuk $a - 19$ atau $a - 29$, kurangi $20$ atau $30$ lalu tambah $1$!
**Contoh:** $64 - 19 = 64 - 20 + 1 = 45$.`,
    condition: String.raw`Sangat cepat bila pengurang berakhiran angka $8$ atau $9$ (kurangi puluhan terdekat lalu kembalikan selisihnya $2$ atau $1$).`,
    kind: 'k2_bil100',
  },
  {
    grade: 2,
    slug: 'sd2-bilangan-sampai-1000',
    title: 'Bilangan sampai 1000',
    description: 'Mengenal ratusan, puluhan, dan satuan hingga 1000 serta penjumlahan/pengurangan bilangan tiga angka.',
    curricula: [3, 4, 5],
    concept: String.raw`Bilangan tiga angka terdiri atas **ratusan**, **puluhan**, dan **satuan**:
$$462 = 400 + 60 + 2$$
Saat menjumlah atau mengurang bersusun, selalu mulai dari kolom satuan $\rightarrow$ puluhan $\rightarrow$ ratusan.`,
    trick: String.raw`**Trik Tambah Kiri-ke-Kanan:** Untuk penjumlahan tanpa menyimpan, jumlahkan ratusan + ratusan, puluhan + puluhan, satuan + satuan!
**Contoh:** $340 + 250 = 500 + 90 = 590$.`,
    condition: String.raw`Jika jumlah satuan atau puluhan mencapai $\ge 10$, jangan lupa tambahkan $1$ ke nilai tempat di sebelah kirinya.`,
    kind: 'k2_bil1000',
  },
  {
    grade: 2,
    slug: 'sd2-pengukuran',
    title: 'Pengukuran',
    description: 'Konversi satuan panjang (m dan cm), massa (kg dan g), serta menghitung lama waktu kegiatan dalam jam dan menit.',
    curricula: [3, 2, 4],
    concept: String.raw`Tangga konversi dasar kelas 2:
- $1\text{ m} = 100\text{ cm}$
- $1\text{ kg} = 1.000\text{ g}$
- $1\text{ jam} = 60\text{ menit}$`,
    trick: String.raw`**Trik Nol Konversi:**
- $\text{m} \rightarrow \text{cm}$: langsung tambah **$00$** di belakang ($3\text{ m} = 300\text{ cm}$).
- $\text{kg} \rightarrow \text{g}$: langsung tambah **$000$** ($2\text{ kg} = 2.000\text{ g}$).`,
    condition: String.raw`Penambahan dua/tiga nol hanya berlaku untuk bilangan bulat. Jika desimal (misal $1{,}5\text{ m}$), geser koma ke kanan $2$ langkah ($150\text{ cm}$).`,
    kind: 'k2_pengukuran',
  },
  {
    grade: 2,
    slug: 'sd2-perkalian-dan-pembagian',
    title: 'Perkalian dan pembagian',
    description: 'Konsep perkalian sebagai penjumlahan berulang dan pembagian sebagai pengurangan berulang atau bagi rata.',
    curricula: [3, 4, 1],
    concept: String.raw`Perkalian $a \times b$ berarti menjumlahkan $b$ sebanyak $a$ kali, sedangkan pembagian $c \div a$ membagi $c$ menjadi $a$ kelompok sama banyak.`,
    trick: String.raw`**Trik Jari Kali 9:** Untuk $9 \times n$ ($n \le 10$), digit puluhan adalah $n - 1$ dan digit satuan adalah $9 - \text{puluhan}$!
**Contoh:** $9 \times 7 \rightarrow$ puluhan $6$, satuan $9 - 6 = 3 \Rightarrow 63$.`,
    condition: String.raw`Trik puluhan $(n-1)$ dan jumlah digit $= 9$ berlaku tepat untuk perkalian $9 \times n$ dengan $1 \le n \le 10$.`,
    kind: 'k2_kalibagi',
  },
  {
    grade: 2,
    slug: 'sd2-operasi-hitung-campuran',
    title: 'Operasi hitung campuran',
    description: 'Menyelesaikan operasi gabungan tambah, kurang, dan kali sederhana serta soal cerita dua langkah.',
    curricula: [3, 2, 1],
    concept: String.raw`Pada operasi hitung campuran kelas 2:
1. Kerjakan **tanda kurung** atau **perkalian ($\times$) / pembagian ($\div$)** lebih dahulu.
2. Setelah itu kerjakan penjumlahan ($+$) dan pengurangan ($-$) dari **kiri ke kanan**.`,
    trick: String.raw`**Trik KaBaTaKu:** Ingat urutan **Ka**li **Ba**gi selalu lebih kuat daripada **Ta**mbah **Ku**rang — tandai bagian $\times$ atau $\div$ dengan kurung bantu sebelum menghitung.`,
    condition: String.raw`Jika di dalam soal terdapat tanda kurung $( \dots )$, kerjakan isi kurung terlebih dahulu meskipun isinya $+$ atau $-$.`,
    kind: 'k2_campuran',
  },
  {
    grade: 2,
    slug: 'sd2-uang',
    title: 'Uang',
    description: 'Mengenal nilai mata uang Rupiah, kesetaraan pecahan uang, menghitung total belanja, dan uang kembalian.',
    curricula: [3, 2, 4],
    concept: String.raw`Nilai uang dihitung dari besarnya nominal (Rp1.000, Rp2.000, Rp5.000, Rp10.000, Rp20.000, Rp50.000, Rp100.000).
$$\text{Kembalian} = \text{Uang Dibayar} - \text{Total Harga}$$`,
    trick: String.raw`**Trik Hitung Kembalian (Count Up):** Daripada meminjam ratusan nol saat mengurangi $50.000 - 37.500$, hitung naik ke atas:
$37.500 \xrightarrow{+500} 38.000 \xrightarrow{+2.000} 40.000 \xrightarrow{+10.000} 50.000 \Rightarrow \text{Rp}12.500$.`,
    condition: String.raw`Pastikan uang yang dibayarkan lebih besar atau sama dengan total harga belanja.`,
    kind: 'k2_uang',
  },
  {
    grade: 2,
    slug: 'sd2-pecahan',
    title: 'Pecahan',
    description: 'Mengenal pecahan sederhana setengah (1/2), sepertiga (1/3), dan seperempat (1/4) dari benda utuh atau kumpulan benda.',
    curricula: [3, 4, 5],
    concept: String.raw`Pecahan $\frac{1}{n}$ berarti $1$ benda utuh dibagi menjadi $n$ bagian **sama besar**.
- $\frac{1}{2}$ (setengah): dibagi $2$ sama besar.
- $\frac{1}{3}$ (sepertiga): dibagi $3$ sama besar.
- $\frac{1}{4}$ (seperempat): dibagi $4$ sama besar.`,
    trick: String.raw`**Trik Bagian Kumpulan:** Untuk mencari $\frac{1}{n}$ dari sekumpulan benda sebanyak $M$, langsung bagi $M \div n$!
**Contoh:** $\frac{1}{4}$ dari $20$ apel $= 20 \div 4 = 5$ apel.`,
    condition: String.raw`Berlaku untuk pecahan satuan ($\frac{1}{n}$) di mana setiap bagian harus berukuran atau berjumlah **sama rata**.`,
    kind: 'k2_pecahan',
  },
  {
    grade: 2,
    slug: 'sd2-geometri',
    title: 'Geometri',
    description: 'Mengenal ruas garis, sisi, sudut, titik sudut bangun datar (segitiga, segiempat, lingkaran) serta ciri bangun ruang sederhana.',
    curricula: [3, 2, 5],
    concept: String.raw`Setiap bangun datar memiliki unsur:
- **Sisi:** ruas garis pembatas bangun.
- **Titik sudut:** pertemuan dua sisi.
Segitiga punya $3$ sisi dan $3$ titik sudut; persegi & persegi panjang punya $4$ sisi dan $4$ sudut siku-siku.`,
    trick: String.raw`**Trik Hitung Sisi Poligon:** Nama bangun selalu menunjukkan jumlah sisi & titik sudutnya!
- **Segi-3** ($3$ sisi, $3$ sudut)
- **Segi-4** ($4$ sisi, $4$ sudut)
- **Segi-5** ($5$ sisi, $5$ sudut)
- **Kubus/Balok** ($6$ sisi, $12$ rusuk, $8$ titik sudut).`,
    condition: String.raw`Ingat bahwa **lingkaran** hanya memiliki $1$ sisi lengkung dan **$0$ titik sudut**.`,
    kind: 'k2_geometri',
  },

  // Kelas 3 (9 topik: ID 12..20)
  {
    grade: 3,
    slug: 'sd3-bilangan-sampai-ratusan',
    title: 'Bilangan sampai ratusan',
    description: 'Membaca, membandingkan, serta penjumlahan dan pengurangan bilangan ratusan dengan teknik menyimpan dan meminjam.',
    curricula: [3, 2, 1],
    concept: String.raw`Bilangan ratusan bernilai antara $100$ hingga $999$. Penjumlahan dan pengurangan dilakukan berurutan dari satuan, puluhan, ke ratusan.`,
    trick: String.raw`**Trik Tambah-Kurang Kompensasi:** Untuk menjumlahkan bilangan dekat ratusan seperti $245 + 198$, tambah $200$ dulu lalu kurangi $2$:
$$245 + 200 - 2 = 443$$`,
    condition: String.raw`Paling efektif saat salah satu bilangan berjarak $1\text{–}5$ dari kelipatan $100$.`,
    kind: 'k3_ratusan',
  },
  {
    grade: 3,
    slug: 'sd3-sifat-sifat-operasi-hitung',
    title: 'Sifat-sifat operasi hitung',
    description: 'Memahami dan menggunakan sifat komutatif (pertukaran), asosiatif (pengelompokan), dan distributif (penyebaran).',
    curricula: [3, 1, 2],
    concept: String.raw`Tiga sifat utama operasi hitung:
1. **Komutatif (Pertukaran):** $a + b = b + a$ dan $a \times b = b \times a$.
2. **Asosiatif (Pengelompokan):** $(a + b) + c = a + (b + c)$ dan $(a \times b) \times c = a \times (b \times c)$.
3. **Distributif (Penyebaran):** $a \times (b + c) = (a \times b) + (a \times c)$.`,
    trick: String.raw`**Trik Distributif Terbalik:** Jika melihat bentuk $(a \times b) + (a \times c)$, keluarkan angka kembarnya $a$!
**Contoh:** $(7 \times 36) + (7 \times 64) = 7 \times (36 + 64) = 7 \times 100 = 700$.`,
    condition: String.raw`Sifat komutatif dan asosiatif **TIDAK berlaku** untuk operasi pengurangan ($-$) dan pembagian ($\div$).`,
    kind: 'k3_sifat',
  },
  {
    grade: 3,
    slug: 'sd3-bilangan-lebih-dari-ratusan',
    title: 'Bilangan lebih dari ratusan',
    description: 'Mengenal bilangan ribuan hingga puluhan ribu, nilai tempat ribuan, dan operasi penjumlahan-pengurangan ribuan.',
    curricula: [3, 2, 4],
    concept: String.raw`Bilangan $4$ digit memperkenalkan nilai tempat **ribuan**:
$$4.528 = 4\text{ ribuan} + 5\text{ ratusan} + 2\text{ puluhan} + 8\text{ satuan}$$`,
    trick: String.raw`**Trik Selisih Ribuan Tanpa Pinjam Berantai:** Untuk menghitung $4.000 - 1.375$, kurangi masing-masing $1$ menjadi $3.999 - 1.374$ agar tidak perlu meminjam dari nol!
$$3.999 - 1.374 = 2.625$$`,
    condition: String.raw`Trik kurangi $1$ di kedua bilangan berlaku untuk **pengurangan apa saja** ($a - b = (a-1) - (b-1)$) dan paling ampuh saat angka pengurang banyak memiliki angka $0$.`,
    kind: 'k3_ribuan',
  },
  {
    grade: 3,
    slug: 'sd3-perkalian-dan-pembagian-beberapa-digit',
    title: 'Perkalian dan pembagian beberapa digit',
    description: 'Perkalian bilangan 2–3 digit, pembagian bersusun (porogapit), serta pembagian bersisa.',
    curricula: [3, 4, 1],
    concept: String.raw`Perkalian multi-digit memecah bilangan sesuai nilai tempat, sedangkan pembagian $A \div B = Q$ sisa $R$ memenuhi $A = B \times Q + R$ dengan $0 \le R < B$.`,
    trick: String.raw`**Trik Kali 5 & Kali 11:**
- $N \times 5 = (N \div 2) \times 10$.
- $\overline{ab} \times 11 = a\;(a+b)\;b$ (jika $a+b \ge 10$, tambahkan $1$ ke $a$).`,
    condition: String.raw`Untuk pembagian bersisa, pastikan sisa $R$ selalu lebih kecil daripada pembaginya $B$.`,
    kind: 'k3_kalibagi_multi',
  },
  {
    grade: 3,
    slug: 'sd3-pecahan',
    title: 'Pecahan',
    description: 'Membandingkan dua pecahan, pecahan senilai sederhana, serta penjumlahan dan pengurangan pecahan berpenyebut sama.',
    curricula: [3, 4, 5],
    concept: String.raw`Jika penyebutnya **sudah sama**, langsung jumlahkan atau kurangkan pembilangnya saja:
$$\frac{a}{c} \pm \frac{b}{c} = \frac{a \pm b}{c}$$
Untuk membandingkan $\frac{a}{b}$ dan $\frac{c}{d}$, bandingkan hasil kali silang $a \times d$ dengan $b \times c$.`,
    trick: String.raw`**Trik Kali Silang Banding:** Untuk membandingkan $\frac{3}{5}$ vs $\frac{4}{7}$, kalikan silang naik: kiri $3 \times 7 = 21$, kanan $4 \times 5 = 20$. Karena $21 > 20$, maka $\frac{3}{5} > \frac{4}{7}$.`,
    condition: String.raw`Selalu kalikan silang **dari penyebut bawah ke pembilang atas** (jangan terbalik!) dan pastikan kedua penyebut bernilai positif.`,
    kind: 'k3_pecahan',
  },
  {
    grade: 3,
    slug: 'sd3-pengukuran',
    title: 'Pengukuran',
    description: 'Konversi panjang (km, m, cm), berat (kg, ons/hg, gram), dan operasi waktu (jam dan menit).',
    curricula: [3, 2, 1],
    concept: String.raw`Hubungan satuan baku kelas 3:
- $1\text{ km} = 1.000\text{ m}$, $1\text{ m} = 100\text{ cm}$
- $1\text{ kg} = 10\text{ ons (hg)} = 1.000\text{ gram}$
- $1\text{ jam} = 60\text{ menit}$, $1\text{ menit} = 60\text{ detik}$.`,
    trick: String.raw`**Trik Menit ke Jam:** Setiap $60$ menit bernilai $1$ jam. Untuk $150$ menit, pecah menjadi $120 + 30 = 2\text{ jam } 30\text{ menit}$.`,
    condition: String.raw`Saat menjumlahkan waktu, jika bagian menit mencapai $60$ atau lebih, kurangi $60$ dan tambahkan $1$ ke kolom jam.`,
    kind: 'k3_pengukuran',
  },
  {
    grade: 3,
    slug: 'sd3-geometri',
    title: 'Geometri',
    description: 'Mengenal jenis sudut (siku-siku, lancip, tumpul), simetri lipat, dan sifat-sifat bangun datar.',
    curricula: [3, 5, 2],
    concept: String.raw`Jenis-jenis sudut berdasarkan besarnya:
- **Sudut siku-siku:** tepat $90^\circ$ (seperti pojok buku).
- **Sudut lancip:** kurang dari $90^\circ$ ($0^\circ < \theta < 90^\circ$).
- **Sudut tumpul:** antara $90^\circ$ dan $180^\circ$.`,
    trick: String.raw`**Trik Pojok Kertas & Simetri:**
- Bandingkan dengan pojok siku-siku kertas: lebih sempit $=$ **lancip**, lebih lebar $=$ **tumpul**.
- Persegi punya $4$ simetri lipat; persegi panjang punya $2$ simetri lipat.`,
    condition: String.raw`Jajar genjang umum **tidak memiliki** simetri lipat ($0$), meskipun memiliki $2$ simetri putar!`,
    kind: 'k3_geometri',
  },
  {
    grade: 3,
    slug: 'sd3-luas-dan-keliling',
    title: 'Luas dan keliling',
    description: 'Menghitung keliling dan luas persegi serta persegi panjang menggunakan petak satuan maupun rumus baku.',
    curricula: [3, 4, 5],
    concept: String.raw`- **Persegi** sisi $s$: $K = 4 \times s$ dan $L = s \times s$.
- **Persegi panjang** panjang $p$, lebar $l$: $K = 2(p + l)$ dan $L = p \times l$.`,
    trick: String.raw`**Trik Mencari Sisi dari Keliling:**
- Persegi: $s = K \div 4$.
- Persegi panjang: setengah keliling adalah $p + l = K \div 2$, lalu kurangkan sisi yang diketahui.`,
    condition: String.raw`Pastikan satuan panjang dan lebar sudah sama (misal sama-sama cm) sebelum dikalikan.`,
    kind: 'k3_luaskeliling',
  },
  {
    grade: 3,
    slug: 'sd3-data-dan-diagram',
    title: 'Data dan diagram',
    description: 'Membaca, menafsirkan, dan membandingkan data pada tabel, piktogram (diagram gambar), dan diagram batang.',
    curricula: [3, 5, 4],
    concept: String.raw`Diagram memudahkan membaca data:
- **Piktogram:** setiap $1$ gambar mewakili sejumlah data tertentu (skala).
- **Diagram batang:** tinggi atau panjang batang menunjukkan frekuensi masing-masing kategori.`,
    trick: String.raw`**Trik Piktogram:** Selalu periksa keterangan **1 gambar = berapa orang/buah** di bagian bawah diagram terlebih dahulu, baru kalikan jumlah gambar dengan skala tersebut!`,
    condition: String.raw`Perhatikan bila ada gambar **setengah** pada piktogram — nilainya adalah $\frac{1}{2} \times \text{skala}$.`,
    kind: 'k3_data',
  },

  // Kelas 4 (14 topik: ID 21..34)
  {
    grade: 4,
    slug: 'sd4-perkalian-dan-pembagian-multidigit',
    title: 'Perkalian dan pembagian multidigit',
    description: 'Perkalian 2×2 digit, 3×2 digit, serta pembagian porogapit dengan pembagi 1–2 digit.',
    curricula: [3, 4, 5],
    concept: String.raw`Perkalian dua bilangan dua angka $\overline{ab} \times \overline{cd}$ dapat dihitung secara bersusun atau dengan metode kotak (Area Model) sesuai nilai tempat puluhan dan satuan.`,
    trick: String.raw`**Trik Gandakan–Bagi Dua:** Untuk perkalian genap $\times$ kelipatan $5$, bagi dua satu angka dan kalikan dua angka lainnya!
**Contoh:** $35 \times 18 = 70 \times 9 = 630$.`,
    condition: String.raw`Berlaku untuk perkalian apa saja, paling efektif ketika salah satu faktor berakhir $5$ dan faktor lainnya bilangan genap.`,
    kind: 'k4_multidigit',
  },
  {
    grade: 4,
    slug: 'sd4-kelipatan-dan-faktor',
    title: 'Kelipatan dan faktor',
    description: 'Menentukan faktor prima, FPB, dan KPK dua bilangan beserta penerapannya dalam soal cerita.',
    curricula: [3, 2, 4],
    concept: String.raw`- **FPB:** bilangan terbesar yang membagi habis kedua bilangan.
- **KPK:** kelipatan persekutuan terkecil yang habis dibagi kedua bilangan.
Hubungan dasar: $\text{FPB}(a,b) \times \text{KPK}(a,b) = a \times b$.`,
    trick: String.raw`**Trik Sengkedan & Selisih:**
- Jika selisih $b - a$ membagi habis keduanya, langsung itulah **FPB**-nya!
- Lalu $\text{KPK} = \frac{a}{\text{FPB}} \times b$.`,
    condition: String.raw`Rumus $\text{FPB} \times \text{KPK} = a \times b$ hanya berlaku untuk **2 bilangan**, tidak langsung untuk 3 bilangan.`,
    kind: 'k4_fpbkpk',
  },
  {
    grade: 4,
    slug: 'sd4-pecahan',
    title: 'Pecahan',
    description: 'Pecahan senilai, menyederhanakan pecahan, pecahan campuran, dan membandingkan berbagai pecahan.',
    curricula: [3, 4, 5],
    concept: String.raw`Pecahan senilai diperoleh dengan mengali atau membagi pembilang dan penyebut dengan bilangan yang sama ($\neq 0$):
$$\frac{a}{b} = \frac{a \times k}{b \times k} = \frac{a \div k}{b \div k}$$`,
    trick: String.raw`**Trik Campuran $\leftrightarrow$ Biasa:**
- $w\frac{a}{b} = \frac{w \times b + a}{b}$ (Bawah kali depan, tambah atas!).`,
    condition: String.raw`Pecahan disebut paling sederhana apabila FPB pembilang dan penyebutnya sama dengan $1$.`,
    kind: 'k4_pecahan',
  },
  {
    grade: 4,
    slug: 'sd4-desimal',
    title: 'Desimal',
    description: 'Mengenal nilai tempat persepuluhan dan perseratusan, membandingkan, dan operasi dasar bilangan desimal.',
    curricula: [3, 4, 5],
    concept: String.raw`Pada bilangan desimal:
- $1$ angka di belakang koma $=$ **persepuluhan** ($0{,}1 = \frac{1}{10}$).
- $2$ angka di belakang koma $=$ **perseratusan** ($0{,}01 = \frac{1}{100}$).`,
    trick: String.raw`**Trik Sejajarkan Koma:** Saat menambah/mengurang desimal (misal $4{,}5 - 1{,}25$), tambahkan angka nol di ujung kanan ($4{,}50 - 1{,}25$) agar panjang komanya sama!`,
    condition: String.raw`Menambah angka $0$ di ujung kanan setelah koma tidak mengubah nilai bilangan desimal.`,
    kind: 'k4_desimal',
  },
  {
    grade: 4,
    slug: 'sd4-hubungan-pecahan-dan-desimal',
    title: 'Hubungan pecahan dan desimal',
    description: 'Mengubah pecahan biasa menjadi desimal dan sebaliknya dengan penyebut 10, 100, atau pembagian.',
    curricula: [3, 5, 4],
    concept: String.raw`Untuk mengubah pecahan $\frac{a}{b}$ ke desimal, ubah penyebutnya menjadi $10$, $100$, atau $1.000$, lalu geser koma ke kiri sebanyak jumlah nol.`,
    trick: String.raw`**Pasangan Sakti Penyebut Desimal:**
- $2 \leftrightarrow 5$ ($= 10$)
- $4 \leftrightarrow 25$ ($= 100$)
- $8 \leftrightarrow 125$ ($= 1.000$)
**Contoh:** $\frac{3}{25} = \frac{3 \times 4}{25 \times 4} = \frac{12}{100} = 0{,}12$.`,
    condition: String.raw`Jika penyebut mengandung faktor selain $2$ dan $5$ (misal $\frac{1}{3}$ atau $\frac{2}{7}$), gunakan pembagian porogapit bersusun.`,
    kind: 'k4_pec_des',
  },
  {
    grade: 4,
    slug: 'sd4-persentase',
    title: 'Persentase',
    description: 'Mengenal persen (%) sebagai perseratus, mengubah pecahan/desimal ke persen, dan menghitung nilai persen dari suatu jumlah.',
    curricula: [3, 4, 5],
    concept: String.raw`Persen berarti **perseratus** ($p\% = \frac{p}{100}$).
$$\text{Nilai } p\% \text{ dari } N = \frac{p}{100} \times N$$`,
    trick: String.raw`**Trik 10% dan Bolak-Balik Persen:**
- $10\%$ dari angka apa pun cukup hilangkan satu nol (geser koma $1$ ke kiri).
- Sifat ajaib: **$a\%$ dari $b$ $=$ $b\%$ dari $a$**! Misal $16\%$ dari $25 = 25\%$ dari $16 = \frac{1}{4} \times 16 = 4$.`,
    condition: String.raw`Trik tukar $a\%$ dari $b$ sangat berguna bila salah satu angkanya mudah dijadikan pecahan ($25\%, 50\%, 20\%, 10\%$).`,
    kind: 'k4_persen',
  },
  {
    grade: 4,
    slug: 'sd4-bilangan-romawi',
    title: 'Bilangan romawi',
    description: 'Membaca dan menulis lambang bilangan Romawi (I, V, X, L, C, D, M) beserta aturan pengurangan dan pengulangannya.',
    curricula: [1, 2, 3],
    concept: String.raw`Tujuh simbol dasar Romawi:
$I=1,\; V=5,\; X=10,\; L=50,\; C=100,\; D=500,\; M=1000$.
- Jika simbol lebih kecil di **kanan**, nilainya **ditambah** ($VI = 6$).
- Jika simbol lebih kecil di **kiri**, nilainya **dikurang** ($IV = 4$, $IX = 9$, $XL = 40$, $XC = 90$).`,
    trick: String.raw`**Trik Pecah Ribuan-Ratusan-Puluhan-Satuan:** Ubah tiap nilai tempat satu per satu!
**Contoh:** $49 = 40 + 9 \rightarrow XL + IX = XLIX$ (bukan $IL$!).`,
    condition: String.raw`Simbol yang boleh dikurangkan hanya $I$ (dari $V, X$), $X$ (dari $L, C$), dan $C$ (dari $D, M$), serta simbol $V, L, D$ **tidak boleh diulang**.`,
    kind: 'k4_romawi',
  },
  {
    grade: 4,
    slug: 'sd4-pembulatan-dan-penaksiran',
    title: 'Pembulatan dan penaksiran',
    description: 'Membulatkan bilangan ke puluhan, ratusan, atau ribuan terdekat serta menaksir hasil operasi hitung.',
    curricula: [3, 2, 1],
    concept: String.raw`Aturan pembulatan ke nilai tempat terdekat:
- Lihat $1$ digit di sebelah kanannya: jika **$0\text{–}4$** bulatkan **ke bawah**; jika **$5\text{–}9$** bulatkan **ke atas** ($+1$).`,
    trick: String.raw`**Trik Taksiran Terbaik:** Bulatkan setiap bilangan ke nilai tempat terbesar yang diminta **sebelum** dikali atau ditambah agar hitungannya cukup di kepala!`,
    condition: String.raw`Perhatikan jenis taksiran di soal: **taksiran terbaik** (aturan $5$ ke atas), **taksiran atas** (semua naik), atau **taksiran bawah** (semua turun).`,
    kind: 'k4_pembulatan',
  },
  {
    grade: 4,
    slug: 'sd4-segi-banyak-beraturan-dan-sifatnya',
    title: 'Segi banyak beraturan dan sifatnya',
    description: 'Membedakan segi banyak beraturan dan tak beraturan, menghitung keliling, jumlah sisi, serta simetri lipat.',
    curricula: [3, 2, 5],
    concept: String.raw`Segi banyak **beraturan** memiliki **semua sisi sama panjang** dan **semua sudut sama besar** (contoh: segitiga sama sisi, persegi, segilima beraturan, segienam beraturan).`,
    trick: String.raw`**Trik Keliling & Simetri Segi-$n$ Beraturan:**
- Keliling $= n \times s$ (cukup tahu $1$ sisi!).
- Banyak sumbu simetri lipat segi-$n$ beraturan selalu sama dengan **$n$**!`,
    condition: String.raw`Hanya berlaku jika bangunnya benar-benar **beraturan** (sama sisi DAN sama sudut). Belah ketupat sama sisi tetapi sudutnya tidak sama besar, sehingga bukan segi banyak beraturan.`,
    kind: 'k4_segibanyak',
  },
  {
    grade: 4,
    slug: 'sd4-pengukuran',
    title: 'Pengukuran',
    description: 'Konversi tangga satuan panjang (km–mm), berat (ton, kuintal, kg, g), serta pembulatan hasil pengukuran.',
    curricula: [3, 2, 1],
    concept: String.raw`Tangga satuan panjang ($km, hm, dam, m, dm, cm, mm$) turun $1$ tangga $\times 10$, naik $1$ tangga $\div 10$.
Untuk satuan berat besar: $1\text{ ton} = 1.000\text{ kg}$ dan $1\text{ kuintal} = 100\text{ kg}$.`,
    trick: String.raw`**Trik Hitung Langkah Tangga:** Hitung selisih langkah antara dua satuan: jika turun $k$ tangga tambahkan $k$ buah nol (atau geser koma $k$ langkah ke kanan).`,
    condition: String.raw`Untuk satuan persegi ($\text{m}^2, \text{cm}^2$), setiap $1$ tangga bernilai $\times 100$ atau $\div 100$, bukan $10$.`,
    kind: 'k4_pengukuran',
  },
  {
    grade: 4,
    slug: 'sd4-pangkat-dan-akar-pangkat-dua',
    title: 'Pangkat dan akar pangkat dua',
    description: 'Menghitung bilangan kuadrat (pangkat dua) serta menarik akar pangkat dua dari bilangan kuadrat sempurna.',
    curricula: [3, 1, 2],
    concept: String.raw`Kuadrat bilangan $a$ adalah $a^2 = a \times a$. Akar kuadrat $\sqrt{b}$ mencari bilangan positif yang jika dikuadratkan hasilnya $b$.`,
    trick: String.raw`**Trik Kuadrat Akhiran 5 ($\overline{a5}^2$):** Kalikan $a \times (a + 1)$ lalu tempel **$25$** di belakang!
**Contoh:** $35^2 \rightarrow (3 \times 4)\;25 = 1225$.`,
    condition: String.raw`Trik tempel $25$ hanya berlaku untuk bilangan yang digit satuannya tepat **$5$**.`,
    kind: 'k4_kuadrat',
  },
  {
    grade: 4,
    slug: 'sd4-luas-dan-keliling',
    title: 'Luas dan keliling',
    description: 'Menghitung luas dan keliling persegi, persegi panjang, segitiga, serta bangun gabungan sederhana.',
    curricula: [3, 4, 5],
    concept: String.raw`- **Persegi:** $L = s^2$, $K = 4s$.
- **Persegi Panjang:** $L = p \times l$, $K = 2(p + l)$.
- **Segitiga:** $L = \frac{1}{2} \times a \times t$, $K = s_1 + s_2 + s_3$.`,
    trick: String.raw`**Trik Bagi Dua Segitiga:** Pada $L = \frac{1}{2} \times a \times t$, bagi $2$ salah satu angka yang **genap** terlebih dahulu sebelum mengalikan!
**Contoh:** $\frac{1}{2} \times 14 \times 9 = 7 \times 9 = 63$.`,
    condition: String.raw`Tinggi $t$ pada segitiga harus **tegak lurus ($90^\circ$)** terhadap alas $a$, bukan sisi miringnya.`,
    kind: 'k4_luaskeliling',
  },
  {
    grade: 4,
    slug: 'sd4-data-dan-diagram',
    title: 'Data dan diagram',
    description: 'Mengolah data hasil pengukuran menjadi tabel frekuensi dan diagram batang serta menghitung selisih dan total data.',
    curricula: [3, 2, 5],
    concept: String.raw`Tabel frekuensi mengelompokkan setiap kategori beserta banyaknya data. Dari diagram batang dapat dicari nilai tertinggi (modus), nilai terendah, selisih, dan jumlah keseluruhan.`,
    trick: String.raw`**Trik Cek Skala Sumbu Y:** Selalu periksa jarak antar garis mendatar pada diagram batang (misal kelipatan $2$, $5$, atau $10$) sebelum membaca tinggi batang di tengah garis.`,
    condition: String.raw`Jika batang berada tepat di tengah dua label skala, nilainya adalah rata-rata dari kedua garis di atas dan di bawahnya.`,
    kind: 'k4_data',
  },
  {
    grade: 4,
    slug: 'sd4-sudut',
    title: 'Sudut',
    description: 'Mengukur besar sudut dengan busur derajat, sudut pada jarum jam, serta jumlah sudut dalam segitiga dan segiempat.',
    curricula: [3, 5, 4],
    concept: String.raw`- Satu putaran penuh $= 360^\circ$, sudut lurus $= 180^\circ$, sudut siku-siku $= 90^\circ$.
- Jumlah sudut dalam **segitiga** selalu $180^\circ$, dan dalam **segiempat** selalu $360^\circ$.`,
    trick: String.raw`**Trik Sudut Jam Tepat:** Setiap $1$ angka pada jam (dari $12$ ke $1$) bernilai $\frac{360^\circ}{12} = 30^\circ$!
**Contoh:** Pukul $04.00$ membentuk sudut terkecil $4 \times 30^\circ = 120^\circ$.`,
    condition: String.raw`Aturan langsung $\text{jam} \times 30^\circ$ berlaku untuk **jam tepat** (jarum menit menunjuk tepat di angka $12$).`,
    kind: 'k4_sudut',
  },

  // Kelas 5 (13 topik: ID 35..47)
  {
    grade: 5,
    slug: 'sd5-penjumlahan-dan-pengurangan-pecahan',
    title: 'Penjumlahan dan pengurangan pecahan',
    description: 'Menjumlahkan dan mengurangkan pecahan biasa, pecahan campuran, dan soal cerita Bar Modeling.',
    curricula: [3, 4, 1],
    concept: String.raw`Samakan penyebut pecahan dengan KPK terlebih dahulu sebelum menjumlah atau mengurangkan pembilangnya:
$$\frac{a}{b} \pm \frac{c}{d} = \frac{a \cdot \frac{\text{KPK}(b,d)}{b} \pm c \cdot \frac{\text{KPK}(b,d)}{d}}{\text{KPK}(b,d)}$$`,
    trick: String.raw`**Metode Kupu-Kupu:** Untuk 2 pecahan, kalikan silang:
$$\frac{a}{b} \pm \frac{c}{d} = \frac{(a \times d) \pm (b \times c)}{b \times d}$$`,
    condition: String.raw`Optimal untuk penjumlahan/pengurangan **2 pecahan** berpenyebut kecil ($\le 15$). Jika lebih dari 2 pecahan, gunakan KPK.`,
    kind: 'k5_addsub_pec',
  },
  {
    grade: 5,
    slug: 'sd5-perkalian-dan-pembagian-pecahan',
    title: 'Perkalian dan pembagian pecahan',
    description: 'Perkalian dan pembagian pecahan biasa, pecahan campuran, serta soal cerita bagian dari sisa (Bar Model).',
    curricula: [3, 4, 5],
    concept: String.raw`- **Perkalian:** $\frac{a}{b} \times \frac{c}{d} = \frac{a \times c}{b \times d}$.
- **Pembagian:** ubah menjadi perkalian dengan kebalikan pecahan kedua: $\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}$.`,
    trick: String.raw`**Trik Coret Silang & Sisa Berantai:**
- Pada perkalian pecahan, bagi pembilang & penyebut secara menyilang sebelum dikali.
- Soal sisa berantai: $\text{Sisa} = \text{Awal} \times (1 - p_1) \times (1 - p_2)$.`,
    condition: String.raw`Sebelum membagi atau mengali pecahan campuran, **wajib** ubah dahulu ke pecahan biasa ($\frac{p}{q}$).`,
    kind: 'k5_muldiv_pec',
  },
  {
    grade: 5,
    slug: 'sd5-persentase',
    title: 'Persentase',
    description: 'Menghitung persentase kenaikan/penurunan, diskon, bunga sederhana, dan persentase bagian dari total.',
    curricula: [3, 4, 5],
    concept: String.raw`Persentase bagian dari keseluruhan:
$$\%\text{ Bagian} = \frac{\text{Bagian}}{\text{Total}} \times 100\%$$
Setelah diskon $d\%$, harga bayar menjadi $(100\% - d\%) \times \text{Harga Awal}$.`,
    trick: String.raw`**Trik Blok 10% & 5%:** Pecah persentase rumit menjadi kelipatan $10\%$ dan $5\%$ ($10\% \div 2$).
**Contoh:** $15\%$ dari $80.000 = 8.000 + 4.000 = 12.000$.`,
    condition: String.raw`Untuk mencari persentase perubahan, pembaginya selalu **nilai awal** (sebelum naik atau turun), bukan nilai akhir.`,
    kind: 'k5_persen',
  },
  {
    grade: 5,
    slug: 'sd5-penjumlahan-dan-pengurangan-desimal',
    title: 'Penjumlahan dan pengurangan desimal',
    description: 'Menjumlahkan dan mengurangkan bilangan desimal hingga tiga tempat desimal secara akurat.',
    curricula: [3, 4, 2],
    concept: String.raw`Penjumlahan dan pengurangan desimal dilakukan dengan **meluruskan tanda koma** secara vertikal, lalu menghitung seperti bilangan bulat.`,
    trick: String.raw`**Trik Pelengkap Desimal:** Pasangkan desimal yang bagian belakang komanya berjumlah $1{,}0$ (misal $0{,}35 + 0{,}65 = 1$) terlebih dahulu!`,
    condition: String.raw`Samakan banyaknya digit di belakang koma dengan menambahkan nol di kanan sebelum mengurangkan secara bersusun.`,
    kind: 'k5_addsub_des',
  },
  {
    grade: 5,
    slug: 'sd5-perkalian-dan-pembagian-desimal',
    title: 'Perkalian dan pembagian desimal',
    description: 'Perkalian dan pembagian bilangan desimal serta konversi geser koma pada perkalian/pembagian kelipatan 10.',
    curricula: [3, 4, 5],
    concept: String.raw`Untuk mengalikan dua desimal, kalikan angkanya tanpa koma terlebih dahulu, lalu letakkan koma sesuai **jumlah total angka di belakang koma** kedua bilangan.`,
    trick: String.raw`**Trik Bagi Desimal (Hilangkan Koma Penyebut):** Pada $4{,}8 \div 0{,}6$, geser koma kedua bilangan ke kanan sama banyak ($1$ langkah) menjadi $48 \div 6 = 8$!`,
    condition: String.raw`Jumlah geseran koma ke kanan pada bilangan yang dibagi dan pembagi harus **sama persis** ($\times 10$, $\times 100$, dst).`,
    kind: 'k5_muldiv_des',
  },
  {
    grade: 5,
    slug: 'sd5-pangkat-dan-akar-pangkat',
    title: 'Pangkat dan akar pangkat',
    description: 'Menghitung bilangan pangkat tiga (kubik) dan akar pangkat tiga ($\\sqrt[3]{n}$) untuk mencari panjang rusuk kubus.',
    curricula: [3, 1, 2],
    concept: String.raw`Bilangan pangkat tiga adalah $a^3 = a \times a \times a$. Akar pangkat tiga $\sqrt[3]{V}$ digunakan untuk mencari rusuk kubus jika volumenya $V$ diketahui.`,
    trick: String.raw`**Trik Kilat $\sqrt[3]{N}$ (Angka Ribuan):**
1. Tutup **$3$ digit belakang**, cari kubik terbesar $\le$ angka depan untuk **digit puluhan**.
2. Lihat **digit paling belakang**: $1\to 1, 4\to 4, 5\to 5, 6\to 6, 9\to 9, 0\to 0$; sedangkan **$2 \leftrightarrow 8$** dan **$3 \leftrightarrow 7$**!`,
    condition: String.raw`Trik tutup $3$ digit berlaku tepat apabila bilangan di dalam akar $\sqrt[3]{N}$ merupakan **bilangan kubik sempurna** ($1^3$ sampai $99^3$).`,
    kind: 'k5_pangkat3',
  },
  {
    grade: 5,
    slug: 'sd5-pengukuran',
    title: 'Pengukuran',
    description: 'Hubungan kecepatan, jarak, dan waktu ($v = s/t$) serta debit aliran air ($Q = V/t$).',
    curricula: [3, 4, 2],
    concept: String.raw`Dua segitiga rumus pengukuran kelas 5:
- **Kecepatan:** $v = \frac{s}{t}$, $s = v \times t$, $t = \frac{s}{v}$.
- **Debit:** $Q = \frac{V}{t}$, $V = Q \times t$ (ingat $1\text{ liter} = 1\text{ dm}^3$).`,
    trick: String.raw`**Trik Berpapasan & Debit Gabungan:**
- Berpapasan serentak: $t = \frac{s_{\text{total}}}{v_1 + v_2}$.
- Mengisi kolam dengan 2 keran bersama: $Q_{\text{total}} = Q_1 + Q_2$.`,
    condition: String.raw`Pastikan satuan jarak-waktu (km dan jam) atau volume-waktu (liter dan menit/detik) sudah **seragam** sebelum membagi atau mengali.`,
    kind: 'k5_pengukuran',
  },
  {
    grade: 5,
    slug: 'sd5-geometri-dua-dimensi',
    title: 'Geometri dua dimensi',
    description: 'Sifat dan luas bangun datar jajar genjang, trapesium, belah ketupat, dan layang-layang.',
    curricula: [3, 4, 5],
    concept: String.raw`- **Jajar genjang:** $L = a \times t$
- **Trapesium:** $L = \frac{a + b}{2} \times t$
- **Belah ketupat & Layang-layang:** $L = \frac{1}{2} \times d_1 \times d_2$.`,
    trick: String.raw`**Trik Trapesium Rata-Rata:** Anggap trapesium sebagai persegi panjang dengan panjang sama dengan **rata-rata dua sisi sejajar** $\left(\frac{a+b}{2}\right)$ lalu kalikan tingginya $t$.`,
    condition: String.raw`Sisi $a$ dan $b$ pada rumus trapesium harus merupakan **pasangan sisi yang sejajar**, bukan sisi miringnya.`,
    kind: 'k5_geo2d',
  },
  {
    grade: 5,
    slug: 'sd5-rasio',
    title: 'Rasio',
    description: 'Memahami perbandingan dua besaran ($a : b$), menyederhanakan rasio, serta soal cerita jumlah dan selisih rasio.',
    curricula: [3, 4, 5],
    concept: String.raw`Rasio $a : b$ membandingkan dua nilai dengan satuan sejenis dalam bentuk paling sederhana (dibagi FPB keduanya).`,
    trick: String.raw`**Trik Ditanya / Diketahui $\times$ Nilai:**
$$\text{Nilai Ditanya} = \frac{\text{Rasio Ditanya}}{\text{Rasio Diketahui}} \times \text{Nilai Diketahui}$$
Jika diketahui selisih, penyebutnya langsung selisih rasio; jika jumlah, jumlahkan rasionya.`,
    condition: String.raw`Pastikan satuan kedua besaran yang dibandingkan sudah sama sebelum menyederhanakan rasio.`,
    kind: 'k5_rasio',
  },
  {
    grade: 5,
    slug: 'sd5-denah-dan-koordinat',
    title: 'Denah dan koordinat',
    description: 'Menentukan letak titik pada bidang Kartesius kuadran I, arah mata angin, serta skala peta/denah.',
    curricula: [3, 2, 1],
    concept: String.raw`Koordinat titik ditulis $(x, y)$: **$x$** menunjukkan langkah mendatar (sumbu horizontal), **$y$** menunjukkan langkah tegak (sumbu vertikal).
Pada skala peta $1 : S$:
$$\text{Jarak Sebenarnya} = \text{Jarak Peta} \times S$$`,
    trick: String.raw`**Trik Skala cm $\rightarrow$ km:** Hilangkan **$5$ angka nol** pada penyebut skala untuk langsung mengubah cm menjadi km!
**Contoh:** Skala $1 : 200.000$ berarti $1\text{ cm}$ mewakili $2\text{ km}$.`,
    condition: String.raw`Hilangkan $5$ nol berlaku khusus untuk konversi langsung dari **$\text{cm}$ ke $\text{km}$** ($1\text{ km} = 100.000\text{ cm}$).`,
    kind: 'k5_denah',
  },
  {
    grade: 5,
    slug: 'sd5-geometri-tiga-dimensi',
    title: 'Geometri tiga dimensi',
    description: 'Mengenal unsur (sisi, rusuk, titik sudut) serta menghitung volume kubus dan balok.',
    curricula: [3, 4, 5],
    concept: String.raw`- **Kubus** rusuk $s$: $V = s^3$ ($6$ sisi persegi, $12$ rusuk, $8$ titik sudut).
- **Balok** $p \times l \times t$: $V = p \times l \times t$ ($6$ sisi, $12$ rusuk, $8$ titik sudut).`,
    trick: String.raw`**Trik Volume ke Rusuk / Sisi Balok:** Untuk mencari tinggi balok jika volume $V$, panjang $p$, dan lebar $l$ diketahui: langsung $t = \frac{V}{p \times l}$.`,
    condition: String.raw`Pastikan $p$, $l$, dan $t$ memakai satuan panjang yang sama (misal semua dalam $\text{dm}$ untuk hasil liter).`,
    kind: 'k5_geo3d',
  },
  {
    grade: 5,
    slug: 'sd5-jaring-jaring-bangun-tiga-dimensi',
    title: 'Jaring-jaring bangun tiga dimensi',
    description: 'Mengidentifikasi jaring-jaring kubus, balok, prisma, dan limas serta menentukan pasangan sisi yang saling berhadapan.',
    curricula: [3, 2, 5],
    concept: String.raw`Jaring-jaring adalah rangkaian sisi bangun ruang jika dibuka dan dibentangkan pada bidang datar. Kubus memiliki tepat $11$ pola jaring-jaring yang valid (terdiri atas $6$ persegi kongruen).`,
    trick: String.raw`**Trik Tutup-Alas Kubus (Lompat 1 Petak):** Pada deretan persegi segaris di jaring-jaring kubus, dua sisi yang terpisah tepat **$1$ petak** (pola $A - X - B$) selalu saling **berhadapan** saat dilipat!`,
    condition: String.raw`Suatu pola $6$ persegi **bukan** jaring-jaring kubus jika membentuk baris lurus $5$ atau $6$ persegi, atau ada pola $2 \times 2$ persegi yang menumpuk.`,
    kind: 'k5_jaring',
  },
  {
    grade: 5,
    slug: 'sd5-data-dan-diagram',
    title: 'Data dan diagram',
    description: 'Menafsirkan diagram garis, diagram batang, dan mencari nilai rata-rata sederhana dari sekumpulan data.',
    curricula: [3, 2, 5],
    concept: String.raw`Diagram garis cocok menggambarkan perubahan data dari waktu ke waktu (misal suhu atau penjualan bulanan). Kenaikan terbesar terlihat dari garis yang paling curam naik.`,
    trick: String.raw`**Trik Rata-Rata Patokan (Assumed Mean):** Pilih angka tengah sebagai patokan, hitung selisih tiap data dari patokan, lalu bagi rata selisihnya!`,
    condition: String.raw`Saat membaca diagram garis untuk mencari kenaikan/penurunan, hitung selisih antara dua titik yang bersebelahan secara berurutan.`,
    kind: 'k5_data',
  },

  // Kelas 6 (13 topik: ID 48..60)
  {
    grade: 6,
    slug: 'sd6-sifat-sifat-operasi-hitung',
    title: 'Sifat-sifat operasi hitung',
    description: 'Penerapan sifat komutatif, asosiatif, dan distributif pada bilangan bulat dan desimal untuk hitung cepat.',
    curricula: [3, 1, 2],
    concept: String.raw`Sifat distributif perkalian terhadap penjumlahan/pengurangan:
$$a \times (b \pm c) = (a \times b) \pm (a \times c)$$
Memungkinkan pemecahan angka sulit atau penggabungan suku berfaktor sama.`,
    trick: String.raw`**Trik Faktor Bersama:** $(24 \times 67) + (24 \times 33) = 24 \times (67 + 33) = 24 \times 100 = 2.400$ dalam $3$ detik!`,
    condition: String.raw`Tanda operasi di kedua kelompok perkalian harus bisa difaktorkan oleh bilangan yang **sama persis**.`,
    kind: 'k6_sifat',
  },
  {
    grade: 6,
    slug: 'sd6-konversi-pecahan-dan-desimal',
    title: 'Konversi pecahan dan desimal',
    description: 'Konversi bolak-balik dan mengurutkan berbagai bentuk pecahan (biasa, campuran, desimal, dan persen).',
    curricula: [3, 4, 5],
    concept: String.raw`Untuk mengurutkan pecahan biasa, desimal, dan persen sekaligus, ubah semuanya ke satu bentuk yang seragam (biasanya **persen** atau **desimal 2 angka**).`,
    trick: String.raw`**Trik Ubah ke Persen Kilat:** Kalikan semua bilangan dengan $100\%$:
- $\frac{3}{4} = 75\%$, $\frac{3}{5} = 60\%$, $0{,}65 = 65\%$, $\frac{5}{8} = 62{,}5\%$. Langsung urut!`,
    condition: String.raw`Gunakan minimal $1\text{–}2$ angka di belakang koma jika nilai persennya sangat berdekatan (seperti $62{,}5\%$ vs $63\%$).`,
    kind: 'k6_konversi',
  },
  {
    grade: 6,
    slug: 'sd6-operasi-hitung-pecahan',
    title: 'Operasi hitung pecahan',
    description: 'Operasi hitung campuran berbagai bentuk pecahan serta penerapannya dalam soal cerita.',
    curricula: [3, 4, 2],
    concept: String.raw`Dalam operasi campuran pecahan:
1. Kerjakan $\times$ dan $\div$ terlebih dahulu (ubah $\div$ menjadi $\times$ kebalikan).
2. Lanjutkan $+$ dan $-$ dengan menyamakan penyebut.`,
    trick: String.raw`**Trik Coret Faktor & Ubah Persen ke Pecahan Dasar:** Ingat pecahan cepat: $25\% = \frac{1}{4}$, $12{,}5\% = \frac{1}{8}$, $20\% = \frac{1}{5}$, $75\% = \frac{3}{4}$ untuk langsung mencoret silang!`,
    condition: String.raw`Pastikan urutan prioritas operasi ($\times, \div$ sebelum $+, -$) tetap dipatuhi.`,
    kind: 'k6_op_pec',
  },
  {
    grade: 6,
    slug: 'sd6-operasi-hitung-desimal',
    title: 'Operasi hitung desimal',
    description: 'Operasi campuran bilangan desimal dengan bilangan bulat dan pecahan dalam kehidupan sehari-hari.',
    curricula: [3, 4, 5],
    concept: String.raw`Operasi campuran desimal menggabungkan penjumlahan, pengurangan, perkalian, dan pembagian desimal mengikuti aturan prioritas KaBaTaKu.`,
    trick: String.raw`**Trik Kali $0{,}25$ dan $0{,}5$:**
- Mengalikan $0{,}5$ sama dengan **membagi $2$**.
- Mengalikan $0{,}25$ sama dengan **membagi $4$**.
- Membagi $0{,}25$ sama dengan **mengalikan $4$**!`,
    condition: String.raw`Berlaku untuk $0{,}5 = \frac{1}{2}$, $0{,}25 = \frac{1}{4}$, $0{,}125 = \frac{1}{8}$, dan $0{,}2 = \frac{1}{5}$.`,
    kind: 'k6_op_des',
  },
  {
    grade: 6,
    slug: 'sd6-bilangan-negatif',
    title: 'Bilangan negatif',
    description: 'Mengurutkan bilangan bulat positif dan negatif serta operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan bulat.',
    curricula: [3, 2, 5],
    concept: String.raw`Aturan bilangan bulat:
- Semakin ke kiri di garis bilangan, nilainya semakin kecil ($-12 < -5 < 0 < 3$).
- Pengurangan dengan negatif menjadi tambah: $a - (-b) = a + b$.
- Perkalian/pembagian: tanda sama $\rightarrow$ **positif ($+$)**, tanda beda $\rightarrow$ **negatif ($-$)**.`,
    trick: String.raw`**Trik Tanda Kembar & Selisih:**
- Lihat dua tanda berdempetan: $a + (-b) = a - b$ dan $a - (-b) = a + b$.
- Untuk penjumlahan beda tanda ($-18 + 7$): kurangkan angka besar dan kecil ($18 - 7 = 11$), lalu ikuti tanda angka yang lebih besar ($-11$).`,
    condition: String.raw`Aturan "tanda sama $\rightarrow$ positif" hanya berlaku untuk **perkalian dan pembagian**, jangan tertukar dengan penjumlahan ($-5 + (-3) = -8$).`,
    kind: 'k6_negatif',
  },
  {
    grade: 6,
    slug: 'sd6-operasi-hitung-campuran',
    title: 'Operasi hitung campuran',
    description: 'Operasi hitung campuran bilangan bulat positif-negatif, kurung bertingkat, dan soal cerita skor ujian.',
    curricula: [3, 2, 1],
    concept: String.raw`Urutan pengerjaan operasi campuran bilangan bulat:
1. Operasi di dalam **tanda kurung**.
2. **Perkalian ($\times$)** dan **pembagian ($\div$)** dari kiri ke kanan.
3. **Penjumlahan ($+$)** dan **pengurangan ($-$)** dari kiri ke kanan.`,
    trick: String.raw`**Trik Soal Skor Ujian (Benar/Salah/Kosong):**
$$\text{Skor} = (B \times s_B) + (S \times s_S) + (K \times s_K)$$
Ingat jumlah soal $K = \text{Total} - B - S$.`,
    condition: String.raw`Jangan lupa memasukkan skor negatif untuk jawaban salah (misal $-1$ atau $-2$) saat mengalikan $S \times s_S$.`,
    kind: 'k6_campuran',
  },
  {
    grade: 6,
    slug: 'sd6-bangun-datar-dan-bangun-ruang',
    title: 'Bangun datar dan bangun ruang',
    description: 'Mengidentifikasi sifat bangun ruang (prisma, tabung, limas, kerucut, bola) serta gabungan bangun datar.',
    curricula: [3, 2, 5],
    concept: String.raw`Ciri utama bangun ruang:
- **Prisma segitiga:** $5$ sisi, $9$ rusuk, $6$ titik sudut.
- **Limas segiempat:** $5$ sisi, $8$ rusuk, $5$ titik sudut.
- **Tabung:** $3$ sisi, $2$ rusuk lengkung, $0$ titik sudut.
- **Kerucut:** $2$ sisi, $1$ rusuk lengkung, $1$ titik puncak.`,
    trick: String.raw`**Trik Rumus Sisi-Rusuk-Sudut Prisma & Limas Segi-$n$:**
- **Prisma segi-$n$:** Sisi $= n + 2$, Rusuk $= 3n$, Titik sudut $= 2n$.
- **Limas segi-$n$:** Sisi $= n + 1$, Rusuk $= 2n$, Titik sudut $= n + 1$.`,
    condition: String.raw`Rumus $3n, 2n$ berlaku untuk **prisma** dan **limas** poligon segi-$n$, tidak berlaku untuk tabung, kerucut, atau bola.`,
    kind: 'k6_bangun',
  },
  {
    grade: 6,
    slug: 'sd6-luas-dan-keliling',
    title: 'Luas dan keliling',
    description: 'Menghitung luas dan keliling gabungan dua atau lebih bangun datar (persegi, persegi panjang, segitiga, trapesium).',
    curricula: [3, 4, 5],
    concept: String.raw`Untuk mencari luas bangun gabungan, pecah menjadi bangun datar dasar lalu jumlahkan luasnya (atau kurangkan bagian yang berlubang). Untuk keliling gabungan, **hanya jumlahkan panjang sisi-sisi bagian luar** saja.`,
    trick: String.raw`**Trik Keliling Bangun Tangga/L-Shape:** Keliling bangun berbentuk huruf **L** atau berundak tanpa cekungan ke dalam selalu sama dengan **keliling persegi panjang pembungkus terluarnya**: $K = 2(p_{\text{maks}} + l_{\text{maks}})$!`,
    condition: String.raw`Trik pembungkus persegi panjang hanya berlaku jika tidak ada cekungan berlubang masuk ke dalam (hanya berundak naik/turun satu arah).`,
    kind: 'k6_luaskeliling',
  },
  {
    grade: 6,
    slug: 'sd6-lingkaran',
    title: 'Lingkaran',
    description: 'Menghitung keliling dan luas lingkaran penuh, setengah, seperempat lingkaran menggunakan $\\pi = \\frac{22}{7}$ atau $3{,}14$.',
    curricula: [3, 2, 5],
    concept: String.raw`Dengan jari-jari $r$ dan diameter $d = 2r$:
$$K = \pi \times d = 2 \pi r, \qquad L = \pi r^2$$
Gunakan $\pi = \frac{22}{7}$ jika $r$ atau $d$ kelipatan $7$, dan $\pi = 3{,}14$ jika bukan kelipatan $7$.`,
    trick: String.raw`**Trik Hafalan Luas & Keliling Kelipatan $7$:**
- $r = 7 \Rightarrow K = 44,\; L = 154$.
- Jika jari-jari dikali $k$ ($r = 7k$), maka **Keliling $\times k$** dan **Luas $\times k^2$**!
Misal $r = 14$ ($k=2$): $K = 2 \times 44 = 88$ dan $L = 4 \times 154 = 616$.`,
    condition: String.raw`Untuk keliling **setengah lingkaran tertutup**, jangan lupa menambahkan garis diameternya: $K = \frac{1}{2}\pi d + d$.`,
    kind: 'k6_lingkaran',
  },
  {
    grade: 6,
    slug: 'sd6-volume-dan-luas-permukaan-bangun-ruang',
    title: 'Volume dan luas permukaan bangun ruang',
    description: 'Menghitung volume dan luas permukaan kubus, balok, prisma segitiga, tabung, limas, dan kerucut.',
    curricula: [3, 2, 5],
    concept: String.raw`- **Prisma & Tabung:** $V = L_{\text{alas}} \times t$, $L_p = 2L_{\text{alas}} + K_{\text{alas}} \times t$.
- **Limas & Kerucut:** $V = \frac{1}{3} \times L_{\text{alas}} \times t$.
- **Kubus:** $V = s^3$, $L_p = 6s^2$. **Balok:** $L_p = 2(pl + pt + lt)$.`,
    trick: String.raw`**Trik Tabung $r$ Kelipatan $7$:** Karena alas tabung berluas $154 \times k^2$ (untuk $r = 7k$), langsung kalikan $154k^2$ dengan tinggi $t$!`,
    condition: String.raw`Jangan lupa faktor **$\frac{1}{3}$** saat menghitung volume bangun berujung lancip (**limas** dan **kerucut**).`,
    kind: 'k6_vol_lp',
  },
  {
    grade: 6,
    slug: 'sd6-koordinat',
    title: 'Koordinat',
    description: 'Menentukan letak titik di keempat kuadran bidang Kartesius, membentuk bangun datar, dan menghitung luasnya dari koordinat.',
    curricula: [3, 5, 4],
    concept: String.raw`Bidang Kartesius terbagi menjadi $4$ kuadran oleh sumbu-$X$ (mendatar) dan sumbu-$Y$ (tegak):
- Kuadran I: $(+, +)$, Kuadran II: $(-, +)$, Kuadran III: $(-, -)$, Kuadran IV: $(+, -)$.`,
    trick: String.raw`**Trik Titik Keempat Persegi Panjang:** Jika diketahui $3$ titik sudut persegi panjang yang sejajar sumbu, cari nilai $x$ dan $y$ yang muncul hanya $1$ kali — pasangan $(x_{\text{sendiri}}, y_{\text{sendiri}})$ itulah titik keempatnya!`,
    condition: String.raw`Trik mencocokkan $x$ dan $y$ yang berpasangan tepat $2$ kali hanya berlaku jika sisi-sisi persegi panjang **sejajar sumbu-$X$ dan sumbu-$Y$**.`,
    kind: 'k6_koordinat',
  },
  {
    grade: 6,
    slug: 'sd6-data-1-diagram',
    title: 'Data 1 (Diagram)',
    description: 'Membaca dan menghitung data pada diagram lingkaran (dalam derajat $360^\circ$ dan persen $100\%$) serta diagram batang.',
    curricula: [3, 2, 5],
    concept: String.raw`Pada diagram lingkaran:
- Satu lingkaran penuh $= 100\%$ atau $360^\circ$.
- $\text{Nilai Kategori} = \frac{\text{Bagian Ditanya}}{\text{Bagian Diketahui}} \times \text{Nilai Diketahui}$.`,
    trick: String.raw`**Trik Sudut Siku-Siku Lingkaran:** Jika ada tanda siku-siku pada diagram lingkaran, bagian itu bernilai tepat **$25\%$** atau **$90^\circ$** ($\frac{1}{4}$ lingkaran) meskipun angkanya tidak ditulis!`,
    condition: String.raw`Perhatikan apakah label pada diagram lingkaran memakai satuan **persen ($\%$)** (total $100$) atau **derajat ($^\circ$)** (total $360$).`,
    kind: 'k6_data1',
  },
  {
    grade: 6,
    slug: 'sd6-data-2-mean-median-modus-jangkauan',
    title: 'Data 2 (Mean, median, modus, jangkauan)',
    description: 'Menghitung mean (rata-rata), median (nilai tengah), modus (nilai terbanyak), dan jangkauan (range) dari data tunggal maupun tabel.',
    curricula: [3, 2, 5],
    concept: String.raw`- **Mean:** $\frac{\text{Jumlah seluruh data}}{\text{Banyak data}}$
- **Median:** nilai tengah setelah data **diurutkan**.
- **Modus:** data yang paling sering muncul (frekuensi tertinggi).
- **Jangkauan (Range):** $\text{Nilai Maksimum} - \text{Nilai Minimum}$.`,
    trick: String.raw`**Trik Cari Median Tabel & Tambah Siswa:**
- Median: untuk $N$ data, posisinya di $\frac{N+1}{2}$ (tambahkan frekuensi kumulatif sampai melewati $\frac{N+1}{2}$).
- Nilai siswa baru susulan: $\text{Nilai Baru} = (N_{\text{baru}} \times \bar{x}_{\text{baru}}) - (N_{\text{lama}} \times \bar{x}_{\text{lama}})$.`,
    condition: String.raw`Kesalahan paling sering adalah menghitung **Median tanpa mengurutkan data terlebih dahulu** — data wajib diurutkan dari terkecil ke terbesar.`,
    kind: 'k6_data2',
  },
];

const SD_TOPICS = RAW_SD_TOPICS.map((t, i) => ({
  id: i + 1,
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
// VARIANT GENERATOR FOR EACH OF THE 60 SD TOPICS
// ============================================================================

function generateOneVariant(topic, localIdx, rng) {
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
    options: obj.question_type === 'short_answer' || (!obj.question_type && isShort) ? null : obj.options,
    correct_answer: String(obj.correct_answer),
    hints: obj.hints,
    standard_sec: obj.standard_sec || 35,
    standard_md: obj.standard_md,
    trick_sec: obj.trick_sec || 8,
    trick_md: obj.trick_md,
  });

  switch (topic.kind) {
    case 'k1_bil20': {
      const mode = k % 3;
      if (mode === 0) {
        const a = 4 + (k % 6); // 4..9
        const b = 10 - a + 1 + (Math.floor(k / 6) % 9);
        const ans = a + b;
        return makeQ({
          body_md: isShort
            ? `Hitung hasil penjumlahan $${a} + ${b}$! *(Tulis angkanya saja)*`
            : `Hasil dari $${a} + ${b}$ adalah ...`,
          options: buildOptions(ans, [ans - 1, ans + 1, ans + 2], rng),
          correct_answer: ans,
          hints: [`Genapkan ${a} menjadi 10 dengan meminjam ${10 - a}.`, `Tambahkan 10 dengan sisa ${b - (10 - a)}.`],
          standard_md: `Hitung maju $${b}$ langkah dari $${a}$ sehingga didapat $${ans}$.`,
          trick_md: `**Pasangan 10:** $(${a} + ${10 - a}) + ${b - (10 - a)} = 10 + ${b - (10 - a)} = ${ans}$.`,
        });
      }
      if (mode === 1) {
        const a = 11 + (k % 9);
        const b = 2 + (Math.floor(k / 9) % (a - 2));
        const ans = a - b;
        return makeQ({
          body_md: isShort
            ? `Di meja ada $${a}$ kelereng, lalu diambil $${b}$ kelereng. Sisa kelereng ada ... *(Tulis angkanya saja)*`
            : `Hasil pengurangan dari $${a} - ${b}$ adalah ...`,
          options: buildOptions(ans, [ans + 1, Math.max(0, ans - 1), a + b], rng),
          correct_answer: ans,
          hints: [`Pecah ${a} menjadi 10 + ${a - 10}.`, `Kurangkan ${b} lalu gabungkan sisanya.`],
          standard_md: `Hitung mundur $${b}$ dari $${a}$ menghasilkan $${ans}$.`,
          trick_md: `Pecah $${a} = 10 + ${a - 10}$, hitung cepat sehingga diperoleh $${ans}$.`,
        });
      }
      const x = 1 + (k % 9);
      const z = 10 - x;
      const y = 1 + (Math.floor(k / 9) % 9);
      const ans = 10 + y;
      return makeQ({
        body_md: isShort
          ? `Hitung cepat $${x} + ${y} + ${z}$! *(Tulis angkanya saja)*`
          : `Hasil dari $${x} + ${y} + ${z}$ adalah ...`,
        options: buildOptions(ans, [ans - 1, ans + 1, ans + 2], rng),
        correct_answer: ans,
        hints: [`Cari pasangan angka yang jumlahnya 10 (${x} dan ${z}).`, `Jumlahkan 10 + ${y}.`],
        standard_md: `$${x} + ${y} = ${x + y}$, lalu $+ ${z} = ${ans}$.`,
        trick_md: `**Pasangan 10:** $(${x} + ${z}) + ${y} = 10 + ${y} = ${ans}$.`,
      });
    }

    case 'k1_pengukuran': {
      if (k % 2 === 0) {
        const hour = 1 + (k % 12);
        const isHalf = Math.floor(k / 12) % 2 === 1;
        const ans = `${String(hour).padStart(2, '0')}.${isHalf ? '30' : '00'}`;
        return makeQ({
          question_type: 'mcq',
          body_md: `Pada jam dinding, jarum pendek menunjuk ke angka **${hour}**${isHalf ? ' lewat sedikit' : ''} dan jarum panjang tepat di angka **${isHalf ? '6' : '12'}**. Jam menunjukkan pukul ...`,
          options: buildOptions(ans, [
            `${String((hour % 12) + 1).padStart(2, '0')}.${isHalf ? '30' : '00'}`,
            `${String(hour).padStart(2, '0')}.${isHalf ? '00' : '30'}`,
            `${String(hour).padStart(2, '0')}.15`,
          ], rng),
          correct_answer: ans,
          hints: [`Jarum pendek menunjuk jam (${hour}).`, `Jarum panjang di ${isHalf ? '6 berarti 30 menit' : '12 berarti 00 menit'}.`],
          standard_md: `Jarum pendek di angka $${hour}$ dan jarum panjang di angka $${isHalf ? 6 : 12}$ berarti pukul **${ans}**.`,
          trick_md: `Ingat: jarum panjang di $12 \\rightarrow .00$, di $6 \\rightarrow .30$. Jadi pukul **${ans}**.`,
        });
      }
      const p1 = 5 + (k % 15);
      const diffLen = 2 + (Math.floor(k / 15) % 10);
      const p2 = p1 + diffLen;
      return makeQ({
        body_md: isShort
          ? `Panjang pensil A adalah $${p1}$ klip kertas dan pensil B adalah $${p2}$ klip kertas. Berapa klip **selisih** panjang keduanya? *(Tulis angkanya saja)*`
          : `Panjang pita A $= ${p1}\\text{ cm}$ dan pita B $= ${p2}\\text{ cm}$. Pita B lebih panjang ... cm daripada pita A.`,
        options: isShort ? null : buildOptions(`${diffLen} cm`, [`${diffLen + 2} cm`, `${p1 + p2} cm`, `${Math.max(1, diffLen - 1)} cm`], rng),
        correct_answer: isShort ? diffLen : `${diffLen} cm`,
        hints: ['Satuan sudah sama.', `Kurangkan nilai yang besar dengan yang kecil: ${p2} - ${p1}.`],
        standard_md: `$$${p2} - ${p1} = ${diffLen}$$`,
        trick_md: `Langsung hitung selisihnya: $${p2} - ${p1} = ${diffLen}$.`,
      });
    }

    case 'k1_bil120': {
      if (k % 2 === 0) {
        const n = 21 + (k % 99); // 21..119
        const step = 10 * (1 + (Math.floor(k / 99) % 2)); // 10 or 20
        const isAdd = n + step <= 120;
        const ans = isAdd ? n + step : n - step;
        const op = isAdd ? '+' : '-';
        return makeQ({
          body_md: isShort
            ? `Hitung cepat $${n} ${op} ${step}$! *(Tulis angkanya saja)*`
            : `Hasil dari $${n} ${op} ${step}$ adalah ...`,
          options: buildOptions(ans, [ans + 1, ans - 1, ans + 10], rng),
          correct_answer: ans,
          hints: [`Satuan tidak berubah (${n % 10}).`, `Cukup ubah digit puluhannya sebesar ${step / 10}.`],
          standard_md: `$$${n} ${op} ${step} = ${ans}$$`,
          trick_md: `**Trik Loncat 10:** Satuan tetap $${n % 10}$, hanya puluhan berubah $\\Rightarrow ${ans}$.`,
        });
      }
      const p = 2 + (k % 10); // 2..11 tens
      const s = 1 + (Math.floor(k / 10) % 9);
      const ans = p * 10 + s;
      return makeQ({
        body_md: isShort
          ? `Bilangan yang terdiri dari $${p}$ puluhan dan $${s}$ satuan adalah ... *(Tulis angkanya saja)*`
          : `Nilai bilangan dari $${p}$ puluhan $+ ${s}$ satuan adalah ...`,
        options: buildOptions(ans, [ans + 10, Math.max(10, ans - 10), p + s], rng),
        correct_answer: ans,
        hints: [`${p} puluhan bernilai ${p * 10}.`, `Tambahkan dengan ${s} satuan.`],
        standard_md: `$${p} \\times 10 + ${s} = ${p * 10} + ${s} = ${ans}$.`,
        trick_md: `Langsung gabungkan angka $${p}$ di depan dan $${s}$ di belakang $\\Rightarrow ${ans}$.`,
      });
    }

    case 'k2_bil100': {
      const baseSub = [18, 19, 28, 29, 39][k % 5];
      const round = Math.ceil(baseSub / 10) * 10;
      const diff = round - baseSub;
      const a = round + 12 + (Math.floor(k / 5) % 45);
      const ans = a - baseSub;
      return makeQ({
        body_md: isShort
          ? `Hitung cepat $${a} - ${baseSub}$! *(Tulis angkanya saja)*`
          : `Hasil dari $${a} - ${baseSub}$ adalah ...`,
        options: buildOptions(ans, [ans + 1, ans - 1, ans + 10], rng),
        correct_answer: ans,
        hints: [`${baseSub} dekat dengan ${round}.`, `Kurangi ${a} dengan ${round} lalu tambah ${diff}.`],
        standard_md: `Pengurangan bersusun $${a} - ${baseSub} = ${ans}$.`,
        trick_md: `**Kurang Bulat:** $${a} - ${round} + ${diff} = ${ans}$.`,
      });
    }

    case 'k2_bil1000': {
      const r1 = 1 + (k % 5);
      const p1 = 1 + (Math.floor(k / 5) % 4);
      const s1 = 1 + (Math.floor(k / 20) % 4);
      const r2 = 1 + (Math.floor(k / 80) % 4);
      const p2 = 1 + (k % 4);
      const s2 = 1 + ((k + 2) % 4);
      const n1 = r1 * 100 + p1 * 10 + s1;
      const n2 = r2 * 100 + p2 * 10 + s2;
      const ans = n1 + n2;
      return makeQ({
        body_md: isShort
          ? `Hasil dari $${n1} + ${n2}$ adalah ... *(Tulis angkanya saja)*`
          : `Hasil penjumlahan $${n1} + ${n2}$ adalah ...`,
        options: buildOptions(ans, [ans + 10, ans - 10, ans + 100], rng),
        correct_answer: ans,
        hints: ['Jumlahkan ratusan, puluhan, dan satuannya masing-masing.', `Ratusan: ${r1 * 100} + ${r2 * 100}.`],
        standard_md: `Jumlahkan bersusun satuan, puluhan, ratusan: $${n1} + ${n2} = ${ans}$.`,
        trick_md: `**Tambah Kiri-ke-Kanan:** $(${r1 * 100}+${r2 * 100}) + (${p1 * 10}+${p2 * 10}) + (${s1}+${s2}) = ${ans}$.`,
      });
    }

    case 'k2_pengukuran': {
      if (k % 2 === 0) {
        const m = 2 + (k % 15);
        const cmExtra = 10 + 5 * (Math.floor(k / 15) % 16);
        const ans = m * 100 + cmExtra;
        return makeQ({
          body_md: isShort
            ? `Panjang tali $${m}\\text{ m } ${cmExtra}\\text{ cm}$ sama dengan ... cm. *(Tulis angkanya saja)*`
            : `$${m}\\text{ m} + ${cmExtra}\\text{ cm}$ setara dengan ...`,
          options: isShort ? null : buildOptions(`${ans} cm`, [`${m * 10 + cmExtra} cm`, `${ans + 100} cm`, `${ans - 50} cm`], rng),
          correct_answer: isShort ? ans : `${ans} cm`,
          hints: ['1 m = 100 cm.', `Ubah ${m} m menjadi ${m * 100} cm lalu tambah ${cmExtra} cm.`],
          standard_md: `$(${m} \\times 100) + ${cmExtra} = ${ans}\\text{ cm}$.`,
          trick_md: `**Trik Nol:** Tambah $00$ pada $${m}$ menjadi $${m * 100}$, lalu gabungkan $+ ${cmExtra} = ${ans}\\text{ cm}$.`,
        });
      }
      const kg = 2 + (k % 9);
      const gExtra = 100 * (1 + (Math.floor(k / 9) % 8));
      const ans = kg * 1000 + gExtra;
      return makeQ({
        body_md: isShort
          ? `Berat beras $${kg}\\text{ kg } ${gExtra}\\text{ gram}$ sama dengan ... gram. *(Tulis angkanya saja)*`
          : `$${kg}\\text{ kg} + ${gExtra}\\text{ gram}$ sama dengan ...`,
        options: isShort ? null : buildOptions(`${ans} gram`, [`${kg * 100 + gExtra} gram`, `${ans + 1000} gram`, `${kg + gExtra} gram`], rng),
        correct_answer: isShort ? ans : `${ans} gram`,
        hints: ['1 kg = 1.000 gram.', `Ubah ${kg} kg menjadi ${kg * 1000} gram.`],
        standard_md: `$(${kg} \\times 1.000) + ${gExtra} = ${ans}\\text{ gram}$.`,
        trick_md: `**Trik Nol:** Tempel $000$ pada $${kg}$ menjadi $${kg * 1000}$, tambah $${gExtra} = ${ans}\\text{ gram}$.`,
      });
    }

    case 'k2_kalibagi': {
      if (k % 2 === 0) {
        const a = 2 + (k % 8);
        const b = 2 + (Math.floor(k / 8) % 9);
        const ans = a * b;
        return makeQ({
          body_md: isShort
            ? `Ada $${a}$ kotak pensil, masing-masing berisi $${b}$ pensil. Total seluruh pensil ada ... *(Tulis angkanya saja)*`
            : `Hasil perkalian dari $${a} \\times ${b}$ adalah ...`,
          options: buildOptions(ans, [ans + a, Math.max(2, ans - b), a + b], rng),
          correct_answer: ans,
          hints: [`Ini sama dengan menjumlahkan ${b} sebanyak ${a} kali.`, `Hitung ${a} × ${b}.`],
          standard_md: `$${a} \\times ${b} = ${ans}$.`,
          trick_md: a === 9 ? `**Trik Kali 9:** Puluhan $= ${b - 1}$, satuan $= 9 - ${b - 1} = ${10 - b} \\Rightarrow ${ans}$.` : `Gunakan fakta perkalian dasar $${a} \\times ${b} = ${ans}$.`,
        });
      }
      const d = 2 + (k % 8);
      const q = 2 + (Math.floor(k / 8) % 10);
      const tot = d * q;
      return makeQ({
        body_md: isShort
          ? `Sebanyak $${tot}$ kue dibagi rata ke dalam $${d}$ piring. Tiap piring berisi ... kue. *(Tulis angkanya saja)*`
          : `Hasil dari $${tot} \\div ${d}$ adalah ...`,
        options: buildOptions(q, [q + 1, Math.max(1, q - 1), q + 2], rng),
        correct_answer: q,
        hints: [`Cari bilangan yang jika dikali ${d} hasilnya ${tot}.`, `Hitung ${tot} ÷ ${d}.`],
        standard_md: `$${tot} \\div ${d} = ${q}$.`,
        trick_md: `Kebalikan perkalian: $${d} \\times ${q} = ${tot}$, jadi hasilnya $${q}$.`,
      });
    }

    case 'k2_campuran': {
      const a = 2 + (k % 7);
      const b = 2 + (Math.floor(k / 7) % 8);
      const c = 3 + (Math.floor(k / 56) % 20);
      const isAdd = k % 2 === 0;
      const ans = isAdd ? c + a * b : a * b + c - 1;
      const expr = isAdd ? `${c} + ${a} \\times ${b}` : `${a} \\times ${b} + ${c} - 1`;
      return makeQ({
        body_md: isShort
          ? `Hitung nilai dari $${expr}$! *(Tulis angkanya saja)*`
          : `Hasil dari $${expr}$ adalah ...`,
        options: buildOptions(ans, [isAdd ? (c + a) * b : ans + 2, ans - 2, ans + a], rng),
        correct_answer: ans,
        hints: ['Kerjakan perkalian (×) terlebih dahulu sebelum tambah atau kurang!', `Hitung ${a} × ${b} = ${a * b} dulu.`],
        standard_md: `Kerjakan perkalian dulu: $${a} \\times ${b} = ${a * b}$, lalu selesaikan $+ / - \\Rightarrow ${ans}$.`,
        trick_md: `**KaBaTaKu:** Tandai kurung $(${a} \\times ${b}) = ${a * b}$ di awal, langsung didapat $${ans}$.`,
      });
    }

    case 'k2_uang': {
      const paid = [20000, 50000, 100000][k % 3];
      const price = 5000 + 500 * (Math.floor(k / 3) % Math.floor((paid - 6000) / 500));
      const change = paid - price;
      return makeQ({
        body_md: isShort
          ? `Rina membeli barang seharga ${formatRp(price)} dan membayar dengan uang ${formatRp(paid)}. Berapa rupiah uang kembaliannya? *(Tulis angkanya saja tanpa titik)*`
          : `Harga mainan ${formatRp(price)}. Jika dibayar dengan ${formatRp(paid)}, uang kembaliannya adalah ...`,
        options: isShort ? null : buildOptions(formatRp(change), [formatRp(change + 1000), formatRp(Math.max(500, change - 1000)), formatRp(change + 5000)], rng),
        correct_answer: isShort ? change : formatRp(change),
        hints: [`Kembalian = ${formatRp(paid)} - ${formatRp(price)}.`, 'Gunakan metode hitung naik ke puluhan ribu terdekat.'],
        standard_md: `$$${paid} - ${price} = ${change}$$`,
        trick_md: `**Hitung Naik (Count Up):** dari ${formatRp(price)} menuju ${formatRp(paid)} selisihnya ${formatRp(change)}.`,
      });
    }

    case 'k2_pecahan': {
      const den = [2, 3, 4][k % 3];
      const mult = 2 + (Math.floor(k / 3) % 35);
      const total = den * mult;
      const nama = den === 2 ? 'setengah (\\frac{1}{2})' : den === 3 ? 'sepertiga (\\frac{1}{3})' : 'seperempat (\\frac{1}{4})';
      return makeQ({
        body_md: isShort
          ? `Berapakah $${nama}$ dari $${total}$ buah apel? *(Tulis angkanya saja)*`
          : `Nilai dari $\\frac{1}{${den}}$ bagian dari $${total}$ kelereng adalah ...`,
        options: buildOptions(mult, [mult + 2, Math.max(1, mult - 2), total - mult], rng),
        correct_answer: mult,
        hints: [`Membagi 1/${den} berarti membagi sama rata menjadi ${den} kelompok.`, `Hitung ${total} ÷ ${den}.`],
        standard_md: `$$\\frac{1}{${den}} \\times ${total} = ${total} \\div ${den} = ${mult}$$`,
        trick_md: `**Bagian Kumpulan:** langsung bagi $${total} \\div ${den} = ${mult}$.`,
      });
    }

    case 'k2_geometri': {
      const shapes = [
        { name: 'segitiga', sides: 3, vertices: 3 },
        { name: 'persegi', sides: 4, vertices: 4 },
        { name: 'persegi panjang', sides: 4, vertices: 4 },
        { name: 'segilima', sides: 5, vertices: 5 },
        { name: 'segienam', sides: 6, vertices: 6 },
      ];
      const sh = shapes[k % shapes.length];
      const nCount = 2 + (Math.floor(k / shapes.length) % 25);
      const askVertices = Math.floor(k / 5) % 2 === 1;
      const ans = sh.sides * nCount;
      return makeQ({
        body_md: isShort
          ? `Sebanyak $${nCount}$ bangun **${sh.name}** terpisah digambar di kertas. Berapa jumlah seluruh **${askVertices ? 'titik sudut' : 'sisi'}** semuanya? *(Tulis angkanya saja)*`
          : `Jumlah seluruh ${askVertices ? 'titik sudut' : 'sisi'} pada $${nCount}$ buah bangun ${sh.name} yang terpisah adalah ...`,
        options: buildOptions(ans, [ans + sh.sides, Math.max(3, ans - sh.sides), ans + 2], rng),
        correct_answer: ans,
        hints: [`Setiap 1 ${sh.name} memiliki ${sh.sides} ${askVertices ? 'titik sudut' : 'sisi'}.`, `Kalikan ${nCount} × ${sh.sides}.`],
        standard_md: `$1$ ${sh.name} memiliki $${sh.sides}$ ${askVertices ? 'titik sudut' : 'sisi'}, sehingga $${nCount} \\times ${sh.sides} = ${ans}$.`,
        trick_md: `Langsung kalikan jumlah bangun $\\times$ jumlah sisi/sudut: $${nCount} \\times ${sh.sides} = ${ans}$.`,
      });
    }

    case 'k3_ratusan': {
      const comp = [197, 198, 199, 298, 299][k % 5];
      const round = Math.ceil(comp / 100) * 100;
      const diff = round - comp;
      const a = 125 + (Math.floor(k / 5) % 500);
      const ans = a + comp;
      return makeQ({
        body_md: isShort
          ? `Hitung cepat $${a} + ${comp}$! *(Tulis angkanya saja)*`
          : `Hasil penjumlahan $${a} + ${comp}$ adalah ...`,
        options: buildOptions(ans, [ans + 1, ans - 1, ans + 10], rng),
        correct_answer: ans,
        hints: [`${comp} sangat dekat dengan ${round}.`, `Tambahkan ${a} + ${round} lalu kurangi ${diff}.`],
        standard_md: `Penjumlahan bersusun: $${a} + ${comp} = ${ans}$.`,
        trick_md: `**Kompensasi Ratusan:** $${a} + ${round} - ${diff} = ${ans}$.`,
      });
    }

    case 'k3_sifat': {
      const a = 2 + (k % 8);
      const b = 15 + (Math.floor(k / 8) % 60);
      const c = 100 - b;
      const ans = a * 100;
      return makeQ({
        body_md: isShort
          ? `Gunakan sifat distributif untuk menghitung $(${a} \\times ${b}) + (${a} \\times ${c})$! *(Tulis angkanya saja)*`
          : `Nilai dari $(${a} \\times ${b}) + (${a} \\times ${c})$ adalah ...`,
        options: buildOptions(ans, [ans + a, Math.max(10, ans - 100), a * 10], rng),
        correct_answer: ans,
        hints: [`Angka ${a} muncul di kedua perkalian.`, `Keluarkan ${a}: ${a} × (${b} + ${c}).`],
        standard_md: `$${a * b} + ${a * c} = ${ans}$.`,
        trick_md: `**Distributif Terbalik:** $${a} \\times (${b} + ${c}) = ${a} \\times 100 = ${ans}$.`,
      });
    }

    case 'k3_ribuan': {
      const thou = 2 + (k % 8);
      const a = thou * 1000;
      const sub = 215 + 13 * (Math.floor(k / 8) % 120);
      const ans = a - sub;
      return makeQ({
        body_md: isShort
          ? `Hitung hasil pengurangan $${a} - ${sub}$! *(Tulis angkanya saja)*`
          : `Hasil dari $${a} - ${sub}$ adalah ...`,
        options: buildOptions(ans, [ans + 10, ans - 10, ans + 100], rng),
        correct_answer: ans,
        hints: [`Kurangi kedua bilangan dengan 1 agar tidak meminjam nol: ${a - 1} - ${sub - 1}.`],
        standard_md: `Pengurangan bersusun dengan meminjam: $${a} - ${sub} = ${ans}$.`,
        trick_md: `**Kurangi 1 Kedua Bilangan:** $${a - 1} - ${sub - 1} = ${ans}$ (nol berubah menjadi $9$, tanpa meminjam!).`,
      });
    }

    case 'k3_kalibagi_multi': {
      if (k % 2 === 0) {
        const even = 12 + 2 * (k % 45);
        const ans = even * 5;
        return makeQ({
          body_md: isShort
            ? `Hitung cepat $${even} \\times 5$! *(Tulis angkanya saja)*`
            : `Hasil dari $${even} \\times 5$ adalah ...`,
          options: buildOptions(ans, [ans + 10, ans - 10, ans + 5], rng),
          correct_answer: ans,
          hints: [`5 = 10 / 2.`, `Bagi ${even} dengan 2 lalu kali 10.`],
          standard_md: `$${even} \\times 5 = ${ans}$.`,
          trick_md: `**Trik Kali 5:** $(${even} \\div 2) \\times 10 = ${even / 2} \\times 10 = ${ans}$.`,
        });
      }
      const d = 4 + (k % 9);
      const q = 11 + (Math.floor(k / 9) % 20);
      const r = 1 + (Math.floor(k / 180) % (d - 1));
      const tot = d * q + r;
      return makeQ({
        body_md: isShort
          ? `$${tot}$ buah jeruk dikemas dalam kantong isi $${d}$ buah. Sisa jeruk yang tidak masuk kantong penuh adalah ... *(Tulis angkanya saja)*`
          : `Sisa pembagian dari $${tot} \\div ${d}$ adalah ...`,
        options: buildOptions(r, [r + 1, Math.max(0, r - 1), q], rng),
        correct_answer: r,
        hints: [`Cari kelipatan ${d} terdekat yang ≤ ${tot}.`, `Kurangkan ${tot} dengan ${d * q}.`],
        standard_md: `$${tot} \\div ${d} = ${q}$ sisa $${r}$.`,
        trick_md: `Kurangkan kelipatan mudah $${d * q}$ langsung dari $${tot}$: $${tot} - ${d * q} = ${r}$.`,
      });
    }

    case 'k3_pecahan': {
      const d = 4 + (k % 12);
      const n1 = 1 + (Math.floor(k / 12) % Math.max(1, d - 2));
      const n2 = 1 + (Math.floor(k / 60) % Math.max(1, d - n1));
      const sum = n1 + n2;
      const ans = formatMixed(sum, d);
      return makeQ({
        question_type: 'mcq',
        body_md: `Hasil paling sederhana dari $\\frac{${n1}}{${d}} + \\frac{${n2}}{${d}}$ adalah ...`,
        options: buildOptions(ans, [formatMixed(sum + 1, d), formatFrac(sum, d * 2), formatMixed(Math.max(1, sum - 1), d)], rng),
        correct_answer: ans,
        hints: [`Penyebut sudah sama (${d}).`, `Jumlahkan pembilang ${n1} + ${n2} = ${sum}.`],
        standard_md: `$$\\frac{${n1} + ${n2}}{${d}} = \\frac{${sum}}{${d}} = ${ans}$$`,
        trick_md: `Penyebut sama: langsung jumlahkan atasnya saja $\\frac{${sum}}{${d}} = ${ans}$.`,
      });
    }

    case 'k3_pengukuran': {
      const hours = 1 + (k % 5);
      const mins = 5 * (1 + (Math.floor(k / 5) % 11));
      const totalMin = hours * 60 + mins;
      return makeQ({
        body_md: isShort
          ? `Waktu $${totalMin}\\text{ menit}$ sama dengan $${hours}$ jam lebih ... menit. *(Tulis angka menit sisanya saja)*`
          : `$${hours}\\text{ jam } ${mins}\\text{ menit}$ setara dengan ... menit.`,
        options: isShort ? null : buildOptions(`${totalMin} menit`, [`${totalMin + 10} menit`, `${totalMin - 10} menit`, `${hours * 100 + mins} menit`], rng),
        correct_answer: isShort ? mins : `${totalMin} menit`,
        hints: ['1 jam = 60 menit.', `Hitung ${hours} × 60 = ${hours * 60} menit.`],
        standard_md: `$${hours} \\times 60 + ${mins} = ${totalMin}\\text{ menit}$.`,
        trick_md: `Kelipatan $60$: $${hours} \\times 60 = ${hours * 60}$, sisa/tambah $${mins}$ menit.`,
      });
    }

    case 'k3_geometri': {
      const deg = 10 + ((k * 7) % 165);
      const actualDeg = deg === 90 ? 90 : deg;
      const kind = actualDeg < 90 ? 'Sudut lancip' : actualDeg === 90 ? 'Sudut siku-siku' : 'Sudut tumpul';
      return makeQ({
        question_type: 'mcq',
        body_md: `Sebuah sudut memiliki besar $${actualDeg}^\\circ$. Sudut tersebut termasuk jenis ...`,
        options: ['Sudut lancip', 'Sudut siku-siku', 'Sudut tumpul', 'Sudut lurus'],
        correct_answer: kind,
        hints: ['Sudut siku-siku tepat 90°.', 'Kurang dari 90° = lancip; antara 90° dan 180° = tumpul.'],
        standard_md: `Karena $${actualDeg}^\\circ ${actualDeg < 90 ? '< 90^\\circ' : actualDeg === 90 ? '= 90^\\circ' : '> 90^\\circ \\text{ dan } < 180^\\circ'}$, maka disebut **${kind}**.`,
        trick_md: `Bandingkan langsung dengan patokan $90^\\circ \\Rightarrow$ **${kind}**.`,
      });
    }

    case 'k3_luaskeliling': {
      const s = 4 + (k % 30);
      const isArea = Math.floor(k / 30) % 2 === 0;
      const ans = isArea ? s * s : 4 * s;
      return makeQ({
        body_md: isShort
          ? `Sebuah persegi memiliki panjang sisi $${s}\\text{ cm}$. Berapakah **${isArea ? 'luas' : 'keliling'}** persegi tersebut? *(Tulis angkanya saja)*`
          : `Sebuah persegi bersisi $${s}\\text{ cm}$ memiliki **${isArea ? 'luas' : 'keliling'}** sebesar ...`,
        options: isShort ? null : buildOptions(`${ans} ${isArea ? 'cm²' : 'cm'}`, [`${ans + 4} ${isArea ? 'cm²' : 'cm'}`, `${isArea ? 4 * s : s * s} ${isArea ? 'cm²' : 'cm'}`, `${ans + 8} ${isArea ? 'cm²' : 'cm'}`], rng),
        correct_answer: isShort ? ans : `${ans} ${isArea ? 'cm²' : 'cm'}`,
        hints: [isArea ? 'Luas persegi = sisi × sisi.' : 'Keliling persegi = 4 × sisi.', `Masukkan s = ${s}.`],
        standard_md: isArea ? `$$L = ${s} \\times ${s} = ${ans}\\text{ cm}^2$$` : `$$K = 4 \\times ${s} = ${ans}\\text{ cm}$$`,
        trick_md: isArea ? `Kuadratkan $${s}^2 = ${ans}$.` : `Gandakan dua kali: $(${s} \\times 2) \\times 2 = ${ans}$.`,
      });
    }

    case 'k3_data': {
      const scale = 2 + (k % 8);
      const imgs = 3 + (Math.floor(k / 8) % 12);
      const ans = scale * imgs;
      return makeQ({
        body_md: isShort
          ? `Pada sebuah piktogram, $1$ gambar mewakili $${scale}$ siswa. Jika ada $${imgs}$ gambar untuk siswa penggemar matematika, berapa banyak siswanya? *(Tulis angkanya saja)*`
          : `Pada diagram gambar, $1$ simbol mewakili $${scale}$ buku. Banyak buku yang diwakili oleh $${imgs}$ simbol adalah ...`,
        options: buildOptions(ans, [ans + scale, Math.max(1, ans - scale), imgs + scale], rng),
        correct_answer: ans,
        hints: [`Kalikan banyak gambar (${imgs}) dengan nilai skalanya (${scale}).`],
        standard_md: `$${imgs} \\times ${scale} = ${ans}$.`,
        trick_md: `Langsung kalikan simbol $\\times$ skala: $${imgs} \\times ${scale} = ${ans}$.`,
      });
    }

    case 'k4_multidigit': {
      const a = 15 + 10 * (k % 9); // ends in 5: 15,25..95
      const b = 12 + 2 * (Math.floor(k / 9) % 15); // even
      const ans = a * b;
      return makeQ({
        body_md: isShort
          ? `Hitung hasil perkalian $${a} \\times ${b}$! *(Tulis angkanya saja)*`
          : `Hasil dari $${a} \\times ${b}$ adalah ...`,
        options: buildOptions(ans, [ans + 20, ans - 20, ans + 10], rng),
        correct_answer: ans,
        hints: [`Gandakan ${a} menjadi ${a * 2} dan bagi dua ${b} menjadi ${b / 2}.`],
        standard_md: `Perkalian bersusun $${a} \\times ${b} = ${ans}$.`,
        trick_md: `**Gandakan–Bagi Dua:** $${a} \\times ${b} = ${a * 2} \\times ${b / 2} = ${ans}$.`,
      });
    }

    case 'k4_fpbkpk': {
      const f = 2 + (k % 12);
      const p = 2 + (Math.floor(k / 12) % 5);
      let q = p + 1 + (Math.floor(k / 60) % 4);
      while (gcd(p, q) !== 1) q += 1;
      const a = f * p;
      const b = f * q;
      const askKpk = k % 2 === 1;
      const ans = askKpk ? f * p * q : f;
      return makeQ({
        body_md: isShort
          ? `Tentukan **${askKpk ? 'KPK' : 'FPB'}** dari $${a}$ dan $${b}$! *(Tulis angkanya saja)*`
          : `${askKpk ? 'KPK' : 'FPB'} dari $${a}$ dan $${b}$ adalah ...`,
        options: buildOptions(ans, [askKpk ? f : f * p * q, ans * 2, ans + f], rng),
        correct_answer: ans,
        hints: [`FPB dari ${a} dan ${b} adalah ${f}.`, askKpk ? `KPK = (${a} / ${f}) × ${b}.` : 'Cek faktor persekutuan terbesarnya.'],
        standard_md: `Dari faktorisasi prima/sengkedan diperoleh **${askKpk ? 'KPK' : 'FPB'}** $= ${ans}$.`,
        trick_md: askKpk ? `**Trik FPB→KPK:** $\\frac{${a}}{${f}} \\times ${b} = ${ans}$.` : `**Trik Selisih:** $\\text{FPB}(${a},${b}) = \\text{FPB}(${a},${b - a}) = ${ans}$.`,
      });
    }

    case 'k4_pecahan': {
      const scale = 2 + (k % 11);
      const p = 1 + (Math.floor(k / 11) % 5);
      let q = p + 1 + (Math.floor(k / 55) % 4);
      while (gcd(p, q) !== 1) q += 1;
      const ans = `${p}/${q}`;
      return makeQ({
        question_type: 'mcq',
        body_md: `Bentuk paling sederhana dari pecahan $\\frac{${p * scale}}{${q * scale}}$ adalah ...`,
        options: buildOptions(ans, [`${p + 1}/${q}`, `${p}/${q + 1}`, `${q}/${p}`], rng),
        correct_answer: ans,
        hints: [`Bagi atas dan bawah dengan FPB-nya (${scale}).`],
        standard_md: `$$\\frac{${p * scale} \\div ${scale}}{${q * scale} \\div ${scale}} = ${ans}$$`,
        trick_md: `Langsung bagi keduanya dengan $${scale}$ sehingga didapat $${ans}$.`,
      });
    }

    case 'k4_desimal': {
      const aInt = 2 + (k % 15);
      const aDec = 1 + (Math.floor(k / 15) % 9); // .1 .. .9
      const bInt = 1 + (Math.floor(k / 135) % 5);
      const bDec = 12 + (k % 75); // .12 .. .86
      const valA = aInt * 100 + aDec * 10;
      const valB = bInt * 100 + bDec;
      const isAdd = k % 2 === 0;
      const resInt = isAdd ? valA + valB : valA - valB;
      const fmtComma = (v) => (v / 100).toFixed(2).replace('.', ',');
      const fmtDot = (v) => (v / 100).toFixed(2);
      const ansDisplay = fmtComma(resInt);
      return makeQ({
        question_type: 'mcq',
        body_md: `Hasil dari $${(valA / 100).toFixed(1).replace('.', ',')} ${isAdd ? '+' : '-'} ${fmtComma(valB)}$ adalah ...`,
        options: buildOptions(ansDisplay, [fmtComma(resInt + 10), fmtComma(Math.max(10, resInt - 10)), fmtComma(resInt + 5)], rng),
        correct_answer: ansDisplay,
        hints: [`Ubah ${(valA / 100).toFixed(1).replace('.', ',')} menjadi ${fmtComma(valA)} agar komanya sejajar.`, 'Hitung bersusun lurus koma.'],
        standard_md: `Sejajarkan koma: $${fmtComma(valA)} ${isAdd ? '+' : '-'} ${fmtComma(valB)} = ${ansDisplay}$.`,
        trick_md: `Tempel $0$ di belakang koma menjadi $${fmtDot(valA).replace('.', ',')}$, langsung hitung $\\Rightarrow ${ansDisplay}$.`,
      });
    }

    case 'k4_pec_des': {
      const bases = [
        [4, 25],
        [5, 20],
        [20, 5],
        [25, 4],
        [50, 2],
      ];
      const [den, mult] = bases[k % bases.length];
      const num = 1 + (Math.floor(k / bases.length) % (den - 1));
      const pct = num * mult;
      const decStr = (pct / 100).toFixed(2).replace(/0$/, '').replace('.', ',');
      return makeQ({
        question_type: 'mcq',
        body_md: `Bentuk desimal dari pecahan $\\frac{${num}}{${den}}$ adalah ...`,
        options: buildOptions(decStr, [
          ((pct + 10) / 100).toFixed(2).replace('.', ','),
          (Math.max(2, pct - 5) / 100).toFixed(2).replace('.', ','),
          `${num},${den}`.slice(0, 4),
        ], rng),
        correct_answer: decStr,
        hints: [`Kalikan pembilang dan penyebut dengan ${mult} agar penyebut menjadi 100.`],
        standard_md: `$$\\frac{${num} \\times ${mult}}{${den} \\times ${mult}} = \\frac{${pct}}{100} = ${decStr}$$`,
        trick_md: `**Pasangan Sakti ${den} ↔ ${mult}:** $${num} \\times ${mult} = ${pct} \\rightarrow ${decStr}$.`,
      });
    }

    case 'k4_persen': {
      // b% of a where b in [10,20,25,50] and a is multiple of 10 or 4
      const pcts = [10, 20, 25, 50];
      const pct = pcts[k % pcts.length];
      const step = pct === 25 ? 4 : pct === 20 ? 5 : pct === 50 ? 2 : 10;
      const mult = 2 + (Math.floor(k / 4) % 30);
      const base = step * mult;
      const ans = (pct * base) / 100;
      const swapped = k % 2 === 1;
      return makeQ({
        body_md: isShort
          ? `Berapakah $${swapped ? base : pct}\\%$ dari $${swapped ? pct : base}$? *(Tulis angkanya saja)*`
          : `Nilai dari $${swapped ? base : pct}\\%$ dari $${swapped ? pct : base}$ adalah ...`,
        options: buildOptions(ans, [ans + 2, Math.max(1, ans - 2), ans * 2], rng),
        correct_answer: ans,
        hints: [swapped ? `Tukar posisi menjadi ${pct}% dari ${base}!` : `Ubah ${pct}% menjadi pecahan sederhana.`, `Hitung ${pct}/100 × ${base}.`],
        standard_md: `$$\\frac{${swapped ? base : pct}}{100} \\times ${swapped ? pct : base} = ${ans}$$`,
        trick_md: `**Bolak-Balik Persen:** $${pct}\\%$ dari $${base} = \\frac{1}{${100 / pct}} \\times ${base} = ${ans}$.`,
      });
    }

    case 'k4_romawi': {
      const val = 11 + (k % 185); // 11..195
      const rom = toRoman(val);
      const askToRom = k % 2 === 0;
      if (askToRom) {
        return makeQ({
          question_type: 'mcq',
          body_md: `Lambang bilangan Romawi untuk angka **${val}** adalah ...`,
          options: buildOptions(rom, [toRoman(val + 1), toRoman(Math.max(1, val - 1)), toRoman(val + 10)], rng),
          correct_answer: rom,
          hints: [`Pecah ${val} menjadi ratusan, puluhan, dan satuan.`, 'Ingat I=1, V=5, X=10, L=50, C=100.'],
          standard_md: `Ubah tiap nilai tempat bilangan $${val}$ ke lambang Romawi menjadi **${rom}**.`,
          trick_md: `Pecah nilai tempat satu per satu $\\Rightarrow$ **${rom}**.`,
        });
      }
      return makeQ({
        body_md: isShort
          ? `Bilangan Romawi **${rom}** sama dengan angka ... *(Tulis angkanya saja)*`
          : `Nilai dari bilangan Romawi **${rom}** adalah ...`,
        options: buildOptions(val, [val + 2, Math.max(1, val - 2), val + 10], rng),
        correct_answer: val,
        hints: ['Simbol kecil di kiri berarti dikurang; di kanan berarti ditambah.'],
        standard_md: `Terjemahkan simbol **${rom}** per kelompok nilai tempat sehingga didapat $${val}$.`,
        trick_md: `Baca langsung per blok ratusan-puluhan-satuan $\\Rightarrow ${val}$.`,
      });
    }

    case 'k4_pembulatan': {
      const base = 10 + (k % 85);
      const unit = 1 + (Math.floor(k / 85) % 9);
      const n = base * 10 + unit;
      const ans = unit >= 5 ? (base + 1) * 10 : base * 10;
      return makeQ({
        body_md: isShort
          ? `Bulatkan bilangan $${n}$ ke **puluhan terdekat**! *(Tulis angkanya saja)*`
          : `Hasil pembulatan bilangan $${n}$ ke puluhan terdekat adalah ...`,
        options: buildOptions(ans, [unit >= 5 ? base * 10 : (base + 1) * 10, ans + 10, Math.max(10, ans - 10)], rng),
        correct_answer: ans,
        hints: [`Lihat angka satuannya (${unit}).`, 'Jika ≥ 5 bulatkan ke atas; jika < 5 bulatkan ke bawah.'],
        standard_md: `Karena digit satuan $${unit}$ ${unit >= 5 ? '\\ge 5' : '< 5'}, maka $${n}$ dibulatkan menjadi $${ans}$.`,
        trick_md: `Cek $1$ digit belakang ($${unit}$): ${unit >= 5 ? 'naik' : 'tetap'} $\\Rightarrow ${ans}$.`,
      });
    }

    case 'k4_segibanyak': {
      const polys = [
        [3, 'segitiga sama sisi'],
        [5, 'segilima beraturan'],
        [6, 'segienam beraturan'],
        [8, 'segidelapan beraturan'],
      ];
      const [n, name] = polys[k % polys.length];
      const s = 3 + (Math.floor(k / polys.length) % 25);
      const ans = n * s;
      return makeQ({
        body_md: isShort
          ? `Sebuah **${name}** memiliki panjang satu sisi $${s}\\text{ cm}$. Berapa cm kelilingnya? *(Tulis angkanya saja)*`
          : `Keliling **${name}** dengan panjang sisi $${s}\\text{ cm}$ adalah ...`,
        options: isShort ? null : buildOptions(`${ans} cm`, [`${ans + s} cm`, `${Math.max(3, ans - s)} cm`, `${s * s} cm`], rng),
        correct_answer: isShort ? ans : `${ans} cm`,
        hints: [`Semua sisi ${name} sama panjang (${n} sisi).`, `Kalikan ${n} × ${s}.`],
        standard_md: `$$K = ${n} \\times ${s} = ${ans}\\text{ cm}$$`,
        trick_md: `Segi-$${n}$ beraturan: langsung $K = ${n} \\times ${s} = ${ans}\\text{ cm}$.`,
      });
    }

    case 'k4_pengukuran': {
      const km = 2 + (k % 15);
      const mExtra = 50 * (1 + (Math.floor(k / 15) % 15));
      const ans = km * 1000 + mExtra;
      return makeQ({
        body_md: isShort
          ? `Jarak $${km}\\text{ km} + ${mExtra}\\text{ m}$ sama dengan ... meter. *(Tulis angkanya saja)*`
          : `$${km}\\text{ km} + ${mExtra}\\text{ m}$ setara dengan ...`,
        options: isShort ? null : buildOptions(`${ans} m`, [`${km * 100 + mExtra} m`, `${ans + 1000} m`, `${ans - 100} m`], rng),
        correct_answer: isShort ? ans : `${ans} m`,
        hints: ['km ke m turun 3 tangga (× 1.000).', `Hitung ${km * 1000} + ${mExtra}.`],
        standard_md: `$(${km} \\times 1.000) + ${mExtra} = ${ans}\\text{ m}$.`,
        trick_md: `**Langkah Tangga:** Turun $3$ tangga $\\rightarrow$ tambah $3$ nol menjadi $${km * 1000} + ${mExtra} = ${ans}\\text{ m}$.`,
      });
    }

    case 'k4_kuadrat': {
      const a = 1 + (k % 9);
      const n = a * 10 + 5; // 15,25..95
      const sq = n * n;
      const askRoot = k % 2 === 1;
      if (askRoot) {
        return makeQ({
          body_md: isShort
            ? `Berapakah nilai dari $\\sqrt{${sq}}$? *(Tulis angkanya saja)*`
            : `Nilai dari $\\sqrt{${sq}}$ adalah ...`,
          options: buildOptions(n, [n + 10, Math.max(5, n - 10), n + 2], rng),
          correct_answer: n,
          hints: [`Angka akhiran 25 berarti akarnya berakhiran 5.`, `Cari ${a} × ${a + 1} = ${a * (a + 1)}.`],
          standard_md: `$${n} \\times ${n} = ${sq} \\Rightarrow \\sqrt{${sq}} = ${n}$.`,
          trick_md: `**Kebalikan Akhiran 25:** $${a * (a + 1)} = ${a} \\times ${a + 1}$, lalu pasang $5 \\Rightarrow ${n}$.`,
        });
      }
      return makeQ({
        body_md: isShort
          ? `Hitung cepat nilai dari $${n}^2$! *(Tulis angkanya saja)*`
          : `Hasil dari $${n}^2$ adalah ...`,
        options: buildOptions(sq, [sq + 100, sq - 100, n * 2], rng),
        correct_answer: sq,
        hints: [`Gunakan trik kuadrat berakhiran 5: ${a} × (${a} + 1) lalu tempel 25.`],
        standard_md: `$${n} \\times ${n} = ${sq}$.`,
        trick_md: `**Trik Akhiran 5:** $(${a} \\times ${a + 1})\\;25 = ${sq}$.`,
      });
    }

    case 'k4_luaskeliling': {
      const a = 2 * (3 + (k % 15));
      const t = 4 + (Math.floor(k / 15) % 16);
      const area = (a * t) / 2;
      return makeQ({
        body_md: isShort
          ? `Segitiga memiliki alas $${a}\\text{ cm}$ dan tinggi $${t}\\text{ cm}$. Berapa $\\text{cm}^2$ luasnya? *(Tulis angkanya saja)*`
          : `Luas segitiga dengan alas $${a}\\text{ cm}$ dan tinggi $${t}\\text{ cm}$ adalah ...`,
        options: isShort ? null : buildOptions(`${area} cm²`, [`${a * t} cm²`, `${area + a} cm²`, `${Math.max(4, area - t)} cm²`], rng),
        correct_answer: isShort ? area : `${area} cm²`,
        hints: ['Luas segitiga = 1/2 × alas × tinggi.', `Ambil setengah dari ${a} (${a / 2}) lalu kalikan ${t}.`],
        standard_md: `$$L = \\frac{1}{2} \\times ${a} \\times ${t} = ${area}\\text{ cm}^2$$`,
        trick_md: `**Bagi Dua Dulu:** $\\frac{${a}}{2} \\times ${t} = ${a / 2} \\times ${t} = ${area}\\text{ cm}^2$.`,
      });
    }

    case 'k4_data': {
      const a = 12 + (k % 20);
      const b = a + 4 + (Math.floor(k / 20) % 15);
      const c = Math.max(5, a - 3 - (k % 5));
      const diff = b - c;
      return makeQ({
        body_md: isShort
          ? `Data nilai siswa kelas 4: IPA = $${a}$, Matematika = $${b}$, Bahasa = $${c}$. Berapa **selisih** antara kategori tertinggi dan terendah? *(Tulis angkanya saja)*`
          : `Dari diagram batang dengan frekuensi $${a}$, $${b}$, dan $${c}$, selisih data tertinggi dan terendah adalah ...`,
        options: buildOptions(diff, [b - a, a - c, b + c], rng),
        correct_answer: diff,
        hints: [`Cari nilai tertinggi (${b}) dan terendah (${c}).`, `Hitung ${b} - ${c}.`],
        standard_md: `Tertinggi $= ${b}$, terendah $= ${c}$, selisih $= ${b} - ${c} = ${diff}$.`,
        trick_md: `Langsung kurangkan Maksimum $-$ Minimum: $${b} - ${c} = ${diff}$.`,
      });
    }

    case 'k4_sudut': {
      if (k % 2 === 0) {
        const h = 1 + (k % 5); // 1..5 -> 30..150 deg
        const ans = h * 30;
        return makeQ({
          body_md: isShort
            ? `Berapa derajat sudut terkecil antara dua jarum jam pada pukul **0${h}.00**? *(Tulis angkanya saja)*`
            : `Besar sudut terkecil yang dibentuk jarum jam pada pukul **0${h}.00** adalah ...`,
          options: isShort ? null : buildOptions(`${ans}°`, [`${ans + 30}°`, `${Math.max(30, ans - 30)}°`, `${h * 15}°`], rng),
          correct_answer: isShort ? ans : `${ans}°`,
          hints: ['1 langkah angka pada jam = 30°.', `Kalikan ${h} × 30°.`],
          standard_md: `Jarak $${h}$ angka pada jam $= \\frac{${h}}{12} \\times 360^\\circ = ${ans}^\\circ$.`,
          trick_md: `**Trik Jam Tepat:** langsung $${h} \\times 30^\\circ = ${ans}^\\circ$.`,
        });
      }
      const s1 = 35 + (k % 50);
      const s2 = 30 + (Math.floor(k / 50) % 45);
      const s3 = 180 - s1 - s2;
      return makeQ({
        body_md: isShort
          ? `Dua sudut dalam sebuah segitiga masing-masing besarnya $${s1}^\\circ$ dan $${s2}^\\circ$. Berapa derajat besar sudut ketiganya? *(Tulis angkanya saja)*`
          : `Diketahui dua sudut segitiga adalah $${s1}^\\circ$ dan $${s2}^\\circ$. Besar sudut ketiganya adalah ...`,
        options: isShort ? null : buildOptions(`${s3}°`, [`${s3 + 10}°`, `${Math.max(5, s3 - 10)}°`, `${360 - s1 - s2}°`], rng),
        correct_answer: isShort ? s3 : `${s3}°`,
        hints: ['Jumlah ketiga sudut segitiga selalu 180°.', `Hitung 180 - (${s1} + ${s2}).`],
        standard_md: `$$180^\\circ - (${s1}^\\circ + ${s2}^\\circ) = 180^\\circ - ${s1 + s2}^\\circ = ${s3}^\\circ$$`,
        trick_md: `Langsung kurangi $180 - ${s1 + s2} = ${s3}^\\circ$.`,
      });
    }

    case 'k5_addsub_pec': {
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      let b1 = dens[k % dens.length];
      let b2 = dens[(Math.floor(k / dens.length) + 1) % dens.length];
      if (b1 === b2) b2 = b1 === 11 ? 4 : b1 + 1;
      const a1 = 1 + (Math.floor(k / 10) % (b1 - 1));
      const a2 = 1 + (Math.floor(k / 40) % (b2 - 1));
      const isAdd = k % 2 === 0;
      let n1 = a1, d1 = b1, n2 = a2, d2 = b2;
      if (!isAdd && n1 * d2 <= n2 * d1) {
        [n1, d1, n2, d2] = [n2, d2, n1, d1];
        if (n1 * d2 === n2 * d1) {
          d1 = d1 === 11 ? 7 : d1 + 1;
          n1 = d1 - 1;
        }
      }
      const rawNum = isAdd ? n1 * d2 + n2 * d1 : n1 * d2 - n2 * d1;
      const rawDen = d1 * d2;
      const ans = formatMixed(rawNum, rawDen);
      const op = isAdd ? '+' : '-';
      return makeQ({
        question_type: 'mcq',
        body_md: `Hasil paling sederhana dari $\\frac{${n1}}{${d1}} ${op} \\frac{${n2}}{${d2}}$ adalah ...`,
        options: buildOptions(ans, [formatMixed(rawNum + 1, rawDen), formatMixed(Math.max(1, rawNum - 1), rawDen), formatFrac(n1 + n2, d1 + d2)], rng),
        correct_answer: ans,
        hints: [`Kalikan silang (${n1}×${d2}) ${op} (${d1}×${n2}).`, `Penyebut sementara = ${rawDen}, lalu sederhanakan.`],
        standard_md: `Samakan penyebut dengan KPK dari $${d1}$ dan $${d2}$, hasilnya $${ans}$.`,
        trick_md: `**Kupu-Kupu:** $\\frac{(${n1}\\times ${d2}) ${op} (${d1}\\times ${n2})}{${rawDen}} = \\frac{${rawNum}}{${rawDen}} = ${ans}$.`,
      });
    }

    case 'k5_muldiv_pec': {
      const pairs = [
        [1, 3, 1, 2],
        [1, 4, 1, 3],
        [2, 5, 1, 3],
        [1, 5, 1, 4],
        [2, 5, 1, 2],
        [1, 4, 2, 3],
      ];
      const [p1, q1, p2, q2] = pairs[k % pairs.length];
      const remNum = (q1 - p1) * (q2 - p2);
      const remDen = q1 * q2;
      const g = gcd(remNum, remDen);
      const rn = remNum / g;
      const rd = remDen / g;
      const mult = 2 + (Math.floor(k / pairs.length) % 40);
      const sisa = rn * mult;
      const initial = rd * mult;
      return makeQ({
        body_md: isShort
          ? `Tangki air mula-mula penuh. Pagi terpakai $\\frac{${p1}}{${q1}}$, siang terpakai $\\frac{${p2}}{${q2}}$ dari **sisanya**. Jika tersisa $${sisa}\\text{ liter}$, kapasitas penuhnya adalah ... liter. *(Tulis angkanya saja)*`
          : `Uang Ani terpakai $\\frac{${p1}}{${q1}}$ lalu $\\frac{${p2}}{${q2}}$ dari **sisanya**. Sisa akhir ${formatRp(sisa * 1000)}. Uang mula-mula adalah ...`,
        options: isShort ? null : buildOptions(formatRp(initial * 1000), [formatRp((initial + rd) * 1000), formatRp(Math.max(10000, (initial - rd) * 1000)), formatRp(sisa * 2000)], rng),
        correct_answer: isShort ? initial : formatRp(initial * 1000),
        hints: [`Sisa berantai = (1 - ${p1}/${q1}) × (1 - ${p2}/${q2}) = ${rn}/${rd}.`],
        standard_md: `Dengan Bar Model, $\\frac{${rn}}{${rd}}$ bagian bernilai $${sisa}$, sehingga total awal $= ${initial}$.`,
        trick_md: `**Complement Multiplication:** $\\frac{${rn}}{${rd}} \\times \\text{Awal} = ${sisa} \\Rightarrow \\text{Awal} = ${initial}$.`,
      });
    }

    case 'k5_persen': {
      const pct = [15, 20, 25, 30, 35, 40][k % 6];
      const base = 20000 + 10000 * (Math.floor(k / 6) % 25);
      const disc = (pct * base) / 100;
      const pay = base - disc;
      return makeQ({
        body_md: isShort
          ? `Harga baju ${formatRp(base)} mendapat diskon $${pct}\\%$. Berapa rupiah harga setelah diskon? *(Tulis angkanya saja tanpa titik)*`
          : `Sebuah tas seharga ${formatRp(base)} didiskon $${pct}\\%$. Harga bayarnya adalah ...`,
        options: isShort ? null : buildOptions(formatRp(pay), [formatRp(disc), formatRp(pay + 5000), formatRp(Math.max(5000, pay - 5000))], rng),
        correct_answer: isShort ? pay : formatRp(pay),
        hints: [`Hitung ${pct}% × ${formatRp(base)} = ${formatRp(disc)}, lalu kurangkan.`],
        standard_md: `Diskon $= ${formatRp(disc)} \\Rightarrow \\text{Bayar} = ${formatRp(pay)}$.`,
        trick_md: `Langsung kalikan $${100 - pct}\\%$: $${(100 - pct) / 100} \\times ${base} = ${formatRp(pay)}$.`,
      });
    }

    case 'k5_addsub_des': {
      const comp = 15 + (k % 75);
      const partner = 100 - comp;
      const mid = 120 + (Math.floor(k / 75) % 400);
      const a = (100 + comp) / 100;
      const c = (100 + partner) / 100;
      const b = mid / 100;
      const total = Math.round((a + b + c) * 100);
      const fmtC = (v) => (v / 100).toFixed(2).replace('.', ',');
      return makeQ({
        question_type: 'mcq',
        body_md: `Hitung cepat $${fmtC(100 + comp)} + ${fmtC(mid)} + ${fmtC(100 + partner)}$!`,
        options: buildOptions(fmtC(total), [fmtC(total + 10), fmtC(total - 10), fmtC(total + 100)], rng),
        correct_answer: fmtC(total),
        hints: [`Pasangkan desimal yang belakang komanya berjumlah 1,00 (${fmtC(100 + comp)} dan ${fmtC(100 + partner)}).`],
        standard_md: `Jumlahkan urut kiri ke kanan dengan koma sejajar $\\Rightarrow ${fmtC(total)}$.`,
        trick_md: `**Pelengkap Desimal:** $(${fmtC(100 + comp)} + ${fmtC(100 + partner)}) = 3{,}00$, lalu $+ ${fmtC(mid)} = ${fmtC(total)}$.`,
      });
    }

    case 'k5_muldiv_des': {
      const d = 2 + (k % 8);
      const q = 3 + (Math.floor(k / 8) % 25);
      const prod = d * q;
      const aStr = (prod / 10).toFixed(1).replace('.', ',');
      const bStr = (d / 10).toFixed(1).replace('.', ',');
      return makeQ({
        body_md: isShort
          ? `Hasil pembagian $${aStr} \\div ${bStr}$ adalah ... *(Tulis angkanya saja)*`
          : `Hasil dari $${aStr} \\div ${bStr}$ adalah ...`,
        options: buildOptions(q, [q * 10, q + 2, Math.max(1, q - 2)], rng),
        correct_answer: q,
        hints: ['Geser koma ke kanan 1 langkah pada kedua bilangan.', `Hitung ${prod} ÷ ${d}.`],
        standard_md: `Ubah menjadi pecahan persepuluhan: $\\frac{${prod}}{10} \\div \\frac{${d}}{10} = \\frac{${prod}}{${d}} = ${q}$.`,
        trick_md: `**Geser Koma Sama:** $${aStr} \\div ${bStr} = ${prod} \\div ${d} = ${q}$.`,
      });
    }

    case 'k5_pangkat3': {
      const n = 11 + (k % 38); // 11..48
      const cube = n * n * n;
      const askRoot = k % 2 === 0;
      if (askRoot) {
        return makeQ({
          body_md: isShort
            ? `Berapakah nilai $\\sqrt[3]{${cube}}$? *(Tulis angkanya saja)*`
            : `Sebuah kubus memiliki volume $${cube}\\text{ cm}^3$. Panjang rusuknya adalah ...`,
          options: isShort ? null : buildOptions(`${n} cm`, [`${n + 2} cm`, `${Math.max(2, n - 2)} cm`, `${n + 10} cm`], rng),
          correct_answer: isShort ? n : `${n} cm`,
          hints: [`Tutup 3 digit paling kanan (${String(cube).slice(-3)}).`, `Lihat digit terakhir (${cube % 10}) untuk menentukan satuannya.`],
          standard_md: `Dengan faktorisasi prima diperoleh $\\sqrt[3]{${cube}} = ${n}$.`,
          trick_md: `**Trik Tutup 3 Digit:** angka depan $\\ge ${Math.floor(n / 10)}^3$, ekor ${cube % 10} $\\rightarrow ${n % 10}$, jadi $${n}$.`,
        });
      }
      return makeQ({
        body_md: isShort
          ? `Hitung nilai dari $${n}^3$! *(Tulis angkanya saja)*`
          : `Volume kubus dengan panjang rusuk $${n}\\text{ cm}$ adalah ...`,
        options: isShort ? null : buildOptions(`${cube} cm³`, [`${cube + 100} cm³`, `${n * n} cm³`, `${cube - 100} cm³`], rng),
        correct_answer: isShort ? cube : `${cube} cm³`,
        hints: [`Volume kubus = s × s × s = ${n} × ${n} × ${n}.`],
        standard_md: `$$V = ${n}^3 = ${n} \\times ${n} \\times ${n} = ${cube}$$`,
        trick_md: `Hitung $${n}^2 = ${n * n}$ terlebih dahulu lalu kalikan $${n}$ menjadi $${cube}$.`,
      });
    }

    case 'k5_pengukuran': {
      const qDebit = 5 + (k % 20); // liter/menit
      const mins = 4 + (Math.floor(k / 20) % 25);
      const vol = qDebit * mins;
      return makeQ({
        body_md: isShort
          ? `Sebuah keran memiliki debit $${qDebit}\\text{ liter/menit}$ mengalir selama $${mins}\\text{ menit}$. Berapa liter air yang tertampung? *(Tulis angkanya saja)*`
          : `Air mengalir dengan debit $${qDebit}\\text{ liter/menit}$ selama $${mins}\\text{ menit}$. Volume air yang mengalir adalah ...`,
        options: isShort ? null : buildOptions(`${vol} liter`, [`${vol + qDebit} liter`, `${Math.max(5, vol - mins)} liter`, `${qDebit + mins} liter`], rng),
        correct_answer: isShort ? vol : `${vol} liter`,
        hints: ['Volume = Debit × Waktu.', `Hitung ${qDebit} × ${mins}.`],
        standard_md: `$$V = Q \\times t = ${qDebit} \\times ${mins} = ${vol}\\text{ liter}$$`,
        trick_md: `Kalikan langsung $Q \\times t = ${qDebit} \\times ${mins} = ${vol}\\text{ liter}$.`,
      });
    }

    case 'k5_geo2d': {
      if (k % 2 === 0) {
        const a = 6 + (k % 20);
        const b = a + 4 + (Math.floor(k / 20) % 14);
        const t = 2 * (3 + (k % 10));
        const ans = ((a + b) / 2) * t;
        return makeQ({
          body_md: isShort
            ? `Sebuah trapesium memiliki dua sisi sejajar $${a}\\text{ cm}$ dan $${b}\\text{ cm}$ serta tinggi $${t}\\text{ cm}$. Berapa $\\text{cm}^2$ luasnya? *(Tulis angkanya saja)*`
            : `Luas trapesium dengan sisi sejajar $${a}\\text{ cm}$ dan $${b}\\text{ cm}$ serta tinggi $${t}\\text{ cm}$ adalah ...`,
          options: isShort ? null : buildOptions(`${ans} cm²`, [`${(a + b) * t} cm²`, `${ans + t} cm²`, `${Math.max(10, ans - t)} cm²`], rng),
          correct_answer: isShort ? ans : `${ans} cm²`,
          hints: [`Luas trapesium = (a + b) / 2 × t.`, `Ambil setengah dari tinggi (${t / 2}) atau rata-rata (a + b)/2.`],
          standard_md: `$$L = \\frac{${a} + ${b}}{2} \\times ${t} = ${ans}\\text{ cm}^2$$`,
          trick_md: `**Rata-Rata Sisi Sejajar:** $(${a} + ${b}) \\times \\frac{${t}}{2} = ${a + b} \\times ${t / 2} = ${ans}\\text{ cm}^2$.`,
        });
      }
      const d1 = 2 * (3 + (k % 12));
      const d2 = 5 + (Math.floor(k / 12) % 18);
      const ans = (d1 * d2) / 2;
      return makeQ({
        body_md: isShort
          ? `Layang-layang memiliki panjang diagonal $${d1}\\text{ cm}$ dan $${d2}\\text{ cm}$. Berapa $\\text{cm}^2$ luasnya? *(Tulis angkanya saja)*`
          : `Luas belah ketupat dengan panjang diagonal $${d1}\\text{ cm}$ dan $${d2}\\text{ cm}$ adalah ...`,
        options: isShort ? null : buildOptions(`${ans} cm²`, [`${d1 * d2} cm²`, `${ans + d2} cm²`, `${Math.max(5, ans - d2)} cm²`], rng),
        correct_answer: isShort ? ans : `${ans} cm²`,
        hints: ['Luas = 1/2 × d1 × d2.', `Bagi 2 diagonal genap (${d1} ÷ 2 = ${d1 / 2}).`],
        standard_md: `$$L = \\frac{1}{2} \\times ${d1} \\times ${d2} = ${ans}\\text{ cm}^2$$`,
        trick_md: `Ambil setengah dari $${d1}$ ($${d1 / 2}$) $\\times ${d2} = ${ans}\\text{ cm}^2$.`,
      });
    }

    case 'k5_rasio': {
      const r1 = 2 + (k % 5);
      let r2 = r1 + 1 + (Math.floor(k / 5) % 4);
      while (gcd(r1, r2) !== 1) r2 += 1;
      const unit = 3 + (Math.floor(k / 20) % 25);
      const sum = (r1 + r2) * unit;
      const askVal = r2 * unit;
      return makeQ({
        body_md: isShort
          ? `Perbandingan kelereng Andi dan Budi adalah $${r1} : ${r2}$. Jika **jumlah** kelereng mereka $${sum}$ butir, berapa butir kelereng Budi? *(Tulis angkanya saja)*`
          : `Perbandingan siswa laki-laki dan perempuan adalah $${r1} : ${r2}$. Jika total siswa $${sum}$ orang, banyak siswa perempuan adalah ...`,
        options: isShort ? null : buildOptions(`${askVal} orang`, [`${r1 * unit} orang`, `${askVal + unit} orang`, `${Math.max(2, askVal - unit)} orang`], rng),
        correct_answer: isShort ? askVal : `${askVal} orang`,
        hints: [`Jumlah rasio = ${r1} + ${r2} = ${r1 + r2}.`, `Hitung (${r2} / ${r1 + r2}) × ${sum}.`],
        standard_md: `$1$ bagian $= ${sum} \\div ${r1 + r2} = ${unit} \\Rightarrow ${r2} \\times ${unit} = ${askVal}$.`,
        trick_md: `**Ditanya / Diketahui × Nilai:** $\\frac{${r2}}{${r1 + r2}} \\times ${sum} = ${askVal}$.`,
      });
    }

    case 'k5_denah': {
      const scaleKm = 1 + (k % 15);
      const scaleDen = scaleKm * 100000;
      const mapCm = 2 + (Math.floor(k / 15) % 18);
      const realKm = mapCm * scaleKm;
      return makeQ({
        body_md: isShort
          ? `Sebuah peta berskala $1 : ${scaleDen.toLocaleString('id-ID').replace(/,/g, '.')}$. Jika jarak dua kota pada peta $${mapCm}\\text{ cm}$, berapa **km** jarak sebenarnya? *(Tulis angkanya saja)*`
          : `Jarak dua kota di peta berskala $1 : ${scaleDen.toLocaleString('id-ID').replace(/,/g, '.')}$ adalah $${mapCm}\\text{ cm}$. Jarak sebenarnya adalah ...`,
        options: isShort ? null : buildOptions(`${realKm} km`, [`${realKm * 10} km`, `${realKm + scaleKm} km`, `${Math.max(2, realKm - scaleKm)} km`], rng),
        correct_answer: isShort ? realKm : `${realKm} km`,
        hints: ['1 km = 100.000 cm (hilangkan 5 nol).', `1 cm di peta = ${scaleKm} km.`],
        standard_md: `$${mapCm} \\times ${scaleDen} = ${realKm * 100000}\\text{ cm} = ${realKm}\\text{ km}$.`,
        trick_md: `**Trik Hilangkan 5 Nol:** $1\\text{ cm} = ${scaleKm}\\text{ km} \\Rightarrow ${mapCm} \\times ${scaleKm} = ${realKm}\\text{ km}$.`,
      });
    }

    case 'k5_geo3d': {
      const p = 5 + (k % 15);
      const l = 3 + (Math.floor(k / 15) % 8);
      const t = 4 + (Math.floor(k / 120) % 10);
      const vol = p * l * t;
      const askHeight = k % 2 === 1;
      if (askHeight) {
        return makeQ({
          body_md: isShort
            ? `Sebuah balok bervolume $${vol}\\text{ cm}^3$ memiliki panjang $${p}\\text{ cm}$ dan lebar $${l}\\text{ cm}$. Berapa cm tinggi balok tersebut? *(Tulis angkanya saja)*`
            : `Tinggi balok dengan volume $${vol}\\text{ cm}^3$, panjang $${p}\\text{ cm}$, dan lebar $${l}\\text{ cm}$ adalah ...`,
          options: isShort ? null : buildOptions(`${t} cm`, [`${t + 2} cm`, `${Math.max(1, t - 2)} cm`, `${p + l} cm`], rng),
          correct_answer: isShort ? t : `${t} cm`,
          hints: [`t = V / (p × l).`, `Hitung ${vol} / (${p * l}).`],
          standard_md: `$$t = \\frac{${vol}}{${p} \\times ${l}} = \\frac{${vol}}{${p * l}} = ${t}\\text{ cm}$$`,
          trick_md: `Bagi beruntun: $${vol} \\div ${p} = ${l * t}$, lalu $\\div ${l} = ${t}\\text{ cm}$.`,
        });
      }
      return makeQ({
        body_md: isShort
          ? `Sebuah balok berukuran $${p}\\text{ cm} \\times ${l}\\text{ cm} \\times ${t}\\text{ cm}$. Berapa $\\text{cm}^3$ volumenya? *(Tulis angkanya saja)*`
          : `Volume balok dengan ukuran $${p}\\text{ cm} \\times ${l}\\text{ cm} \\times ${t}\\text{ cm}$ adalah ...`,
        options: isShort ? null : buildOptions(`${vol} cm³`, [`${vol + p} cm³`, `${2 * (p * l + p * t + l * t)} cm³`, `${Math.max(10, vol - l)} cm³`], rng),
        correct_answer: isShort ? vol : `${vol} cm³`,
        hints: ['V = p × l × t.'],
        standard_md: `$$V = ${p} \\times ${l} \\times ${t} = ${vol}\\text{ cm}^3$$`,
        trick_md: `Pasangkan perkalian yang paling bulat dahulu sehingga didapat $${vol}\\text{ cm}^3$.`,
      });
    }

    case 'k5_jaring': {
      const pairs = [
        ['1, 2, 3, 4 berderet mendatar (dengan 5 di atas 2 dan 6 di bawah 2)', '1', '3'],
        ['1, 2, 3, 4 berderet mendatar (dengan 5 di atas 2 dan 6 di bawah 2)', '2', '4'],
        ['1, 2, 3, 4 berderet mendatar (dengan 5 di atas 2 dan 6 di bawah 2)', '5', '6'],
        ['A, B, C, D berderet lurus (dengan E di atas A dan F di bawah D)', 'A', 'C'],
        ['A, B, C, D berderet lurus (dengan E di atas A dan F di bawah D)', 'B', 'D'],
      ];
      const [desc, side, opp] = pairs[k % pairs.length];
      const pool = side >= '1' && side <= '6' ? ['1', '2', '3', '4', '5', '6'] : ['A', 'B', 'C', 'D', 'E', 'F'];
      const wrong = pool.filter((x) => x !== side && x !== opp);
      return makeQ({
        question_type: 'mcq',
        body_md: `Pada jaring-jaring kubus dengan pola ${desc}, sisi yang akan **berhadapan** dengan sisi **${side}** saat dilipat menjadi kubus adalah ...`,
        options: buildOptions(opp, wrong, rng),
        correct_answer: opp,
        hints: ['Gunakan aturan lompat 1 petak pada baris yang lurus.'],
        standard_md: `Saat jaring-jaring dilipat membentuk kubus, sisi **${side}** tepat berhadapan dengan sisi **${opp}**.`,
        trick_md: `**Lompat 1 Petak:** Dalam deretan segaris, sisi terpisah $1$ petak pasti berhadapan $\\Rightarrow$ **${opp}**.`,
      });
    }

    case 'k5_data': {
      const base = 20 + (k % 30);
      const d1 = base;
      const d2 = base + 5 + (k % 8);
      const d3 = base + 12 + (Math.floor(k / 8) % 10);
      const d4 = base + 3;
      const d5 = base + 8;
      // Pick d5 so sum divisible by 5
      const sum4 = d1 + d2 + d3 + d4;
      const rem = sum4 % 5;
      const d5Clean = base + ((5 - rem) % 5);
      const avg = (sum4 + d5Clean) / 5;
      return makeQ({
        body_md: isShort
          ? `Data penjualan buku selama 5 hari: $${d1}, ${d2}, ${d3}, ${d4}, ${d5Clean}$. Berapa **rata-rata** penjualan per hari? *(Tulis angkanya saja)*`
          : `Rata-rata dari lima data berikut: $${d1}, ${d2}, ${d3}, ${d4}, ${d5Clean}$ adalah ...`,
        options: buildOptions(avg, [avg + 1, avg - 1, avg + 2], rng),
        correct_answer: avg,
        hints: ['Jumlahkan seluruh 5 data lalu bagi dengan 5.'],
        standard_md: `$$\\bar{x} = \\frac{${d1}+${d2}+${d3}+${d4}+${d5Clean}}{5} = \\frac{${sum4 + d5Clean}}{5} = ${avg}$$`,
        trick_md: `Gunakan patokan $${base}$, jumlahkan selisihnya ($${sum4 + d5Clean - 5 * base}$) bagi $5$ lalu tambah ke $${base} \\Rightarrow ${avg}$.`,
      });
    }

    case 'k6_sifat': {
      const a = 12 + (k % 35);
      const b = 17 + (Math.floor(k / 35) % 65);
      const c = 100 - b;
      const ans = a * 100;
      return makeQ({
        body_md: isShort
          ? `Hitung cepat $(${a} \\times ${b}) + (${a} \\times ${c})$! *(Tulis angkanya saja)*`
          : `Hasil dari $(${a} \\times ${b}) + (${a} \\times ${c})$ adalah ...`,
        options: buildOptions(ans, [ans + 100, Math.max(100, ans - 100), ans + a], rng),
        correct_answer: ans,
        hints: [`Faktorkan bilangan kembar ${a}.`, `Hitung ${a} × (${b} + ${c}).`],
        standard_md: `$${a * b} + ${a * c} = ${ans}$.`,
        trick_md: `**Distributif:** $${a} \\times (${b} + ${c}) = ${a} \\times 100 = ${ans}$.`,
      });
    }

    case 'k6_konversi': {
      const map = [
        ['3/4', '75%', '0,75'],
        ['3/5', '60%', '0,6'],
        ['4/5', '80%', '0,8'],
        ['1/8', '12,5%', '0,125'],
        ['3/8', '37,5%', '0,375'],
        ['5/8', '62,5%', '0,625'],
        ['7/8', '87,5%', '0,875'],
        ['7/20', '35%', '0,35'],
        ['9/25', '36%', '0,36'],
      ];
      const [frac, pct, dec] = map[k % map.length];
      const pctTex = pct.replace('%', '\\%');
      const toPct = Math.floor(k / map.length) % 2 === 0;
      return makeQ({
        question_type: 'mcq',
        body_md: toPct
          ? `Bentuk **persen** dari bilangan $${frac}$ adalah ...`
          : `Bentuk **desimal** dari $${pctTex}$ adalah ...`,
        options: toPct
          ? buildOptions(pct, ['25%', '45%', '55%', '90%', '15%'].filter((x) => x !== pct), rng)
          : buildOptions(dec, ['0,25', '0,45', '0,55', '0,85', '0,15'].filter((x) => x !== dec), rng),
        correct_answer: toPct ? pct : dec,
        hints: [toPct ? 'Kalikan pecahan dengan 100%.' : 'Persen berarti dibagi 100 (geser koma 2 ke kiri).'],
        standard_md: toPct ? `$${frac} \\times 100\\% = ${pctTex}$` : `$${pctTex} = \\frac{${pct.replace('%', '')}}{100} = ${dec}$`,
        trick_md: `Konversi kilat $\\frac{a}{b} \\leftrightarrow \\% \\leftrightarrow \\text{desimal}$: **${toPct ? pct : dec}**.`,
      });
    }

    case 'k6_op_pec': {
      const pcts = [
        ['25%', 4],
        ['50%', 2],
        ['20%', 5],
        ['75%', 4],
      ];
      const [pctStr, d] = pcts[k % pcts.length];
      const pctTex = pctStr.replace('%', '\\%');
      const mult = 2 + (Math.floor(k / pcts.length) % 30);
      const val = d * mult;
      const num = pctStr === '75%' ? 3 : 1;
      const ans = num * mult;
      return makeQ({
        body_md: isShort
          ? `Hitung hasil dari $${pctTex} \\times ${val}$! *(Tulis angkanya saja)*`
          : `Hasil dari $${pctTex} \\times ${val}$ adalah ...`,
        options: buildOptions(ans, [ans + 2, Math.max(1, ans - 2), val - ans], rng),
        correct_answer: ans,
        hints: [`Ubah ${pctStr} menjadi pecahan ${num}/${d}.`, `Coret ${val} ÷ ${d} = ${mult}.`],
        standard_md: `$$\\frac{${pctStr.replace('%', '')}}{100} \\times ${val} = ${ans}$$`,
        trick_md: `**Ubah ke Pecahan Dasar:** $${pctTex} = \\frac{${num}}{${d}} \\Rightarrow \\frac{${num}}{${d}} \\times ${val} = ${ans}$.`,
      });
    }

    case 'k6_op_des': {
      const isQuarter = k % 2 === 0;
      const mult = 4 * (2 + (k % 25));
      const dec = isQuarter ? '0,25' : '0,5';
      const isDiv = Math.floor(k / 2) % 2 === 1;
      const ans = isDiv ? (isQuarter ? mult * 4 : mult * 2) : isQuarter ? mult / 4 : mult / 2;
      const op = isDiv ? '\\div' : '\\times';
      return makeQ({
        body_md: isShort
          ? `Hitung cepat $${mult} ${op} ${dec}$! *(Tulis angkanya saja)*`
          : `Hasil dari $${mult} ${op} ${dec}$ adalah ...`,
        options: buildOptions(ans, [ans + 4, Math.max(2, ans - 4), ans * 2], rng),
        correct_answer: ans,
        hints: [isQuarter ? '0,25 = 1/4.' : '0,5 = 1/2.', isDiv ? 'Membagi dengan pecahan berarti mengali kebalikannya!' : 'Kalikan dengan pecahan dasarnya.'],
        standard_md: `Ubah $${dec}$ ke pecahan: $${mult} ${op} \\frac{1}{${isQuarter ? 4 : 2}} = ${ans}$.`,
        trick_md: `**Trik 0,25 & 0,5:** ${isDiv ? 'Kali' : 'Bagi'} $${mult}$ dengan $${isQuarter ? 4 : 2}$ langsung menghasilkan $${ans}$.`,
      });
    }

    case 'k6_negatif': {
      const mode = k % 3;
      if (mode === 0) {
        const a = -(10 + (k % 35));
        const b = 5 + (Math.floor(k / 35) % 30);
        const ans = a - -b; // a + b
        return makeQ({
          body_md: isShort
            ? `Hitung nilai dari $${a} - (-${b})$! *(Tulis angkanya saja)*`
            : `Hasil dari $${a} - (-${b})$ adalah ...`,
          options: buildOptions(ans, [a - b, -ans, ans + 2], rng),
          correct_answer: ans,
          hints: ['Dua tanda minus berdekatan -(-) berubah menjadi +.', `Hitung ${a} + ${b}.`],
          standard_md: `$$${a} - (-${b}) = ${a} + ${b} = ${ans}$$`,
          trick_md: `**Tanda Kembar:** $-(-${b}) = +${b}$, lalu selisihkan angka besar-kecil mengikuti tanda terbesar $\\Rightarrow ${ans}$.`,
        });
      }
      if (mode === 1) {
        const a = -(2 + (k % 12));
        const b = -(3 + (Math.floor(k / 12) % 12));
        const ans = a * b;
        return makeQ({
          body_md: isShort
            ? `Hasil dari $(${a}) \\times (${b})$ adalah ... *(Tulis angkanya saja)*`
            : `Hasil perkalian $(${a}) \\times (${b})$ adalah ...`,
          options: buildOptions(ans, [-ans, a + b, ans + 2], rng),
          correct_answer: ans,
          hints: ['Negatif × Negatif = Positif.'],
          standard_md: `Karena keduanya bertanda negatif, $(${a}) \\times (${b}) = +${ans}$.`,
          trick_md: `**Tanda Sama = Positif:** langsung kalikan angkanya $\\Rightarrow ${ans}$.`,
        });
      }
      const start = -12 + (k % 10);
      const drop = 4 + (Math.floor(k / 10) % 15);
      const ans = start - drop;
      return makeQ({
        body_md: isShort
          ? `Suhu di puncak gunung mula-mula $${start}^\\circ\\text{C}$. Pada malam hari suhu turun $${drop}^\\circ\\text{C}$. Berapa $^\\circ\\text{C}$ suhunya sekarang? *(Tulis angkanya saja)*`
          : `Suhu awal $${start}^\\circ\\text{C}$ turun sebesar $${drop}^\\circ\\text{C}$. Suhu akhir menjadi ...`,
        options: isShort ? null : buildOptions(`${ans}°C`, [`${start + drop}°C`, `${-ans}°C`, `${ans - 2}°C`], rng),
        correct_answer: isShort ? ans : `${ans}°C`,
        hints: ['Turun berarti dikurangi.'],
        standard_md: `$$${start} - ${drop} = ${ans}^\\circ\\text{C}$$`,
        trick_md: `Mulai di $${start}$ lalu geser ke kiri $${drop}$ langkah menjadi $${ans}^\\circ\\text{C}$.`,
      });
    }

    case 'k6_campuran': {
      const total = 30 + (k % 20);
      const right = 18 + (Math.floor(k / 20) % 10);
      const wrong = 2 + (Math.floor(k / 200) % 7);
      const blank = total - right - wrong;
      const score = right * 4 - wrong * 1;
      return makeQ({
        body_md: isShort
          ? `Dalam tes $${total}$ soal (benar $+4$, salah $-1$, kosong $0$), seorang siswa menjawab benar $${right}$ soal dan salah $${wrong}$ soal. Berapa total skornya? *(Tulis angkanya saja)*`
          : `Dari $${total}$ soal ujian (benar $+4$, salah $-1$, tidak dijawab $0$), Dani benar $${right}$ soal dan tidak menjawab $${blank}$ soal. Total skor Dani adalah ...`,
        options: isShort ? null : buildOptions(score, [right * 4, score + wrong, score - 4], rng),
        correct_answer: score,
        hints: [`Jumlah soal salah = ${total} - ${right} - ${blank} = ${wrong}.`, `Hitung (${right} × 4) - (${wrong} × 1).`],
        standard_md: `Skor $= (${right} \\times 4) + (${wrong} \\times (-1)) + (${blank} \\times 0) = ${right * 4} - ${wrong} = ${score}$.`,
        trick_md: `**Skor Cepat:** abaikan yang kosong, langsung $4B - S = 4(${right}) - ${wrong} = ${score}$.`,
      });
    }

    case 'k6_bangun': {
      const n = 3 + (k % 6); // 3..8
      const isPrisma = Math.floor(k / 6) % 2 === 0;
      const askType = Math.floor(k / 12) % 3; // 0: sisi, 1: rusuk, 2: titik sudut
      const label = askType === 0 ? 'sisi' : askType === 1 ? 'rusuk' : 'titik sudut';
      const ans = isPrisma
        ? askType === 0
          ? n + 2
          : askType === 1
          ? 3 * n
          : 2 * n
        : askType === 0
        ? n + 1
        : askType === 1
        ? 2 * n
        : n + 1;
      return makeQ({
        body_md: isShort
          ? `Berapakah banyak **${label}** pada bangun **${isPrisma ? 'prisma' : 'limas'} segi-${n}**? *(Tulis angkanya saja)*`
          : `Banyak **${label}** pada **${isPrisma ? 'prisma' : 'limas'} segi-${n}** adalah ...`,
        options: buildOptions(ans, [ans + 1, Math.max(2, ans - 1), ans + 2], rng),
        correct_answer: ans,
        hints: [isPrisma ? `Prisma segi-n: Sisi = n+2, Rusuk = 3n, Sudut = 2n.` : `Limas segi-n: Sisi = n+1, Rusuk = 2n, Sudut = n+1.`],
        standard_md: `${isPrisma ? 'Prisma' : 'Limas'} segi-$${n}$ memiliki $${ans}$ buah ${label}.`,
        trick_md: isPrisma
          ? `**Rumus Prisma ($n=${n}$):** Sisi $= n+2$, Rusuk $= 3n$, Sudut $= 2n \\Rightarrow ${ans}$.`
          : `**Rumus Limas ($n=${n}$):** Sisi $= n+1$, Rusuk $= 2n$, Sudut $= n+1 \\Rightarrow ${ans}$.`,
      });
    }

    case 'k6_luaskeliling': {
      const pMax = 10 + (k % 25);
      const lMax = 6 + (Math.floor(k / 25) % 18);
      const ans = 2 * (pMax + lMax);
      return makeQ({
        body_md: isShort
          ? `Sebuah bangun berbentuk huruf L (tanpa lubang cekung) memiliki lebar mendatar terluar $${pMax}\\text{ cm}$ dan tinggi tegak terluar $${lMax}\\text{ cm}$. Berapa cm **keliling** seluruh bangun tersebut? *(Tulis angkanya saja)*`
          : `Keliling bangun berbentuk huruf L dengan sisi terluar mendatar $${pMax}\\text{ cm}$ dan tegak $${lMax}\\text{ cm}$ adalah ...`,
        options: isShort ? null : buildOptions(`${ans} cm`, [`${pMax * lMax} cm`, `${pMax + lMax} cm`, `${ans + 4} cm`], rng),
        correct_answer: isShort ? ans : `${ans} cm`,
        hints: ['Geser sisi-sisi tangga keluar membentuk persegi panjang utuh.', `Hitung 2 × (${pMax} + ${lMax}).`],
        standard_md: `Dengan menjumlahkan seluruh segmen tepi luar diperoleh keliling $= 2(${pMax} + ${lMax}) = ${ans}\\text{ cm}$.`,
        trick_md: `**Trik Pembungkus L-Shape:** Keliling $= 2(${pMax} + ${lMax}) = ${ans}\\text{ cm}$.`,
      });
    }

    case 'k6_lingkaran': {
      const mult = 1 + (k % 10);
      const r = 7 * mult;
      const askArea = Math.floor(k / 10) % 2 === 0;
      const ans = askArea ? 154 * mult * mult : 44 * mult;
      return makeQ({
        body_md: isShort
          ? `Sebuah lingkaran memiliki jari-jari $${r}\\text{ cm}$ ($\\pi = \\frac{22}{7}$). Berapa ${askArea ? '$\\text{cm}^2$ luasnya' : 'cm kelilingnya'}? *(Tulis angkanya saja)*`
          : `${askArea ? 'Luas' : 'Keliling'} lingkaran dengan jari-jari $${r}\\text{ cm}$ ($\\pi = \\frac{22}{7}$) adalah ...`,
        options: isShort ? null : buildOptions(`${ans} ${askArea ? 'cm²' : 'cm'}`, [`${ans + 22} ${askArea ? 'cm²' : 'cm'}`, `${askArea ? 44 * mult : 154 * mult} ${askArea ? 'cm²' : 'cm'}`, `${Math.max(14, ans - 22)} ${askArea ? 'cm²' : 'cm'}`], rng),
        correct_answer: isShort ? ans : `${ans} ${askArea ? 'cm²' : 'cm'}`,
        hints: [askArea ? 'L = π × r².' : 'K = 2 × π × r.', `Jari-jari = ${mult} × 7 cm.`],
        standard_md: askArea ? `$$L = \\frac{22}{7} \\times ${r}^2 = ${ans}\\text{ cm}^2$$` : `$$K = 2 \\times \\frac{22}{7} \\times ${r} = ${ans}\\text{ cm}$$`,
        trick_md: askArea
          ? `**Patokan $r=7 \\to 154$:** karena $r = ${mult} \\times 7$, maka $L = ${mult}^2 \\times 154 = ${ans}\\text{ cm}^2$.`
          : `**Patokan $r=7 \\to 44$:** karena $r = ${mult} \\times 7$, maka $K = ${mult} \\times 44 = ${ans}\\text{ cm}$.`,
      });
    }

    case 'k6_vol_lp': {
      const mult = 1 + (k % 5);
      const r = 7 * mult;
      const h = 4 + (Math.floor(k / 5) % 20);
      const isCone = Math.floor(k / 100) % 2 === 1;
      const heightClean = isCone ? 3 * (2 + (Math.floor(k / 5) % 8)) : h;
      const baseArea = 154 * mult * mult;
      const vol = isCone ? (baseArea * heightClean) / 3 : baseArea * heightClean;
      return makeQ({
        body_md: isShort
          ? `Sebuah **${isCone ? 'kerucut' : 'tabung'}** berjari-jari $${r}\\text{ cm}$ dan tinggi $${heightClean}\\text{ cm}$ ($\\pi = \\frac{22}{7}$). Berapa $\\text{cm}^3$ volumenya? *(Tulis angkanya saja)*`
          : `Volume **${isCone ? 'kerucut' : 'tabung'}** dengan jari-jari $${r}\\text{ cm}$ dan tinggi $${heightClean}\\text{ cm}$ ($\\pi = \\frac{22}{7}$) adalah ...`,
        options: isShort ? null : buildOptions(`${vol} cm³`, [`${isCone ? vol * 3 : Math.round(vol / 3)} cm³`, `${vol + 154} cm³`, `${Math.max(100, vol - 154)} cm³`], rng),
        correct_answer: isShort ? vol : `${vol} cm³`,
        hints: [`Luas alas lingkaran = ${baseArea} cm².`, isCone ? 'Jangan lupa faktor 1/3 untuk kerucut!' : 'Volume tabung = Luas alas × tinggi.'],
        standard_md: isCone
          ? `$$V = \\frac{1}{3} \\times \\frac{22}{7} \\times ${r}^2 \\times ${heightClean} = ${vol}\\text{ cm}^3$$`
          : `$$V = \\frac{22}{7} \\times ${r}^2 \\times ${heightClean} = ${vol}\\text{ cm}^3$$`,
        trick_md: `Alas $r = ${mult} \\times 7$ langsung bernilai $${baseArea}\\text{ cm}^2$, kalikan tinggi${isCone ? ' lalu bagi $3$' : ''} $= ${vol}\\text{ cm}^3$.`,
      });
    }

    case 'k6_koordinat': {
      const x1 = -6 + (k % 5);
      const x2 = x1 + 3 + (Math.floor(k / 5) % 6);
      const y1 = -5 + (Math.floor(k / 30) % 5);
      const y2 = y1 + 3 + (Math.floor(k / 150) % 5);
      const ans = `(${x2}, ${y2})`;
      return makeQ({
        question_type: 'mcq',
        body_md: `Diketahui tiga titik sudut persegi panjang $ABCD$ adalah $A(${x1}, ${y1})$, $B(${x2}, ${y1})$, dan $C(${x1}, ${y2})$. Koordinat titik sudut keempat $D$ adalah ...`,
        options: buildOptions(ans, [`(${x1}, ${y2})`, `(${x2}, ${y1})`, `(${x2 + 1}, ${y2 - 1})`], rng),
        correct_answer: ans,
        hints: ['Setiap nilai x dan y pada persegi panjang sejajar sumbu harus muncul tepat 2 kali.'],
        standard_md: `Absis $x$ yang baru muncul 1 kali adalah $${x2}$ dan ordinat $y$ yang baru muncul 1 kali adalah $${y2}$, sehingga $D = ${ans}$.`,
        trick_md: `**Trik Pasangan Kembar:** Cari $x$ tunggal ($${x2}$) dan $y$ tunggal ($${y2}$) $\\Rightarrow ${ans}$.`,
      });
    }

    case 'k6_data1': {
      const total = 40 * (1 + (k % 15)); // multiple of 40
      const pctOther1 = 15 + (k % 15);
      const pctOther2 = 20 + (Math.floor(k / 15) % 10);
      const pctRightAngle = 25;
      const pctRest = 100 - pctRightAngle - pctOther1 - pctOther2;
      const ans = (pctRightAngle * total) / 100;
      return makeQ({
        body_md: isShort
          ? `Dari $${total}$ siswa pada diagram lingkaran, hobi Musik $= ${pctOther1}\\%$, Olahraga $= ${pctOther2}\\%$, Membaca $= ${pctRest}\\%$, dan Menggambar ditandai sudut **siku-siku**. Berapa banyak siswa yang hobi Menggambar? *(Tulis angkanya saja)*`
          : `Diagram lingkaran dari $${total}$ siswa menunjukkan kategori Menggambar memiliki tanda sudut **siku-siku**. Banyak siswa kategori Menggambar adalah ...`,
        options: isShort ? null : buildOptions(`${ans} siswa`, [`${ans + 10} siswa`, `${(pctOther1 * total) / 100} siswa`, `${Math.max(4, ans - 5)} siswa`], rng),
        correct_answer: isShort ? ans : `${ans} siswa`,
        hints: ['Sudut siku-siku pada diagram lingkaran = 90° = 25% = 1/4 lingkaran.'],
        standard_md: `$$\\frac{90^\\circ}{360^\\circ} \\times ${total} = ${ans}\\text{ siswa}$$`,
        trick_md: `**Trik Siku-Siku Lingkaran:** Sudut siku-siku langsung berarti $\\frac{1}{4}$ dari total $= ${total} \\div 4 = ${ans}$.`,
      });
    }

    case 'k6_data2': {
      const minV = 50 + (k % 20);
      const mid = minV + 5 + (Math.floor(k / 20) % 10);
      const maxV = mid + 6 + (Math.floor(k / 200) % 15);
      const data = [mid, maxV, minV, mid + 2, mid];
      const askType = k % 3; // 0: median, 1: modus, 2: jangkauan
      const ans = askType === 0 ? mid : askType === 1 ? mid : maxV - minV;
      const label = askType === 0 ? 'median (nilai tengah)' : askType === 1 ? 'modus' : 'jangkauan (range)';
      return makeQ({
        body_md: isShort
          ? `Diketahui nilai ulangan: $${data.join(', ')}$. Berapakah **${label}** data tersebut? *(Tulis angkanya saja)*`
          : `Nilai ulangan: $${data.join(', ')}$. Tentukan **${label}** data tersebut!`,
        options: buildOptions(ans, [ans + 2, Math.max(1, ans - 2), mid + 2], rng),
        correct_answer: ans,
        hints: [askType === 0 ? 'Urutkan data dari terkecil ke terbesar dahulu!' : askType === 1 ? 'Cari angka yang muncul paling sering.' : 'Jangkauan = Nilai Terbesar - Nilai Terkecil.'],
        standard_md: `Data terurut: $${minV}, ${mid}, ${mid}, ${mid + 2}, ${maxV}$. Jadi ${label}nya adalah $${ans}$.`,
        trick_md:
          askType === 0
            ? `Urutkan $5$ data, nilai ke-$3$ langsung median $= ${ans}$.`
            : askType === 1
            ? `Angka $${mid}$ muncul $2$ kali (terbanyak) $\\Rightarrow ${ans}$.`
            : `Maks $-$ Min $= ${maxV} - ${minV} = ${ans}$.`,
      });
    }

    default:
      throw new Error(`Unknown SD topic kind: ${topic.kind}`);
  }
}

function generateSdVariantsForGrade(grade, rng) {
  const gradeTopics = SD_TOPICS.filter((t) => t.grade === grade);
  if (!gradeTopics.length) {
    throw new Error(`No SD topics found for grade ${grade}`);
  }

  // Distribute exactly 1,000 variants evenly across all topics in this grade
  const baseCount = Math.floor(1000 / gradeTopics.length);
  let remainder = 1000 % gradeTopics.length;

  const variants = [];
  for (const topic of gradeTopics) {
    const quota = baseCount + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;

    let idx = 0;
    let produced = 0;
    while (produced < quota) {
      const q = generateOneVariant(topic, idx, rng);
      idx += 1;

      if (q.question_type === 'mcq' && (!q.options || !q.options.includes(q.correct_answer))) {
        throw new Error(`SD Grade ${grade} Topic ${topic.id} MCQ invalid answer ${q.correct_answer}`);
      }
      variants.push(q);
      produced += 1;
    }
  }

  return variants;
}

function buildBaseSdQuestions(rng) {
  // 1 flagship question per SD topic (60 flagship SD questions in seed.sql)
  return SD_TOPICS.map((topic) => generateOneVariant(topic, 0, rng));
}

const SD_MATERIALS = [];
for (let i = 0; i < SD_TOPICS.length; i++) {
  const topic = SD_TOPICS[i];
  const rawTopic = RAW_SD_TOPICS[i];
  const trickInfo = { trick: rawTopic.trick, condition: rawTopic.condition };
  SD_MATERIALS.push(
    ...getConceptMaterialsForTopic(topic, (idx, rng) => generateOneVariant(topic, idx, rng), trickInfo)
  );
  SD_MATERIALS.push({
    topic_id: topic.id,
    type: 'trick',
    order_index: 1,
    title: `Trik Cepat: ${topic.title}`,
    content_md: rawTopic.trick,
    trick_condition: rawTopic.condition,
  });
}

module.exports = {
  SD_TOPICS,
  SD_MATERIALS,
  generateSdVariantsForGrade,
  buildBaseSdQuestions,
  generateOneVariant,
};
