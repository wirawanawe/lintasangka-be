/**
 * Materi Paham Konsep SMA Kelas 10 - 12 (22 Topik x 3 Modul = 66 Modul Konsep)
 */

const SMA_K10_K12_CONCEPTS = {
  // ======================== KELAS 10 SMA (7 Topik) ========================
  'sma10-eksponen-logaritma': [
    {
      title: 'Eksponen Pecahan, Persamaan Eksponen & Definisi Logaritma',
      content_md: String.raw`Pada fungsi eksponen $f(x) = a^x$ ($a > 0, a \neq 1$), pangkat diperluas ke bilangan rasional: $a^{\frac{m}{n}} = \sqrt[n]{a^m}$.
Sementara **Logaritma** adalah **invers (kebalikan)** dari perpangkatan:

$$a^c = b \iff \log_a b = c \qquad (\text{dibaca: logaritma } b \text{ berbasis } a)$$

**Syarat Numerus & Basis Logaritma (Wajib Dipenuhi!):**
- Basis $a > 0$ dan $a \neq 1$.
- Numerus $b > 0$ (tidak boleh nol atau negatif di bilangan real).`,
    },
    {
      title: 'Sifat-Sifat Logaritma & Metode Menyelesaikan Persamaan Eksponen',
      content_md: String.raw`Tujuh sifat dasar logaritma yang wajib dikuasai:
1. $\log_a 1 = 0$ dan $\log_a a = 1$
2. $\log_a(x \cdot y) = \log_a x + \log_a y$ &nbsp;|&nbsp; $\log_a\left(\frac{x}{y}\right) = \log_a x - \log_a y$
3. **Turunkan pangkat:** $\log_a(x^n) = n \cdot \log_a x$ &nbsp;|&nbsp; $\log_{a^m}(b^n) = \frac{n}{m}\log_a b$
4. **Ubah basis & aturan rantai:** $\log_a b = \frac{\log_c b}{\log_c a}$ &nbsp;|&nbsp; $\log_a b \cdot \log_b c = \log_a c$
5. **Eksponen berlogaritma:** $a^{\log_a b} = b$

**Contoh Soal 1:** Tentukan nilai $x$ yang memenuhi persamaan $3^{2x - 1} = 27\sqrt{3}$.
1. Samakan seluruh basis menjadi $3$: $27 = 3^3$ dan $\sqrt{3} = 3^{\frac{1}{2}}$.
2. Ruas kanan menjadi $3^{3 + \frac{1}{2}} = 3^{\frac{7}{2}}$.
3. Karena basis sudah sama ($> 0, \neq 1$), samakan pangkatnya:
   $$2x - 1 = \frac{7}{2} \implies 2x = \frac{9}{2} \implies \mathbf{x = \frac{9}{4}}$$`,
    },
    {
      title: 'Pertumbuhan Eksponensial, Persamaan Logaritma & Kesalahan Numerus',
      content_md: String.raw`Fungsi eksponen memodelkan pertumbuhan majemuk $P(t) = P_0(1 + r)^t$ dan peluruhan radioaktif $M(t) = M_0(\frac{1}{2})^{t/T_{1/2}}$. Pada persamaan logaritma $\log_a f(x) = \log_a g(x)$, setelah mendapat $x$, **wajib uji syarat numerus $f(x) > 0$ dan $g(x) > 0$**!

**Contoh Soal 2:** Hitunglah nilai dari $\log_2 12 + \log_2 6 - \log_2 9$.
1. Gabungkan penjumlahan menjadi perkalian dan pengurangan menjadi pembagian (basis sama-sama $2$):
   $$\log_2 \left(\frac{12 \times 6}{9}\right) = \log_2 \left(\frac{72}{9}\right) = \log_2 8 = \log_2(2^3) = \mathbf{3}$$

> **Kesalahan yang Sering Terjadi:** Mengira $\log_a(x + y) = \log_a x + \log_a y$ atau $\frac{\log_a x}{\log_a y} = \log_a(x - y)$! Sifat penjumlahan logaritma berlaku untuk **perkalian di dalam numerus**, bukan penjumlahan di dalam numerus. Selain itu, lupa menolak akar persamaan logaritma yang membuat numerus $\le 0$.

**Rangkuman Inti:**
- $a^c = b \iff \log_a b = c$, dengan syarat mutlak $a > 0, a \neq 1,$ dan $b > 0$.
- Perkalian di dalam logaritma = penjumlahan logaritma; pembagian = pengurangan.`,
    },
  ],

  'sma10-barisan-dan-deret': [
    {
      title: 'Barisan & Deret Aritmetika (b Tetap) vs Geometri (r Tetap)',
      content_md: String.raw`| Aspek | Aritmetika (Selisih/Beda Tetap $b$) | Geometri (Rasio/Pengali Tetap $r$) |
| :--- | :--- | :--- |
| **Definisi Beda / Rasio** | $b = U_n - U_{n-1}$ | $r = \frac{U_n}{U_{n-1}}$ |
| **Rumus Suku ke-$n$ ($U_n$)** | $U_n = a + (n - 1)b$ | $U_n = a \cdot r^{n-1}$ |
| **Jumlah $n$ Suku ($S_n$)** | $S_n = \frac{n}{2}(a + U_n) = \frac{n}{2}[2a + (n - 1)b]$ | $S_n = \frac{a(r^n - 1)}{r - 1}\;(r > 1)$ atau $\frac{a(1 - r^n)}{1 - r}\;(r < 1)$ |
| **Suku Tengah ($n$ ganjil)** | $U_t = \frac{U_1 + U_n}{2}$ | $U_t = \sqrt{U_1 \cdot U_n}$ |`,
    },
    {
      title: 'Deret Geometri Tak Hingga Konvergen & Hubungan Un dengan Sn',
      content_md: String.raw`Jika suatu deret geometri mempunyai rasio di antara $-1$ dan $1$ (**$|r| < 1$** atau $-1 < r < 1$), suku-sukunya mengecil menuju nol sehingga jumlah sampai tak hingganya **konvergen**:
$$S_\infty = \frac{a}{1 - r}$$
Sementara pada barisan apa pun, jika rumus $S_n$ diketahui, suku ke-$n$ dicari lewat: **$U_n = S_n - S_{n-1}$** (untuk $n \ge 2$, dan $U_1 = S_1$).

**Contoh Soal 1:** Diketahui barisan aritmetika dengan $U_3 = 11$ dan $U_7 = 23$. Tentukan jumlah $10$ suku pertamanya ($S_{10}$)!
1. Cari beda $b$ dari selisih indeks: $(7 - 3)b = 23 - 11 \Rightarrow 4b = 12 \Rightarrow b = 3$.
2. Cari suku pertama $a$: $U_3 = a + 2b = 11 \Rightarrow a + 6 = 11 \Rightarrow a = 5$.
3. Hitung $S_{10}$:
   $$S_{10} = \frac{10}{2}[2(5) + (10 - 1)(3)] = 5[10 + 27] = 5 \times 37 = \mathbf{185}$$`,
    },
    {
      title: 'Aplikasi Bola Memantul & Kesalahan Rasio Tak Hingga Divergen',
      content_md: String.raw`Pada soal **bola jatuh bebas dari ketinggian $h_0$** dan memantul berulang dengan rasio ketinggian $r = \frac{p}{q}$ ($0 < r < 1$), total panjang lintasan hingga berhenti melewati jalur turun pertama $h_0$, lalu setiap pantulan naik-turun terjadi **$2$ kali**:
$$L_{\text{total}} = h_0 + 2 \cdot S_{\infty\text{ pantulan}} = h_0 \cdot \frac{q + p}{q - p}$$

**Contoh Soal 2:** Sebuah deret geometri memiliki $a = 12$ dan $S_\infty = 18$. Tentukan nilai rasionya ($r$)!
1. Gunakan $S_\infty = \frac{a}{1 - r}$: $18 = \frac{12}{1 - r} \implies 1 - r = \frac{12}{18} = \frac{2}{3}$.
2. Maka $r = 1 - \frac{2}{3} = \mathbf{\frac{1}{3}}$ (memenuhi syarat $|r| < 1$).

> **Kesalahan yang Sering Terjadi:** Memakai rumus $S_\infty = \frac{a}{1 - r}$ saat $|r| \ge 1$ (padahal deret divergen/tak terhingga!) serta pada soal panjang lintasan bola lupa mengalikan **$2$** untuk lintasan naik-turun setelah pantulan pertama.

**Rangkuman Inti:**
- Aritmetika $\rightarrow$ selisih tetap ($b$); Geometri $\rightarrow$ rasio pengali tetap ($r$).
- Deret geometri tak hingga hanya konvergen bila $-1 < r < 1$.`,
    },
  ],

  'sma10-vektor': [
    {
      title: 'Konsep Vektor (Besaran & Arah), Notasi Komponen & Panjang Vektor',
      content_md: String.raw`**Vektor** adalah besaran yang memiliki **nilai (panjang/magnitudo)** dan **arah** (digambarkan panah dari titik pangkal ke titik ujung).
- Vektor posisi dari $A(x_1, y_1)$ ke $B(x_2, y_2)$: $\vec{AB} = \vec{b} - \vec{a} = \binom{x_2 - x_1}{y_2 - y_1}$.
- Pada $\mathbb{R}^3$: $\vec{v} = x\hat{i} + y\hat{j} + z\hat{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$.
- **Panjang (Modulus) Vektor:** $|\vec{v}| = \sqrt{x^2 + y^2 + z^2}$.
- **Vektor Satuan ($\hat{u}$):** Vektor searah $\vec{v}$ dengan panjang $1$: $\hat{u} = \frac{\vec{v}}{|\vec{v}|}$.`,
    },
    {
      title: 'Operasi Aljabar Vektor, Dot Product (a · b) & Sudut Antarvektor',
      content_md: String.raw`Penjumlahan, pengurangan, dan perkalian skalar dilakukan langsung **komponen demi komponen**. Sedangkan **Perkalian Titik (Dot Product)** menghasilkan bilangan skalar:

$$\vec{a} \cdot \vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2 = |\vec{a}|\,|\vec{b}| \cos\theta$$

**Implikasi Penting Dot Product:**
- Dua vektor saling **tegak lurus (ortogonal)** jika dan hanya jika **$\vec{a} \cdot \vec{b} = 0$** (karena $\cos 90^\circ = 0$).
- Dua vektor **sejajar / kolinear** jika $\vec{a} = k \cdot \vec{b}$ untuk suatu skalar $k$.

**Contoh Soal 1:** Diketahui $\vec{u} = \begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix}$ dan $\vec{v} = \begin{pmatrix} 4 \\ 3 \\ m \end{pmatrix}$. Jika $\vec{u} \perp \vec{v}$, tentukan nilai $m$ dan panjang vektor $\vec{u}$!
1. Panjang $|\vec{u}| = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = \sqrt{9} = \mathbf{3}$.
2. Syarat tegak lurus: $\vec{u} \cdot \vec{v} = 0 \implies (2)(4) + (-1)(3) + (2)(m) = 0$.
3. Hitung: $8 - 3 + 2m = 0 \Rightarrow 2m = -5 \implies \mathbf{m = -\frac{5}{2}}$.`,
    },
    {
      title: 'Perbandingan Segmen Garis & Proyeksi Ortogonal Vektor',
      content_md: String.raw`1. **Pembagian Ruas Garis:** Jika titik $P$ membagi $AB$ dengan perbandingan $AP : PB = m : n$, maka vektor posisinya:
   $$\vec{p} = \frac{n\vec{a} + m\vec{b}}{m + n}$$ *(perhatikan: $m$ dikali $\vec{b}$ dan $n$ dikali $\vec{a}$, bersilangan!)*
2. **Proyeksi Skalar Ortogonal $\vec{a}$ pada $\vec{b}$:** $p = \frac{\vec{a} \cdot \vec{b}}{|\vec{b}|}$ &nbsp;|&nbsp; **Vektor Proyeksi:** $\vec{c} = \left(\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\right)\vec{b}$.

**Contoh Soal 2:** Diketahui $|\vec{a}| = 4$, $|\vec{b}| = 5$, dan sudut antara $\vec{a}$ dan $\vec{b}$ adalah $60^\circ$. Hitunglah nilai $\vec{a} \cdot \vec{b}$ dan $|\vec{a} + \vec{b}|$!
1. $\vec{a} \cdot \vec{b} = 4 \cdot 5 \cdot \cos 60^\circ = 20 \cdot \frac{1}{2} = \mathbf{10}$.
2. $|\vec{a} + \vec{b}|^2 = |\vec{a}|^2 + |\vec{b}|^2 + 2(\vec{a} \cdot \vec{b}) = 16 + 25 + 2(10) = 61 \implies |\vec{a} + \vec{b}| = \mathbf{\sqrt{61}}$.

> **Kesalahan yang Sering Terjadi:** Pada rumus titik bagi $\vec{p} = \frac{n\vec{a} + m\vec{b}}{m + n}$, siswa mengalikan $m\vec{a} + n\vec{b}$ tidak menyilang, serta keliru menuliskan penyebut proyeksi $\vec{a}$ **pada** $\vec{b}$ sebagai $|\vec{a}|$ (penyebut wajib selalu panjang **vektor landasannya**, yaitu $|\vec{b}|$!).

**Rangkuman Inti:**
- $\vec{AB} = \vec{b} - \vec{a}$ (ujung dikurangi pangkal).
- Tegak lurus $\iff \vec{a} \cdot \vec{b} = 0$; panjang $\vec{a}+\vec{b}$ memakai aturan kosinus $+\,2\vec{a}\cdot\vec{b}$.`,
    },
  ],

  'sma10-trigonometri-dasar': [
    {
      title: 'Enam Perbandingan Trigonometri pada Segitiga Siku-Siku (De-Mi-Sa-Mi-De-Sa)',
      content_md: String.raw`Pada segitiga siku-siku dengan sudut lancip $\theta$, sisi **Depan ($\text{de}$)** adalah sisi di hadapan $\theta$, **Samping ($\text{sa}$)** adalah sisi penyiku di sebelah $\theta$, dan **Miring ($\text{mi}$)** adalah hipotenusa terpanjang:

$$\sin\theta = \frac{\text{de}}{\text{mi}} \qquad \cos\theta = \frac{\text{sa}}{\text{mi}} \qquad \tan\theta = \frac{\text{de}}{\text{sa}} = \frac{\sin\theta}{\cos\theta}$$

Kebalikannya adalah:
$$\csc\theta = \frac{1}{\sin\theta} = \frac{\text{mi}}{\text{de}} \qquad \sec\theta = \frac{1}{\cos\theta} = \frac{\text{mi}}{\text{sa}} \qquad \cot\theta = \frac{1}{\tan\theta} = \frac{\text{sa}}{\text{de}}$$

Identitas dasar Pythagoras: **$\sin^2\theta + \cos^2\theta = 1$**.`,
    },
    {
      title: 'Sudut Istimewa (0°–90°), Ukuran Radian & Aturan Kuadran',
      content_md: String.raw`Konversi sudut: **$180^\circ = \pi\text{ radian}$**. Nilai eksak sudut istimewa:

| Sudut $\theta$ | $0^\circ$ ($0$) | $30^\circ$ ($\frac{\pi}{6}$) | $45^\circ$ ($\frac{\pi}{4}$) | $60^\circ$ ($\frac{\pi}{3}$) | $90^\circ$ ($\frac{\pi}{2}$) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $\sin\theta$ | $0$ | $\frac{1}{2}$ | $\frac{1}{2}\sqrt{2}$ | $\frac{1}{2}\sqrt{3}$ | $1$ |
| $\cos\theta$ | $1$ | $\frac{1}{2}\sqrt{3}$ | $\frac{1}{2}\sqrt{2}$ | $\frac{1}{2}$ | $0$ |
| $\tan\theta$ | $0$ | $\frac{1}{3}\sqrt{3}$ | $1$ | $\sqrt{3}$ | Tak terdefinisi |

**Tanda Kuadran (Semua SinTanCos / ASTC):** Kuadran I semua ($+$); Kuadran II hanya $\sin,\csc$ ($+$); Kuadran III hanya $\tan,\cot$ ($+$); Kuadran IV hanya $\cos,\sec$ ($+$).

**Contoh Soal 1:** Diketahui $\sin\alpha = \frac{5}{13}$ dengan $\alpha$ di Kuadran II. Tentukan nilai $\cos\alpha$ dan $\tan\alpha$!
1. Dari $\sin\alpha = \frac{\text{de}}{\text{mi}} = \frac{5}{13}$, hitung samping dengan Pythagoras: $\text{sa} = \sqrt{13^2 - 5^2} = 12$.
2. Karena $\alpha$ di Kuadran II, $\cos\alpha$ dan $\tan\alpha$ bertanda **negatif**:
   $$\cos\alpha = \mathbf{-\frac{12}{13}} \qquad \text{dan} \qquad \tan\alpha = \mathbf{-\frac{5}{12}}$$`,
    },
    {
      title: 'Sudut Elevasi/Depresi & Kesalahan Menukar Sisi Depan-Samping',
      content_md: String.raw`**Sudut elevasi** adalah sudut pandang mendongak ke atas dari garis mendatar mata, sedangkan **sudut depresi** adalah sudut menunduk ke bawah dari garis mendatar.

**Contoh Soal 2:** Seorang pengamat berdiri sejauh $20\sqrt{3}\text{ m}$ dari kaki sebuah menara dan melihat puncaknya dengan sudut elevasi $30^\circ$. Jika tinggi mata pengamat diabaikan, berapakah tinggi menara tersebut?
1. Tinggi menara berada di **depan** sudut $30^\circ$, dan jarak datar $20\sqrt{3}\text{ m}$ berada di **samping** sudut $30^\circ \rightarrow$ gunakan **$\tan$**:
   $$\tan 30^\circ = \frac{t}{20\sqrt{3}} \implies \frac{1}{\sqrt{3}} = \frac{t}{20\sqrt{3}} \implies t = \frac{20\sqrt{3}}{\sqrt{3}} = \mathbf{20\text{ m}}$$

> **Kesalahan yang Sering Terjadi:** Selalu menganggap sisi mendatar adalah *samping* ($\cos$) padahal sisi depan/samping ditentukan relatif oleh **letak sudut yang dipakai**! Selain itu, melupakan tanda negatif saat sudut berada di Kuadran II, III, atau IV.

**Rangkuman Inti:**
- Ingat jembatan keledai: **$\sin = \text{De/Mi}$, $\cos = \text{Sa/Mi}$, $\tan = \text{De/Sa}$**.
- Pastikan satuan derajat ($^\circ$) vs radian ($\pi\text{ rad} = 180^\circ$) dan cek kuadran sudutnya.`,
    },
  ],

  'sma10-spltv': [
    {
      title: 'Struktur SPLTV & Pertidaksamaan Linear Dua Variabel (Daerah Himpunan Penyelesaian)',
      content_md: String.raw`Materi ini terdiri dari dua bagian terintegrasi:
1. **Sistem Persamaan Linear Tiga Variabel (SPLTV):** Tiga persamaan linear dengan tiga variabel ($x, y, z$) yang secara geometris merepresentasikan perpotongan tiga bidang di ruang $3\text{D}$:
   $$\begin{cases} a_1 x + b_1 y + c_1 z = d_1 \\ a_2 x + b_2 y + c_2 z = d_2 \\ a_3 x + b_3 y + c_3 z = d_3 \end{cases}$$
2. **Sistem Pertidaksamaan Linear Dua Variabel (SPtLDV / Program Linear Dasar):** Mengubah syarat ketaksamaan ($ax + by \le c$ atau $\ge c$) menjadi **Daerah Himpunan Penyelesaian (DHP)** berbatas garis penuh ($\le, \ge$) atau garis putus-putus ($<, >$).`,
    },
    {
      title: 'Strategi Eliminasi Bertahap SPLTV (3 Variabel → 2 → 1)',
      content_md: String.raw`Aturan terpenting menyelesaikan SPLTV agar tidak berputar-putar: **pilih SATU variabel yang paling mudah dieliminasi dan buang variabel YANG SAMA tersebut dua kali**!
1. Eliminasi variabel target (misalnya $z$) dari Persamaan (1) & (2) $\rightarrow$ menghasilkan Persamaan (4) dalam $(x, y)$.
2. Eliminasi variabel **yang sama ($z$ lagi)** dari Persamaan (1) & (3) atau (2) & (3) $\rightarrow$ menghasilkan Persamaan (5) dalam $(x, y)$.
3. Selesaikan Persamaan (4) & (5) seperti SPLDV biasa untuk mendapat $x$ dan $y$, lalu substitusi balik untuk $z$.

**Contoh Soal 1:** Tentukan nilai $x + y + z$ dari $\begin{cases} x + y + z = 6 \quad (1) \\ 2x - y + z = 3 \quad (2) \\ x + 2y - z = 2 \quad (3) \end{cases}$.
1. Eliminasi $z$ dari $(1) + (3)$: $2x + 3y = 8 \dots (4)$.
2. Eliminasi $z$ dari $(2) + (3)$: $3x + y = 5 \dots (5)$.
3. Dari $(5)$, $y = 5 - 3x$; substitusi ke $(4)$: $2x + 3(5 - 3x) = 8 \Rightarrow -7x = -7 \Rightarrow \mathbf{x = 1}$.
4. Diperoleh $y = 5 - 3(1) = \mathbf{2}$, dan dari $(1)$: $1 + 2 + z = 6 \Rightarrow \mathbf{z = 3}$. (Nilai $x+y+z=6$).`,
    },
    {
      title: 'Menentukan Daerah Arsiran Uji Titik & Kesalahan Mengubah Target Eliminasi',
      content_md: String.raw`Untuk menentukan arsiran DHP pertidaksamaan $ax + by \le c$, gambar garis $ax + by = c$ lewat titik potong sumbu-$X$ ($y=0$) dan sumbu-$Y$ ($x=0$), lalu lakukan **uji titik sembarang** (paling mudah titik $(0, 0)$ jika garis tidak lewat asal). Jika $(0,0)$ membuat pertidaksamaan **benar**, maka DHP berada di sisi yang memuat $(0,0)$.

**Contoh Soal 2:** Untuk kondisi sistem dengan $x \ge 0,\; y \ge 0,\; 2x + y \le 8$, di kuadran berapakah DHP berada dan apakah titik $(3, 3)$ termasuk di dalamnya?
1. Syarat $x \ge 0, y \ge 0$ membatasi DHP di **Kuadran I**.
2. Uji titik $(3, 3)$ ke $2x + y \le 8$: $2(3) + 3 = 9 \not\le 8$, jadi $(3, 3)$ **bukan** bagian DHP.

> **Kesalahan yang Sering Terjadi:** Saat menyelesaikan SPLTV, pada langkah pertama siswa mengeliminasi $z$, lalu pada pasangan kedua mengeliminasi $x$! Akibatnya sistem tidak pernah turun menjadi SPLDV. Wajib eliminasi **variabel yang sama persis** pada dua pasang persamaan berbeda.

**Rangkuman Inti:**
- SPLTV: eliminasi variabel yang sama $2\times$ hingga tersisa SPLDV $(x, y)$.
- SPtLDV: uji titik $(0,0)$ jauh lebih aman daripada menghafal aturan tanda $< \to$ kiri, yang bisa gagal saat koefisien $x$ negatif.`,
    },
  ],

  'sma10-fungsi-kuadrat': [
    {
      title: 'Tiga Bentuk Fungsi Kuadrat & Peran Koefisien (a, b, c serta D)',
      content_md: String.raw`Di SMA kelas 10, fungsi kuadrat $f(x) = ax^2 + bx + c$ ($a \neq 0$) dipelajari secara analitik dalam tiga bentuk penulisan:

1. **Bentuk Umum:** $f(x) = ax^2 + bx + c$ (memotong sumbu-$Y$ di $(0, c)$).
2. **Bentuk Titik Puncak (Vertex Form):** $f(x) = a(x - x_p)^2 + y_p$, langsung terlihat titik baliknya di $(x_p, y_p)$.
3. **Bentuk Pembuat Nol (Akar):** $f(x) = a(x - x_1)(x - x_2)$, memotong sumbu-$X$ di $(x_1, 0)$ dan $(x_2, 0)$.

**Pengaruh Diskriminan ($D = b^2 - 4ac$) terhadap Posisi Grafik:**
- $D > 0$: memotong sumbu-$X$ di $2$ titik berbeda.
- $D = 0$: menyinggung sumbu-$X$ tepat di $1$ titik (puncaknya di sumbu-$X$).
- $D < 0$: **tidak menyentuh sumbu-$X$** (**Definit Positif** jika $a>0, D<0$ — grafik melayang di atas sumbu-$X$; **Definit Negatif** jika $a<0, D<0$).`,
    },
    {
      title: 'Menyusun Persamaan Fungsi Kuadrat & Pertidaksamaan Kuadrat',
      content_md: String.raw`Pilih bentuk rumus yang paling sesuai dengan informasi grafik yang diketahui:
- Diketahui **titik puncak $(x_p, y_p)$ dan $1$ titik lain**: gunakan $y = a(x - x_p)^2 + y_p$.
- Diketahui **dua titik potong sumbu-$X$ $(x_1, 0), (x_2, 0)$ dan $1$ titik lain**: gunakan $y = a(x - x_1)(x - x_2)$.
- Diketahui **$3$ titik sembarang**: substitusi ke $y = ax^2 + bx + c$ dan selesaikan SPLTV.

**Contoh Soal 1:** Tentukan persamaan fungsi kuadrat yang grafiknya mempunyai titik puncak $(2, -3)$ dan melalui titik $(4, 5)$!
1. Gunakan *Vertex Form*: $y = a(x - 2)^2 - 3$.
2. Substitusi titik $(4, 5)$ untuk mencari $a$: $5 = a(4 - 2)^2 - 3 \Rightarrow 8 = 4a \Rightarrow a = 2$.
3. Jabarkan: $y = 2(x^2 - 4x + 4) - 3 = \mathbf{2x^2 - 8x + 5}$.`,
    },
    {
      title: 'Optimasi Kuadrat Kontekstual & Kesalahan Syarat Definit Positif',
      content_md: String.raw`Aplikasi fungsi kuadrat paling sering berupa **nilai maksimum/minimum** (luas kandang maksimum untuk keliling tetap, tinggi maksimum lemparan peluru, atau keuntungan maksimum $L(x)$).

**Contoh Soal 2:** Tinggi sebuah roket mainan setelah $t$ detik dirumuskan oleh $h(t) = -5t^2 + 30t + 2$. Pada detik ke berapa roket mencapai tinggi maksimum dan berapa tingginya?
1. Waktu puncak: $t_p = -\frac{b}{2a} = -\frac{30}{2(-5)} = \mathbf{3\text{ detik}}$.
2. Tinggi maksimum: $h(3) = -5(3)^2 + 30(3) + 2 = -45 + 90 + 2 = \mathbf{47\text{ meter}}$.

> **Kesalahan yang Sering Terjadi:** Saat mencari nilai koefisien agar $f(x)$ **selalu positif (definit positif)**, siswa mengira syarat diskriminannya $D > 0$! Padahal grafik yang melayang seluruhnya di atas sumbu-$X$ berarti **tidak memiliki akar real**, sehingga syaratnya wajib **$a > 0$ dan $D < 0$**.

**Rangkuman Inti:**
- Puncak diketahui $\to$ pakai $a(x - x_p)^2 + y_p$; akar sumbu-$X$ diketahui $\to$ pakai $a(x - x_1)(x - x_2)$.
- Definit positif: $a > 0$ dan $D < 0$; Definit negatif: $a < 0$ dan $D < 0$.`,
    },
  ],

  'sma10-statistika-peluang-majemuk': [
    {
      title: 'Ukuran Pemusatan & Penyebaran Data Berkelompok (Histogram / Tabel Kelas)',
      content_md: String.raw`Pada data berkelompok berinterval kelas $[L, U]$ dengan panjang kelas $p = (\text{tepi atas} - \text{tepi bawah})$:

1. **Mean Data Berkelompok:** $\bar{x} = \frac{\sum f_i x_i}{\sum f_i}$, dengan $x_i$ adalah nilai tengah kelas.
2. **Median ($Q_2$) & Kuartil ($Q_k$):**
   $$Q_k = T_b + \left(\frac{\frac{k}{4}N - f_{kk}}{f_q}\right) \cdot p \qquad (k = 1, 2, 3)$$
3. **Modus Data Berkelompok:**
   $$M_o = T_b + \left(\frac{d_1}{d_1 + d_2}\right) \cdot p$$
   dengan $d_1 = f_{\text{mo}} - f_{\text{sebelum}}$ dan $d_2 = f_{\text{mo}} - f_{\text{sesudah}}$.
4. **Ragam (Varians, $s^2$) & Simpangan Baku ($s$):** $s^2 = \frac{\sum f_i (x_i - \bar{x})^2}{\sum f_i}$ dan $s = \sqrt{s^2}$.`,
    },
    {
      title: 'Peluang Kejadian Majemuk: Saling Lepas, Saling Bebas & Peluang Bersyarat',
      content_md: String.raw`Hubungan peluang dua kejadian $A$ dan $B$ dalam satu ruang sampel:
- **Aturan Penjumlahan Umum:** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ (jika **saling lepas**, $P(A \cap B) = 0$).
- **Saling Bebas (Independen):** Kejadian $A$ tidak memengaruhi peluang $B \iff \mathbf{P(A \cap B) = P(A) \cdot P(B)}$.
- **Peluang Bersyarat $P(A \mid B)$** (peluang $A$ terjadi dengan syarat $B$ sudah terjadi):
  $$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$

**Contoh Soal 1:** Sebuah kelas beranggotakan $40$ siswa: $25$ siswa suka Matematika, $20$ siswa suka Bahasa Inggris, dan $10$ siswa menyukai keduanya. Jika dipilih $1$ siswa secara acak, berapakah peluang siswa tersebut menyukai Matematika **atau** Bahasa Inggris?
1. Peluang irisan $P(M \cap E) = \frac{10}{40}$.
2. Gunakan aturan penjumlahan:
   $$P(M \cup E) = \frac{25}{40} + \frac{20}{40} - \frac{10}{40} = \frac{35}{40} = \mathbf{\frac{7}{8}}$$`,
    },
    {
      title: 'Menghitung Simpangan & Kesalahan Membedakan Saling Lepas vs Saling Bebas',
      content_md: String.raw`Jika seluruh nilai data diubah oleh transformasi linear $y_i = ax_i + b$:
- **Ukuran Pemusatan (Mean, Median, Modus)** ikut dikali $a$ dan ditambah $b$: $\bar{y} = a\bar{x} + b$.
- **Ukuran Penyebaran (Jangkauan, Simpangan Baku)** hanya dipengaruhi perkalian $|a|$ (**tidak berubah** jika hanya ditambah/dikurangi $b$!): $s_y = |a|s_x$.

**Contoh Soal 2:** Dari setumpuk kotak berisi $4$ bola merah dan $6$ bola putih, diambil $2$ bola satu per satu **tanpa pengembalian**. Berapakah peluang bola pertama merah **dan** bola kedua putih?
1. Pengambilan pertama merah: $P(M_1) = \frac{4}{10}$.
2. Tersisa $9$ bola ($3$ merah, $6$ putih). Peluang bersyarat pengambilan kedua putih: $P(P_2 \mid M_1) = \frac{6}{9}$.
3. Peluang gabungan $= \frac{4}{10} \times \frac{6}{9} = \frac{24}{90} = \mathbf{\frac{4}{15}}$.

> **Kesalahan yang Sering Terjadi:** Mencampuradukkan **Saling Lepas** ($P(A \cap B) = 0$) dengan **Saling Bebas** ($P(A \cap B) = P(A)P(B)$), serta langsung memakai batas bawah kelas bulat sebagai $T_b$ tanpa menguranginya dengan $0{,}5$ pada data kontinu bertepi.

**Rangkuman Inti:**
- Tepi bawah kelas diskrit $a\text{–}b$ selalu $T_b = a - 0{,}5$ dengan panjang kelas $p = b - a + 1$.
- Cek apakah pengambilan dilakukan *dengan* atau *tanpa pengembalian* pada peluang bersyarat.`,
    },
  ],

  // ======================== KELAS 11 SMA (8 Topik) ========================
  'sma11-komposisi-invers': [
    {
      title: 'Operasi Aljabar Fungsi, Syarat Domain & Komposisi Fungsi (f ∘ g)(x)',
      content_md: String.raw`Jika dua fungsi $f$ dan $g$ digabungkan secara beruntun, terbentuk **komposisi fungsi**:
$$(f \circ g)(x) = f(g(x)) \qquad \text{dan} \qquad (g \circ f)(x) = g(f(x))$$

**Sifat Penting Komposisi:**
1. **Tidak komutatif:** Secara umum $(f \circ g)(x) \neq (g \circ f)(x)$!
2. **Asosiatif:** $((f \circ g) \circ h)(x) = (f \circ (g \circ h))(x)$.
3. **Syarat Domain Alami:** Penyebut tidak boleh nol ($\neq 0$), di dalam akar pangkat genap harus $\ge 0$, dan numerus logaritma $> 0$.`,
    },
    {
      title: 'Konsep Fungsi Invers (f⁻¹) & Invers Komposisi',
      content_md: String.raw`Fungsi $f: A \to B$ mempunyai **fungsi invers $f^{-1}: B \to A$** jika dan hanya jika $f$ bersifat **bijektif (korespondensi satu-satu)**. Grafik $y = f^{-1}(x)$ adalah pencerminan grafik $y = f(x)$ terhadap garis $y = x$.

**Langkah Standar Mencari $f^{-1}(x)$:**
1. Tulis $y = f(x)$, lalu nyatakan **$x$ dalam $y$**.
2. Ganti $y$ menjadi $x$, maka persamaan itulah $f^{-1}(x)$.

**Sifat Invers Komposisi (Urutan Berbalik!):**
$$(f \circ g)^{-1}(x) = (g^{-1} \circ f^{-1})(x) = g^{-1}(f^{-1}(x))$$

**Contoh Soal 1:** Diketahui $f(x) = 2x + 3$ dan $g(x) = x^2 - 1$. Tentukan rumus $(g \circ f)(x)$ dan $f^{-1}(x)$!
1. $(g \circ f)(x) = g(f(x)) = (2x + 3)^2 - 1 = 4x^2 + 12x + 9 - 1 = \mathbf{4x^2 + 12x + 8}$.
2. Untuk $f^{-1}(x)$: misalkan $y = 2x + 3 \Rightarrow 2x = y - 3 \Rightarrow x = \frac{y - 3}{2} \implies \mathbf{f^{-1}(x) = \frac{x - 3}{2}}$.`,
    },
    {
      title: 'Invers Fungsi Pecahan Linear & Kesalahan Mengira f⁻¹(x) = 1/f(x)',
      content_md: String.raw`Jika diketahui persamaan fungsi komposisi $(f \circ g)(x)$ dan salah satunya, mencari fungsi bagian **kiri** berbeda dari mencari fungsi bagian **kanan**:
- Jika $f(g(x)) = h(x)$ dan mencari $g(x)$, substitusi langsung ke rumus $f$ lalu nyatakan $g(x)$.
- Jika $f(g(x)) = h(x)$ dan mencari $f(x)$, lakukan pemisalan $u = g(x) \Rightarrow x = g^{-1}(u)$, lalu substitusi ke $h$.

**Contoh Soal 2:** Diketahui $f(x) = \frac{3x - 2}{x + 4}$ ($x \neq -4$). Tentukan fungsi inversnya $f^{-1}(x)$!
1. Tulis $y = \frac{3x - 2}{x + 4}$, lalu kalikan silang: $y(x + 4) = 3x - 2 \Rightarrow xy + 4y = 3x - 2$.
2. Kumpulkan suku bervariabel $x$ di kiri: $xy - 3x = -4y - 2 \Rightarrow x(y - 3) = -4y - 2$.
3. Bagi dengan $(y - 3)$: $x = \frac{-4y - 2}{y - 3} \implies \mathbf{f^{-1}(x) = \frac{-4x - 2}{x - 3}}$ (atau $\frac{4x + 2}{3 - x}$, $x \neq 3$).

> **Kesalahan yang Sering Terjadi:** Mengira notasi $f^{-1}(x)$ sama dengan pangkat aljabar $\frac{1}{f(x)}$, serta tertukar urutan invers komposisi $(f \circ g)^{-1} = f^{-1} \circ g^{-1}$ (padahal urutannya wajib dibalik menjadi **$g^{-1} \circ f^{-1}$**!).

**Rangkuman Inti:**
- $(f \circ g)(x) = f(g(x))$ dikerjakan dari fungsi paling dalam (kanan) ke luar (kiri).
- Gunakan aturan tukar-variabel $y = f(x) \to x = \dots$ untuk mencari fungsi invers.`,
    },
  ],

  'sma11-lingkaran': [
    {
      title: 'Sudut Pusat, Sudut Keliling, Segiempat Tali Busur & Persamaan Lingkaran',
      content_md: String.raw`Pada topik lingkaran kelas 11, kita menggabungkan **geometri sudut/garis singgung** serta **geometri analitik lingkaran**:
- **Sudut Pusat vs Sudut Keliling** (menghadap busur yang sama): $\angle\text{Pusat} = 2 \times \angle\text{Keliling}$. Sudut keliling yang menghadap **diameter** selalu tepat **$90^\circ$**.
- **Segiempat Tali Busur:** Jumlah dua sudut yang saling berhadapan selalu **$180^\circ$**.
- **Persamaan Lingkaran Analitik:**
  - Pusat $(a, b)$ dan jari-jari $r$: **$(x - a)^2 + (y - b)^2 = r^2$**.
  - Bentuk Umum: **$x^2 + y^2 + Ax + By + C = 0$**, memiliki pusat **$P\left(-\frac{A}{2}, -\frac{B}{2}\right)$** dan jari-jari **$r = \sqrt{\frac{A^2}{4} + \frac{B^2}{4} - C}$**.`,
    },
    {
      title: 'Kedudukan Titik, Garis Singgung Lingkaran & Garis Singgung Persekutuan',
      content_md: String.raw`1. **Garis Singgung Lingkaran di Titik $(x_1, y_1)$ pada Lingkaran (Rumus Bagi Adil):**
   - Pada $x^2 + y^2 = r^2$: **$x_1 x + y_1 y = r^2$**.
   - Pada $(x - a)^2 + (y - b)^2 = r^2$: **$(x_1 - a)(x - a) + (y_1 - b)(y - b) = r^2$**.
2. **Garis Singgung Persekutuan Dua Lingkaran** berjarak pusat $d$ dengan jari-jari $R$ dan $r$:
   - **Persekutuan Luar ($GSPL$):** $l = \sqrt{d^2 - (R - r)^2}$
   - **Persekutuan Dalam ($GSPD$):** $l = \sqrt{d^2 - (R + r)^2}$

**Contoh Soal 1:** Tentukan pusat dan jari-jari lingkaran $x^2 + y^2 - 6x + 8y - 11 = 0$!
1. Identifikasi $A = -6, B = 8, C = -11$.
2. Pusat $P = \left(-\frac{-6}{2}, -\frac{8}{2}\right) = \mathbf{(3, -4)}$.
3. Jari-jari $r = \sqrt{3^2 + (-4)^2 - (-11)} = \sqrt{9 + 16 + 11} = \sqrt{36} = \mathbf{6}$.`,
    },
    {
      title: 'Menentukan Persamaan Garis Singgung & Kesalahan Lupa Kuadrat/Tanda Pusat',
      content_md: String.raw`Sebelum memakai rumus *"bagi adil"*, pastikan terlebih dahulu apakah titik $(x_1, y_1)$ **benar-benar terletak pada lingkaran** ($L(x_1, y_1) = 0$). Jika titiknya berada di luar lingkaran, akan ada $2$ garis singgung yang dicari melalui diskriminan $D = 0$.

**Contoh Soal 2:** Dua buah lingkaran berpusat di $P$ dan $Q$ dengan jarak $PQ = 17\text{ cm}$. Jika jari-jari masing-masing lingkaran adalah $10\text{ cm}$ dan $2\text{ cm}$, hitunglah panjang garis singgung persekutuan **luarnya**!
1. Diketahui $d = 17$, $R = 10$, $r = 2$.
2. Gunakan rumus GSPL: $l = \sqrt{17^2 - (10 - 2)^2} = \sqrt{289 - 64} = \sqrt{225} = \mathbf{15\text{ cm}}$.

> **Kesalahan yang Sering Terjadi:** Tertukar tanda $(R - r)$ pada garis singgung persekutuan **luar** dan $(R + r)$ pada garis singgung persekutuan **dalam**, serta lupa membagi dengan $-2$ saat membaca pusat dari bentuk umum $x^2 + y^2 + Ax + By + C = 0$.

**Rangkuman Inti:**
- Sudut pusat $= 2\times$ sudut keliling; sudut menghadap diameter $= 90^\circ$.
- Pusat lingkaran umum: $\left(-\frac{A}{2}, -\frac{B}{2}\right)$; $GSPL$ pakai $(R-r)$, $GSPD$ pakai $(R+r)$.`,
    },
  ],

  'sma11-statistika-bivariat': [
    {
      title: 'Diagram Pencar (Scatter Plot), Jenis Korelasi & Garis Regresi Linear',
      content_md: String.raw`**Statistika bivariat** menganalisis hubungan antara dua variabel numerik sekaligus: **variabel bebas ($x$)** sebagai penjelas/prediktor dan **variabel terikat ($y$)** sebagai respons.

Visualisasinya berupa **Diagram Pencar (Scatter Plot)** yang memetakan pasangan titik $(x_i, y_i)$:
- **Korelasi Positif:** Pola titik condong naik dari kiri bawah ke kanan atas ($x$ naik $\rightarrow y$ naik).
- **Korelasi Negatif:** Pola titik condong turun dari kiri atas ke kanan bawah ($x$ naik $\rightarrow y$ turun).
- **Tidak Berkorelasi:** Titik-titik tersebar acak tanpa arah tren yang jelas.

Tren linearnya dimodelkan oleh **Garis Regresi Linear Kuadrat Terkecil**: $\hat{y} = a + bx$.`,
    },
    {
      title: 'Menghitung Gradien (b), Intersep (a) & Koefisien Korelasi Pearson (r)',
      content_md: String.raw`Didefinisikan jumlah kuadrat dan perkalian selisih terhadap rata-rata:
$$S_{xx} = \sum (x_i - \bar{x})^2 \qquad S_{yy} = \sum (y_i - \bar{y})^2 \qquad S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$$
Maka persamaan garis regresi $\hat{y} = a + bx$ selalu melewati titik pusat $(\bar{x}, \bar{y})$ dengan:
$$b = \frac{S_{xy}}{S_{xx}} \qquad \text{dan} \qquad a = \bar{y} - b\bar{x}$$
Sedangkan **Koefisien Korelasi Pearson ($r$, rentang $-1 \le r \le 1$)** dan **Koefisien Determinasi ($r^2$)**:
$$r = \frac{S_{xy}}{\sqrt{S_{xx} \cdot S_{yy}}}$$

**Contoh Soal 1:** Diketahui ringkasan data bivariat $5$ pasang pengamatan: $\bar{x} = 4$, $\bar{y} = 10$, $S_{xx} = 20$, dan $S_{xy} = 30$. Tentukan persamaan garis regresi linear $\hat{y}$ dan taksir nilai $y$ saat $x = 6$!
1. Hitung gradien $b = \frac{S_{xy}}{S_{xx}} = \frac{30}{20} = 1{,}5$.
2. Hitung konstanta intersep $a = \bar{y} - b\bar{x} = 10 - (1{,}5)(4) = 4$.
3. Persamaan regresi: $\hat{y} = 4 + 1{,}5x$. Saat $x = 6 \implies \hat{y} = 4 + 1{,}5(6) = \mathbf{13}$.`,
    },
    {
      title: 'Menafsirkan Nilai r & r² serta Bahaya Ekstrapolasi dan Korelasi ≠ Kausalitas',
      content_md: String.raw`Nilai **$r$** mengukur kekuatan & arah hubungan linear ($r$ mendekati $\pm 1$ berarti sangat kuat, $r = 0$ tidak ada korelasi linear), sementara **$r^2$** menyatakan persentase variasi $y$ yang dijelaskan oleh $x$.

**Contoh Soal 2:** Suatu garis regresi antara jam belajar ($x$) dan nilai ujian ($y$) menghasilkan $r = 0{,}8$. Berapa persen variasi nilai ujian yang dapat dijelaskan oleh jam belajar berdasarkan koefisien determinasi?
1. Koefisien determinasi $= r^2 = (0{,}8)^2 = 0{,}64 = \mathbf{64\%}$ (sedangkan $36\%$ sisanya dipengaruhi faktor lain).

> **Kesalahan yang Sering Terjadi:** Menganggap korelasi tinggi ($r = 0{,}95$) otomatis membuktikan **hubungan sebab-akibat** (kausalitas), atau menggunakan garis regresi untuk memprediksi nilai $x$ yang jauh di luar rentang data pengamatan (**ekstrapolasi** yang rawan keliru!).

**Rangkuman Inti:**
- Garis regresi linear $\hat{y} = a + bx$ pasti melalui $(\bar{x}, \bar{y})$, dengan $b = \frac{S_{xy}}{S_{xx}}$.
- Nilai korelasi Pearson selalu memenuhi $-1 \le r \le 1$, dan determinasi $= r^2$.`,
    },
  ],

  'sma11-bilangan-kompleks': [
    {
      title: 'Unit Imajiner (i² = −1), Bentuk Kartesius & Konjugat Kompleks [Tingkat Lanjut]',
      content_md: String.raw`Persamaan seperti $x^2 + 1 = 0$ tidak punya solusi di bilangan real, sehingga diperkenalkan **satuan imajiner $i$** yang memenuhi $i^2 = -1$ ($i = \sqrt{-1}$).

**Bentuk Kartesius Bilangan Kompleks ($z \in \mathbb{C}$):**
$$z = a + bi \qquad (a = \operatorname{Re}(z) \text{ bagian real},\; b = \operatorname{Im}(z) \text{ bagian imajiner})$$

- **Pola Siklik Pangkat $i$ (berulang tiap $4$):** $i^1 = i,\; i^2 = -1,\; i^3 = -i,\; i^4 = 1$.
- **Konjugat (Sekawan) $\bar{z}$:** $\bar{z} = a - bi$, dengan sifat utama **$z \cdot \bar{z} = a^2 + b^2$** (selalu bilangan real tak negatif!).
- **Modulus (Panjang) $z$:** $|z| = \sqrt{a^2 + b^2}$.`,
    },
    {
      title: 'Operasi Aljabar (+, −, ×, ÷) & Bentuk Polar / Eksponensial',
      content_md: String.raw`- **Tambah, Kurang & Kali:** Operasikan bagian real dan imajiner seperti aljabar biasa, lalu ganti setiap $i^2$ dengan $-1$.
- **Pembagian $\frac{z_1}{z_2}$:** Kalikan pembilang dan penyebut dengan **konjugat penyebut ($\bar{z}_2$)**.
- **Bentuk Polar (Trigonometri):** $z = r(\cos\theta + i\sin\theta) = r\,\text{cis}\,\theta$, dengan $r = |z|$ dan argumen $\theta$ memenuhi $\tan\theta = \frac{b}{a}$ (sesuai kuadrannya!).
- **Teorema De Moivre:** $[r(\cos\theta + i\sin\theta)]^n = r^n(\cos n\theta + i\sin n\theta)$.

**Contoh Soal 1:** Nyatakan hasil dari $\frac{5 + i}{2 - i}$ dalam bentuk standar $a + bi$!
1. Kalikan pembilang dan penyebut dengan konjugat $2 + i$:
   $$\frac{(5 + i)(2 + i)}{(2 - i)(2 + i)} = \frac{10 + 5i + 2i + i^2}{2^2 + 1^2} = \frac{10 + 7i - 1}{5} = \frac{9 + 7i}{5} = \mathbf{\frac{9}{5} + \frac{7}{5}i}$$`,
    },
    {
      title: 'Menghitung Pangkat Tinggi & Kesalahan Tanda Konjugat dan Kuadran Argumen',
      content_md: String.raw`Untuk mencari $i^n$, bagi $n$ dengan $4$ dan lihat sisanya ($n \bmod 4$). Sementara untuk mengubah $z = a + bi$ ke bentuk polar, cek tanda $(a, b)$ di kuadran Kartesius sebelum menentukan sudut $\theta$!

**Contoh Soal 2:** Tentukan modulus $|z|$ dan bentuk polar dari $z = -1 + i\sqrt{3}$!
1. Modulus: $r = \sqrt{(-1)^2 + (\sqrt{3})^2} = \sqrt{1 + 3} = 2$.
2. Titik $(-1, \sqrt{3})$ berada di **Kuadran II** ($a < 0, b > 0$). Karena $\tan 60^\circ = \sqrt{3}$, sudut di Kuadran II adalah $\theta = 180^\circ - 60^\circ = 120^\circ$ ($\frac{2\pi}{3}$).
3. Bentuk polar: $z = \mathbf{2(\cos 120^\circ + i\sin 120^\circ)}$.

> **Kesalahan yang Sering Terjadi:** Menulis bagian imajiner dari $z = 3 - 4i$ sebagai $-4i$ (seharusnya angka realnya saja yaitu **$-4$**, tanpa huruf $i$), serta lupa mengganti $+bi^2$ menjadi $-b$ saat mengalikan dua bilangan kompleks.

**Rangkuman Inti:**
- Gunakan $i^2 = -1$ dan pola pangkat siklik $4$ ($i, -1, -i, 1$).
- Pembagian kompleks wajib dikalikan konjugat penyebut $\bar{z} = a - bi$.`,
    },
  ],

  'sma11-polinomial': [
    {
      title: 'Pengertian Polinomial (Suku Banyak), Derajat & Pembagian Bersisa [Tingkat Lanjut]',
      content_md: String.raw`**Polinomial (Suku Banyak)** berderajat $n$ adalah bentuk aljabar dengan pangkat variabel berupa bilangan cacah ($0, 1, 2, \dots$):
$$P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0 \qquad (a_n \neq 0)$$

**Algoritma Pembagian Polinomial:** Jika $P(x)$ dibagi oleh pembagi $Q(x)$, maka:
$$P(x) = Q(x) \cdot H(x) + S(x)$$
dengan $H(x)$ adalah hasil bagi dan sisa $S(x)$ berderajat **kurang dari** derajat pembagi $Q(x)$ (jika pembagi linear $(x - k)$, sisa berupa konstanta; jika pembagi kuadrat, sisa paling tinggi berbentuk linear $px + q$).`,
    },
    {
      title: 'Teorema Sisa, Teorema Faktor & Metode Skema Horner',
      content_md: String.raw`1. **Teorema Sisa:**
   - Jika $P(x)$ dibagi $(x - k)$, maka sisanya **$S = P(k)$**.
   - Jika $P(x)$ dibagi $(ax - b)$, maka sisanya **$S = P\left(\frac{b}{a}\right)$**.
2. **Teorema Faktor:** $(x - k)$ adalah **faktor** dari $P(x)$ jika dan hanya jika sisanya nol (**$P(k) = 0$**, yakni $k$ merupakan akar $P(x)$).
3. **Skema Horner:** Menulis semua koefisien terurut dari pangkat tertinggi hingga konstanta (sisipkan **$0$** untuk suku yang hilang!), lalu turun–kali–jumlah secara beruntun dengan $x = k$.

**Contoh Soal 1:** Tentukan sisa pembagian polinomial $P(x) = 2x^3 - 5x^2 + 3x - 7$ oleh $(x - 3)$!
1. Pembuat nol pembagi: $x - 3 = 0 \Rightarrow x = 3$.
2. Menurut Teorema Sisa, sisa $= P(3)$:
   $$P(3) = 2(3)^3 - 5(3)^2 + 3(3) - 7 = 54 - 45 + 9 - 7 = \mathbf{11}$$`,
    },
    {
      title: 'Sisa Pembagian Pembagi Kuadrat, Rumus Vieta Kubik & Kesalahan Koefisien Nol',
      content_md: String.raw`Jika pembagi berderajat dua dan dapat difaktorkan menjadi $(x - r_1)(x - r_2)$, misalkan sisa $S(x) = mx + n$, lalu substitusi $S(r_1) = P(r_1)$ dan $S(r_2) = P(r_2)$ untuk mencari $m$ dan $n$.

Pada polinomial kubik $ax^3 + bx^2 + cx + d = 0$ berakar $x_1, x_2, x_3$:
$$x_1 + x_2 + x_3 = -\frac{b}{a}, \quad x_1x_2 + x_1x_3 + x_2x_3 = \frac{c}{a}, \quad x_1 x_2 x_3 = -\frac{d}{a}$$

**Contoh Soal 2:** Polinomial $P(x)$ jika dibagi $(x - 1)$ bersisa $3$, dan jika dibagi $(x - 2)$ bersisa $5$. Tentukan sisa pembagian $P(x)$ oleh $(x^2 - 3x + 2)$!
1. Pembagi $x^2 - 3x + 2 = (x - 1)(x - 2)$ berderajat $2$, maka misalkan $S(x) = mx + n$.
2. $P(1) = m(1) + n = 3$ dan $P(2) = m(2) + n = 5$.
3. Kurangkan kedua persamaan: $m = 2$, lalu $n = 3 - 2 = 1 \implies S(x) = \mathbf{2x + 1}$.

> **Kesalahan yang Sering Terjadi:** Saat memakai skema Horner untuk $P(x) = x^3 - 4x + 5$, siswa lupa menyisipkan koefisien **$0$** untuk suku $x^2$ yang tidak tertulis (seharusnya urutan koefisiennya $1,\; 0,\; -4,\; 5$), serta lupa membagi hasil bagi Horner dengan $a$ jika pembaginya berbentuk $(ax - b)$ dengan $a \neq 1$.

**Rangkuman Inti:**
- Sisa bagi oleh $(ax - b)$ sama dengan nilai $P\left(\frac{b}{a}\right)$.
- Pada skema Horner, selalu tulis koefisien $0$ untuk pangkat $x$ yang kosong.`,
    },
  ],

  'sma11-matriks': [
    {
      title: 'Konsep Matriks, Ordo, Transpose & Syarat Perkalian Matriks [Tingkat Lanjut]',
      content_md: String.raw`**Matriks** adalah susunan bilangan dalam **baris (horizontal)** dan **kolom (vertikal)** berordo $m \times n$ ($m$ baris, $n$ kolom).
- **Penjumlahan & Pengurangan:** Hanya bisa jika **ordo kedua matriks sama persis** (operasikan elemen seletak).
- **Transpose ($A^T$):** Menukar baris menjadi kolom.
- **Perkalian Dua Matriks ($A \cdot B$):** Syarat mutlaknya jumlah **kolom matriks kiri ($A$) = jumlah baris matriks kanan ($B$)**. Hasil perkalian $A_{m \times n} \cdot B_{n \times p}$ berordo $m \times p$, dengan aturan **Baris $\times$ Kolom**.
- **Matriks tidak komutatif:** Secara umum $A \cdot B \neq B \cdot A$!`,
    },
    {
      title: 'Determinan Matriks 2×2 & 3×3 (Sarrus) serta Invers Matriks',
      content_md: String.raw`Untuk matriks $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$:
- **Determinan:** $\det(A) = |A| = ad - bc$. (Jika $|A| = 0$, matriks disebut **matriks singular** dan **tidak punya invers**!).
- **Invers Matriks $2\times 2$ ($A^{-1}$):** Tukar diagonal utama ($a \leftrightarrow d$), beri tanda minus pada diagonal samping ($b, c$):
  $$A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
- Untuk matriks $3\times 3$, determinan dihitung memakai **Aturan Sarrus** atau ekspansi kofaktor.

**Contoh Soal 1:** Diketahui $A = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$ dan $B = \begin{pmatrix} 1 & -2 \\ 4 & 0 \end{pmatrix}$. Tentukan $A^{-1}$ dan hasil perkalian $A \cdot B$!
1. $\det(A) = (5)(2) - (3)(3) = 10 - 9 = 1 \implies A^{-1} = \mathbf{\begin{pmatrix} 2 & -3 \\ -3 & 5 \end{pmatrix}}$.
2. Perkalian baris $\times$ kolom: $A \cdot B = \begin{pmatrix} 5(1)+3(4) & 5(-2)+3(0) \\ 3(1)+2(4) & 3(-2)+2(0) \end{pmatrix} = \mathbf{\begin{pmatrix} 17 & -10 \\ 11 & -6 \end{pmatrix}}$.`,
    },
    {
      title: 'Persamaan Matriks (AX = B) & Kesalahan Mengalikan Elemen Seletak',
      content_md: String.raw`Karena perkalian matriks **tidak komutatif**, posisi saat memindahkan matriks ke ruas sebelah harus tepat (**kali dari kiri vs kali dari kanan**):
- Jika **$A \cdot X = B$**, kalikan $A^{-1}$ dari **kiri** kedua ruas: **$X = A^{-1} \cdot B$**.
- Jika **$X \cdot A = B$**, kalikan $A^{-1}$ dari **kanan** kedua ruas: **$X = B \cdot A^{-1}$**.
- Sifat determinan & invers komposisi: $\det(AB) = \det(A)\det(B)$, $(AB)^{-1} = B^{-1}A^{-1}$, dan $\det(A_{n\times n} \cdot k) = k^n \det(A)$.

**Contoh Soal 2:** Diketahui matriks $P = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ dan $Q = \begin{pmatrix} 4 & 0 \\ 11 & 2 \end{pmatrix}$. Jika $P \cdot X = Q$, tentukan matriks $X$!
1. $\det(P) = 6 - 5 = 1 \implies P^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$.
2. Kalikan dari **kiri**: $X = P^{-1} Q = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 4 & 0 \\ 11 & 2 \end{pmatrix} = \mathbf{\begin{pmatrix} 1 & -2 \\ 2 & 4 \end{pmatrix}}$.

> **Kesalahan yang Sering Terjadi:** Mengalikan dua matriks seperti penjumlahan (elemen seletak kali elemen seletak!), serta menukar urutan $A^{-1}B$ menjadi $BA^{-1}$ ketika menyelesaikan $AX = B$.

**Rangkuman Inti:**
- Perkalian matriks adalah **baris kiri $\times$ kolom kanan**; $(AB)^{-1} = B^{-1}A^{-1}$.
- Matriks punya invers $\iff \det(A) \neq 0$ (non-singular).`,
    },
  ],

  'sma11-transformasi-matriks': [
    {
      title: 'Representasi Matriks Transformasi 2×2 untuk Titik (x, y) [Tingkat Lanjut]',
      content_md: String.raw`Setiap transformasi linear pada bidang Kartesius dapat dinyatakan oleh sebuah matriks $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ yang mengalikan vektor kolom titik $\binom{x}{y}$ dari **sebelah kiri**:

$$\begin{pmatrix} x' \\ y' \end{pmatrix} = \begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}$$

| Transformasi Terhadap Pusat $O(0,0)$ | Matriks Transformasi | Transformasi Terhadap Pusat $O(0,0)$ | Matriks Transformasi |
| :--- | :---: | :--- | :---: |
| Refleksi sumbu-$X$ | $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ | Refleksi garis $y = x$ | $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ |
| Refleksi sumbu-$Y$ | $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$ | Refleksi garis $y = -x$ | $\begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$ |
| Dilatasi faktor skala $k$ | $\begin{pmatrix} k & 0 \\ 0 & k \end{pmatrix}$ | Rotasi sudut $\theta$ (CCW) | $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ |`,
    },
    {
      title: 'Komposisi Transformasi Matriks & Perubahan Luas Bangun (Determinan)',
      content_md: String.raw`Jika sebuah titik $(x, y)$ ditransformasikan oleh matriks $T_1$, **lalu dilanjutkan** oleh matriks $T_2$, urutan perkaliannya sama seperti komposisi fungsi ($T_2 \circ T_1$):

$$\begin{pmatrix} x'' \\ y'' \end{pmatrix} = T_2 \cdot T_1 \cdot \begin{pmatrix} x \\ y \end{pmatrix}$$
*(Matriks transformasi yang terjadi belakangan berada di sebelah **kiri**).*

**Pengaruh Terhadap Luas Bangun:** Jika bangun berluas $L$ ditransformasikan oleh matriks $M$, luas bayangannya menjadi:
$$L' = |\det(M)| \times L$$

**Contoh Soal 1:** Tentukan bayangan titik $A(4, -2)$ jika dirotasikan $90^\circ$ berlawanan jarum jam terhadap $O$, lalu dicerminkan terhadap sumbu-$Y$!
1. Matriks pertama ($T_1$: rotasi $+90^\circ$): $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$; matriks kedua ($T_2$: sumbu-$Y$): $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$.
2. Matriks komposisi $T_2 \cdot T_1 = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$.
3. Kalikan ke $\binom{4}{-2}$: $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 4 \\ -2 \end{pmatrix} = \begin{pmatrix} -2 \\ 4 \end{pmatrix} \implies \mathbf{A'(-2, 4)}$.`,
    },
    {
      title: 'Bayangan Kurva atau Garis oleh Matriks & Kesalahan Urutan T1·T2',
      content_md: String.raw`Untuk mencari persamaan bayangan sebuah garis atau kurva $y = f(x)$ akibat matriks $M$, nyatakan dulu $(x, y)$ dalam $(x', y')$ menggunakan invers matriks $M^{-1}$:
$$\begin{pmatrix} x \\ y \end{pmatrix} = M^{-1}\begin{pmatrix} x' \\ y' \end{pmatrix}$$
Substitusikan ekspresi $x$ dan $y$ tersebut ke persamaan kurva awal, lalu hapus tanda aksen ($'$).

**Contoh Soal 2:** Segitiga $PQR$ berluas $12\text{ satuan}^2$ ditransformasikan oleh matriks $M = \begin{pmatrix} 3 & 1 \\ -2 & 2 \end{pmatrix}$. Berapa luas segitiga bayangannya?
1. Hitung determinan: $\det(M) = (3)(2) - (1)(-2) = 6 + 2 = 8$.
2. Luas bayangan $L' = |8| \times 12 = \mathbf{96\text{ satuan}^2}$.

> **Kesalahan yang Sering Terjadi:** Mengalikan $T_1 \cdot T_2$ (urutan terbalik dari kiri ke kanan) untuk "transformasi $T_1$ dilanjutkan $T_2$", serta langsung memasukkan koordinat bayangan $x', y'$ menggantikan $x, y$ ke persamaan kurva tanpa membalik melalui $M^{-1}$.

**Rangkuman Inti:**
- "$T_1$ dilanjutkan $T_2$" = **$T_2 \cdot T_1$** ($T_1$ menempel langsung ke vektor $\binom{x}{y}$).
- Luas bayangan selalu dikalikan $|\det(M)|$.`,
    },
  ],

  'sma11-trigonometri-identitas': [
    {
      title: 'Grafik Fungsi Trigonometri, Amplitudo, Periode & Identitas Dasar [Tingkat Lanjut]',
      content_md: String.raw`Untuk fungsi periodik $y = A\sin(kx \pm \alpha) + c$ atau $A\cos(kx \pm \alpha) + c$:
- **Amplitudo:** $|A|$, nilai maks $= |A| + c$, nilai min $= -|A| + c$.
- **Periode:** $T = \frac{360^\circ}{k} = \frac{2\pi}{k}$ (untuk fungsi $\tan(kx)$, periodenya $\frac{180^\circ}{k} = \frac{\pi}{k}$).

**Tiga Identitas Pythagoras & Identitas Jumlah/Selisih Sudut:**
- $\sin^2 x + \cos^2 x = 1 \implies 1 + \tan^2 x = \sec^2 x$ dan $1 + \cot^2 x = \csc^2 x$.
- $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$
- $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$ *(tanda berlawanan!)*
- $\tan(\alpha \pm \beta) = \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}$`,
    },
    {
      title: 'Rumus Sudut Rangkap, Perkalian-Penjumlahan & Persamaan Trigonometri',
      content_md: String.raw`Dari rumus jumlah sudut dengan $\alpha = \beta = x$, diperoleh **Identitas Sudut Rangkap**:
- **$\sin 2x = 2\sin x\cos x$**
- **$\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x$**
- **$\tan 2x = \frac{2\tan x}{1 - \tan^2 x}$**

**Himpunan Penyelesaian Persamaan Trigonometri ($k \in \mathbb{Z}$):**
- $\sin x = \sin\alpha \Rightarrow x = \alpha + k\cdot 360^\circ$ atau $x = (180^\circ - \alpha) + k\cdot 360^\circ$.
- $\cos x = \cos\alpha \Rightarrow x = \pm \alpha + k\cdot 360^\circ$.
- $\tan x = \tan\alpha \Rightarrow x = \alpha + k\cdot 180^\circ$.

**Contoh Soal 1:** Tentukan nilai eksak dari $\cos 75^\circ$ tanpa kalkulator!
1. Pecah $75^\circ = 45^\circ + 30^\circ$.
2. Terapkan $\cos(45^\circ + 30^\circ) = \cos 45^\circ\cos 30^\circ - \sin 45^\circ\sin 30^\circ$:
   $$\frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \mathbf{\frac{\sqrt{6} - \sqrt{2}}{4}}$$`,
    },
    {
      title: 'Aturan Sinus, Aturan Kosinus & Kesalahan Arah Tanda cos(α + β)',
      content_md: String.raw`Pada sembarang $\triangle ABC$ dengan sisi $a, b, c$ di hadapan sudut $A, B, C$:
- **Aturan Sinus:** $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.
- **Aturan Kosinus:** $c^2 = a^2 + b^2 - 2ab\cos C$.
- **Luas Segitiga:** $L = \frac{1}{2}ab\sin C$.

**Contoh Soal 2:** Selesaikan persamaan $2\cos x - 1 = 0$ untuk interval $0^\circ \le x \le 360^\circ$.
1. $\cos x = \frac{1}{2} = \cos 60^\circ$.
2. Gunakan rumus kosinus: $x_1 = 60^\circ + k\cdot 360^\circ \Rightarrow 60^\circ$; dan $x_2 = -60^\circ + k\cdot 360^\circ \xrightarrow{k=1} 300^\circ$.
3. Jadi $\text{HP} = \mathbf{\{60^\circ, 300^\circ\}}$.

> **Kesalahan yang Sering Terjadi:** Menganggap $\sin(\alpha + \beta) = \sin\alpha + \sin\beta$ atau $\cos(45^\circ + 30^\circ) = \cos 45^\circ + \cos 30^\circ$, serta mengambil tanda positif pada $\cos(\alpha + \beta)$ (seharusnya $\cos\alpha\cos\beta \mathbf{-} \sin\alpha\sin\beta$).

**Rangkuman Inti:**
- Pada $\cos(\alpha \pm \beta)$, tanda operasinya **berlawanan** ($+\to -$ dan $-\to +$).
- $\cos 2x$ punya tiga wajah ($c^2-s^2$, $2c^2-1$, $1-2s^2$) yang sangat fleksibel untuk membuktikan identitas.`,
    },
  ],

  // ======================== KELAS 12 SMA (7 Topik) ========================
  'sma12-transformasi-fungsi': [
    {
      title: 'Konsep Transformasi Grafik Fungsi (Pergeseran, Pencerminan, Regangan)',
      content_md: String.raw`Berbeda dari transformasi titik tunggal, transformasi fungsi memindahkan seluruh kurva $y = f(x)$ secara seragam berdasarkan perubahan di **luar $f$** (memengaruhi **vertikal / sumbu-$Y$**, bersifat *langsung sesuai tanda*) vs di **dalam argumen $x$** (memengaruhi **horizontal / sumbu-$X$**, bersifat *berkebalikan*):

| Persamaan Transformasi | Efek Geometris pada Grafik $y = f(x)$ |
| :--- | :--- |
| $y = f(x) + k$ | **Translasi vertikal:** geser ke atas $k$ (jika $k>0$) atau bawah $|k|$ (jika $k<0$) |
| $y = f(x - h)$ | **Translasi horizontal:** geser ke **kanan** $h$ ($x + h$ menggeser ke **kiri**!) |
| $y = -f(x)$ vs $y = f(-x)$ | Refleksi terhadap **sumbu-$X$** vs refleksi terhadap **sumbu-$Y$** |
| $y = a \cdot f(x)$ | Regangan/kompresi **vertikal** faktor $a$ |
| $y = f(bx)$ | Kompresi/regangan **horizontal** faktor **$\frac{1}{b}$** |`,
    },
    {
      title: 'Menggabungkan Beberapa Transformasi & Memahami Efek "Berkebalikan" pada x',
      content_md: String.raw`Mengapa $f(x - 3)$ menggeser grafik ke **kanan** ($+3$), bukan ke kiri? Karena untuk menghasilkan nilai fungsi $f(0)$ yang lama, nilai $x$ sekarang harus bernilai $3$ (agar $3 - 3 = 0$)! Demikian pula pada $f(2x)$, grafik **menyusut mendatar setengah kali** (periode berkurang menjadi $\frac{1}{2}$).

**Contoh Soal 1:** Grafik fungsi $f(x) = x^2$ digeser $3$ satuan ke kanan, diregangkan vertikal dengan faktor $2$, lalu digeser $5$ satuan ke bawah menjadi $g(x)$. Tentukan rumus $g(x)$!
1. Geser kanan $3$ ($x \to x - 3$): $(x - 3)^2$.
2. Regangan vertikal faktor $2$ ($\times 2$ di luar): $2(x - 3)^2$.
3. Geser bawah $5$ ($-5$ di luar): $\mathbf{g(x) = 2(x - 3)^2 - 5}$.`,
    },
    {
      title: 'Transformasi Nilai Mutlak |f(x)| & Kesalahan Arah Pergeseran Horizontal',
      content_md: String.raw`Pada grafik **$y = |f(x)|$**, setiap bagian grafik $y = f(x)$ yang berada **di bawah sumbu-$X$** ($y < 0$) dicerminkan naik ke atas sumbu-$X$, sedangkan bagian di atas sumbu-$X$ tetap diam.

**Contoh Soal 2:** Diketahui titik minimum grafik $y = f(x)$ terletak di $(1, -4)$. Tentukan koordinat titik ekstrem dari grafik $y = -2f(x + 3) + 1$!
1. Perubahan horizontal $x + 3$ menggeser $x$ ke **kiri $3$ satuan**: $x' = 1 - 3 = -2$.
2. Perubahan vertikal $-2f(\dots) + 1$ mengalikan $y$ dengan $-2$ lalu tambah $1$: $y' = -2(-4) + 1 = 9$.
3. Karena pengali vertikal negatif ($-2$), titik minimum berubah menjadi **titik maksimum di $(-2, 9)$**.

> **Kesalahan yang Sering Terjadi:** Menggeser $f(x + 3)$ ke **kanan** sejauh $3$ satuan (tertipu tanda $+$ di dalam kurung!) serta menganggap $f(2x)$ melebarkan grafik $2$ kali lipat padahal justru memampatkannya menjadi setengah lebar semula.

**Rangkuman Inti:**
- Di **luar $f(\dots)$** memengaruhi $y$ secara **langsung**; di **dalam $f(\dots)$** memengaruhi $x$ secara **berkebalikan**.
- $y = |f(x)|$ memantulkan bagian grafik di bawah sumbu-$X$ ke atas.`,
    },
  ],

  'sma12-busur-juring-lingkaran': [
    {
      title: 'Hubungan Sudut Pusat, Panjang Busur, Luas Juring & Luas Tembereng',
      content_md: String.raw`Dalam satu lingkaran berjari-jari $r$, besar sudut pusat $\alpha$ berbanding lurus dengan panjang busur di hadapannya maupun luas juringnya dibandingkan satu putaran penuh ($360^\circ$ atau $2\pi\text{ rad}$):

$$\frac{\alpha}{360^\circ} = \frac{\text{Panjang Busur } AB}{2\pi r} = \frac{\text{Luas Juring } OAB}{\pi r^2}$$

- **Dalam Satuan Radian ($\theta$ rad):** Rumusnya menjadi jauh lebih ringkas!
  $$\text{Panjang Busur } s = r\theta \qquad \text{dan} \qquad \text{Luas Juring } L_J = \frac{1}{2}r^2\theta = \frac{1}{2}rs$$
- **Luas Tembereng:** Selisih antara luas juring dan luas segitiga pembentuknya:
  $$L_{\text{tembereng}} = L_{\text{juring } OAB} - L_{\triangle OAB} = \frac{1}{2}r^2(\theta - \sin\theta) \quad (\theta\text{ dalam rad})$$`,
    },
    {
      title: 'Menghitung Busur, Juring & Luas Tembereng dalam Derajat maupun Radian',
      content_md: String.raw`Untuk mencari luas tembereng jika sudut pusat dalam derajat, hitung terlebih dahulu luas juring ($\frac{\alpha}{360^\circ}\pi r^2$), lalu kurangi dengan luas segitiga $\frac{1}{2}r^2\sin\alpha$. Untuk $\alpha = 90^\circ$, luas tembereng menjadi $\frac{1}{4}\pi r^2 - \frac{1}{2}r^2$.

**Contoh Soal 1:** Sebuah juring lingkaran memiliki jari-jari $14\text{ cm}$ dan sudut pusat $90^\circ$. Hitunglah panjang busur dan luas temberengnya! ($\pi = \frac{22}{7}$)
1. Rasio putaran $= \frac{90^\circ}{360^\circ} = \frac{1}{4}$.
2. Panjang busur $= \frac{1}{4} \times 2 \times \frac{22}{7} \times 14 = \mathbf{22\text{ cm}}$.
3. Luas juring $= \frac{1}{4} \times \frac{22}{7} \times 14^2 = 154\text{ cm}^2$; luas $\triangle = \frac{1}{2} \times 14 \times 14 = 98\text{ cm}^2$.
4. Luas tembereng $= 154 - 98 = \mathbf{56\text{ cm}^2}$.`,
    },
    {
      title: 'Membandingkan Dua Juring & Kesalahan Satuan Derajat pada Rumus Radian',
      content_md: String.raw`Apabila dua juring berada di dalam lingkaran yang sama ($\angle AOB$ dan $\angle COD$), perbandingan panjang busur maupun luas juringnya langsung sama dengan perbandingan sudut pusatnya tanpa perlu mengetahui nilai $r$ atau $\pi$.

**Contoh Soal 2:** Juring lingkaran berjari-jari $10\text{ cm}$ mempunyai sudut pusat $1{,}2\text{ radian}$. Berapa keliling penuh juring tersebut dan luasnya?
1. Panjang busur $s = r\theta = 10 \times 1{,}2 = 12\text{ cm}$.
2. **Keliling juring** $= s + 2r = 12 + 2(10) = \mathbf{32\text{ cm}}$.
3. Luas juring $= \frac{1}{2}r^2\theta = \frac{1}{2}(100)(1{,}2) = \mathbf{60\text{ cm}^2}$.

> **Kesalahan yang Sering Terjadi:** Memasukkan sudut derajat langsung ke rumus $s = r\theta$ atau $L = \frac{1}{2}r^2\theta$ (rumus tersebut **hanya sah jika $\theta$ dalam radian**!), serta melupakan sisi dua jari-jari ($+2r$) ketika ditanyakan *keliling juring* (bukan hanya panjang busurnya).

**Rangkuman Inti:**
- Jika $\theta$ dalam radian: $s = r\theta$ dan $L_J = \frac{1}{2}r^2\theta$.
- Keliling juring = panjang busur $+ 2r$; Luas tembereng = Luas juring $-$ Luas $\triangle$.`,
    },
  ],

  'sma12-kombinatorika-peluang': [
    {
      title: 'Kaidah Pencacahan (Penjumlahan vs Perkalian), Permutasi (P) & Kombinasi (C)',
      content_md: String.raw`Kunci membedakan teknik pencacahan:
- **Aturan Pengisian Tempat (Perkalian):** Banyaknya cara beberapa tahap berurutan dikalikan ($n_1 \times n_2 \times \dots$).
- **Permutasi (Urutan DIPERHATIKAN — misal susunan jabatan ketua-wakil, angka PIN, duduk berjajar):**
  $$P(n, r) = \frac{n!}{(n - r)!}$$
  - **Permutasi Unsur Sama:** $P = \frac{n!}{k_1! k_2! \dots}$ (misal menyusun huruf kata **"MATEMATIKA"**).
  - **Permutasi Siklis (Melingkar):** $P_{\text{siklis}} = (n - 1)!$.
- **Kombinasi (Urutan TIDAK DIPERHATIKAN — misal memilih tim, jabat tangan, ambil kartu acak):**
  $$C(n, r) = \binom{n}{r} = \frac{n!}{r!(n - r)!}$$`,
    },
    {
      title: 'Peluang Kombinatorik & Distribusi Binomial Dasar',
      content_md: String.raw`Pada pengambilan sekaligus $r$ objek dari $n$ objek, ruang sampel dan kejadian dihitung memakai **Kombinasi**.
Sedangkan jika sebuah percobaan sukses/gagal (berpeluang sukses $p$ dan gagal $q = 1 - p$) diulang bebas sebanyak $n$ kali (**Distribusi Binomial**), peluang memperoleh tepat $k$ kali sukses adalah:
$$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$$

**Contoh Soal 1:** Dari $6$ siswa putra dan $4$ siswa putri akan dipilih sebuah tim cerdas cermat berisi $3$ orang yang terdiri atas tepat $2$ putra dan $1$ putri. Ada berapa banyak susunan tim yang berbeda?
1. Karena tidak ada jabatan berbeda, urutan tidak penting $\rightarrow$ pakai **Kombinasi**.
2. Pilih $2$ dari $6$ putra dan $1$ dari $4$ putri:
   $$\binom{6}{2} \times \binom{4}{1} = \frac{6 \times 5}{2 \times 1} \times 4 = 15 \times 4 = \mathbf{60\text{ cara}}$$`,
    },
    {
      title: 'Syarat Duduk Berdampingan & Kesalahan Memakai Permutasi vs Kombinasi',
      content_md: String.raw`Untuk soal *"A dan B selalu duduk berdampingan"*, **ikat A dan B menjadi $1$ blok** terlebih dahulu, hitung permutasi seluruh bloknya, lalu **kalikan** dengan permutasi internal di dalam blok ($2!$).

**Contoh Soal 2:** Banyaknya bilangan ratusan ganjil terdiri atas $3$ angka berbeda yang dapat dibentuk dari angka $\{1, 2, 3, 4, 5\}$ adalah ...
1. Syarat **ganjil**: posisi **satuan** (diisi lebih dulu!) hanya boleh $\{1, 3, 5\} \rightarrow \mathbf{3}$ pilihan.
2. Karena tidak boleh berulang, sisa $4$ angka untuk **ratusan** dan $3$ angka untuk **puluhan**.
3. Total bilangan $= 4 \times 3 \times 3 = \mathbf{36\text{ bilangan}}$.

> **Kesalahan yang Sering Terjadi:** Memakai permutasi saat membentuk tim/komite tanpa jabatan (seharusnya kombinasi karena $\{A, B\} = \{B, A\}$), serta mengisi digit dari posisi ribuan/ratusan terlebih dahulu sebelum memenuhi **posisi yang bersyarat** (seperti syarat ganjil/genap di angka satuan!).

**Rangkuman Inti:**
- **Urutan penting** $\to$ Permutasi ($P$); **urutan tidak penting** $\to$ Kombinasi ($C$).
- Pada *filling slots*, selalu isi kotak yang memiliki **syarat terketat** terlebih dahulu.`,
    },
  ],

  'sma12-irisan-kerucut': [
    {
      title: 'Klasifikasi Irisan Kerucut: Parabola, Elips & Hiperbola [Tingkat Lanjut]',
      content_md: String.raw`Memotong kerucut ganda dengan bidang datar pada berbagai kemiringan menghasilkan empat jenis **Irisan Kerucut** (termasuk lingkaran sebagai kasus khusus elips dengan eksentrisitas $e = 0$):

| Kurva | Definisi Geometris & Eksentrisitas ($e$) | Persamaan Baku Pusat $(0, 0)$ (Sumbu Horizontal) |
| :--- | :--- | :--- |
| **Parabola** | Jarak ke fokus $=$ jarak ke garis direktriks ($e = 1$) | $y^2 = 4px$ (atau $x^2 = 4py$ jika vertikal) |
| **Elips** | Jumlah jarak ke dua fokus tetap $= 2a$ ($0 < e < 1$) | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1\;(a > b),\quad c^2 = a^2 - b^2$ |
| **Hiperbola** | Selisih jarak ke dua fokus tetap $= 2a$ ($e > 1$) | $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1,\quad c^2 = a^2 + b^2$ |`,
    },
    {
      title: 'Menentukan Fokus, Puncak, Direktriks & Asimtot Kurva',
      content_md: String.raw`Perhatikan perbedaan krusial rumus jarak fokus $c$ pada elips vs hiperbola:
- **Pada Elips:** Sumbu utama (mayor) sepanjang $2a$ selalu bernilai **lebih besar** daripada $c$, sehingga **$c^2 = a^2 - b^2$** ($a$ berada di bawah variabel arah sumbu panjangnya!).
- **Pada Hiperbola:** Jarak fokus $c$ paling besar, sehingga **$c^2 = a^2 + b^2$** ($a^2$ adalah penyebut suku **bertanda positif**, bukan yang terbesar!), dan mempunyai dua garis **asimtot**: $y = \pm \frac{b}{a}x$ (untuk hiperbola horizontal).

**Contoh Soal 1:** Tentukan koordinat titik fokus dan panjang sumbu mayor dari elips $9x^2 + 25y^2 = 225$!
1. Bagi kedua ruas dengan $225$ agar menjadi bentuk baku $= 1$: $\frac{x^2}{25} + \frac{y^2}{9} = 1$.
2. Penyebut terbesar ada di bawah $x^2$ (horizontal), dengan $a^2 = 25 \Rightarrow a = 5$ dan $b^2 = 9 \Rightarrow b = 3$.
3. Panjang sumbu mayor $= 2a = \mathbf{10}$. Hitung $c = \sqrt{25 - 9} = 4 \implies$ titik fokus di **$(\pm 4, 0)$**.`,
    },
    {
      title: 'Irisan Kerucut Pusat (h, k) & Kesalahan Tertukar c² = a² ± b²',
      content_md: String.raw`Jika pusat kurva digeser ke $(h, k)$, cukup ganti $x \to (x - h)$ dan $y \to (y - k)$.

**Contoh Soal 2:** Tentukan koordinat fokus, titik puncak, dan persamaan asimtot hiperbola $\frac{x^2}{16} - \frac{y^2}{9} = 1$!
1. Karena $x^2$ bertanda positif, sumbu transversal mendatar dengan $a = 4$, $b = 3$.
2. Titik puncak di $(\pm a, 0) = \mathbf{(\pm 4, 0)}$.
3. Jarak fokus: $c = \sqrt{a^2 + b^2} = \sqrt{16 + 9} = 5 \implies$ fokus di **$(\pm 5, 0)$**.
4. Persamaan garis asimtot: $y = \pm \frac{b}{a}x \implies \mathbf{y = \pm \frac{3}{4}x}$.

> **Kesalahan yang Sering Terjadi:** Tertukar tanda pada rumus $c^2$: mengira elips memakai $a^2 + b^2$ dan hiperbola memakai $a^2 - b^2$! Ingat: pada **elips** fokusnya ada di *dalam* kurva ($c < a \Rightarrow c^2 = a^2 - b^2$), sedangkan pada **hiperbola** fokusnya lebih *jauh* di luar puncak ($c > a \Rightarrow c^2 = a^2 + b^2$).

**Rangkuman Inti:**
- Sumbu panjang elips ditentukan oleh penyebut **terbesar**; arah hiperbola ditentukan oleh suku **positif**.
- Selalu bagi ruas kanan sampai bernilai $= 1$ sebelum membaca $a^2$ dan $b^2$.`,
    },
  ],

  'sma12-limit-fungsi': [
    {
      title: 'Konsep Limit Mendekati Titik (x → c), Limit Tak Hingga & Bentuk Tak Tentu [Tingkat Lanjut]',
      content_md: String.raw`Limit $\lim_{x \to c} f(x) = L$ menyatakan nilai yang didekati $f(x)$ saat $x$ makin dekat ke $c$ **dari kiri dan kanan** ($\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = L$). Nilai fungsi di $x = c$ sendiri tidak wajib terdefinisi!

**Langkah Pertama Limit:** Selalu **substitusi langsung $x = c$** terlebih dahulu:
- Jika menghasilkan angka real tertentu (termasuk $\frac{0}{5} = 0$), itulah nilai limitnya!
- Jika menghasilkan **bentuk tak tentu** seperti **$\frac{0}{0}$** atau **$\frac{\infty}{\infty}$**, atau **$\infty - \infty$**, dilarang menyimpulkan nol atau tak hingga — lakukan manipulasi aljabar (pemfaktoran / kali sekawan / bagi pangkat tertinggi).`,
    },
    {
      title: 'Limit Tak Hingga (x → ∞) & Teorema Limit Trigonometri Dasar',
      content_md: String.raw`1. **Limit Aljabar $\frac{0}{0}$:** Faktorkan atau kalikan sekawan untuk mencoret pembuat nol $(x - c)$.
2. **Limit Fungsi Rasional $x \to \infty$ ($\frac{a_n x^n + \dots}{b_m x^m + \dots}$):** Bagi pembilang dan penyebut dengan pangkat $x$ tertinggi:
   - Jika $n < m \Rightarrow 0$; jika $n = m \Rightarrow \frac{a_n}{b_m}$; jika $n > m \Rightarrow \pm\infty$.
3. **Limit Trigonometri Fundamental ($x$ dalam radian):**
   $$\lim_{x \to 0} \frac{\sin ax}{bx} = \frac{a}{b} \qquad \lim_{x \to 0} \frac{\tan ax}{bx} = \frac{a}{b}$$
   *(Jika muncul $1 - \cos ax$, ubah memakai $1 - \cos ax = 2\sin^2\left(\frac{ax}{2}\right)$!)*

**Contoh Soal 1:** Hitunglah nilai dari $\lim_{x \to 3} \frac{x^2 - 9}{\sqrt{x + 1} - 2}$.
1. Cek substitusi $x = 3$: $\frac{9 - 9}{2 - 2} = \frac{0}{0}$ (tak tentu).
2. Kalikan pembilang dan penyebut dengan sekawan $\sqrt{x + 1} + 2$:
   $$\lim_{x \to 3} \frac{(x - 3)(x + 3)(\sqrt{x + 1} + 2)}{(x + 1) - 4} = \lim_{x \to 3} (x + 3)(\sqrt{x + 1} + 2)$$
3. Coret $(x - 3)$ lalu substitusi $x = 3$: $(3 + 3)(2 + 2) = 6 \times 4 = \mathbf{24}$.`,
    },
    {
      title: 'Limit Akar Tak Hingga & Kesalahan Memakai Rumus Sinus pada Kosinus',
      content_md: String.raw`Untuk bentuk $\lim_{x \to \infty} (\sqrt{ax^2 + bx + c} - \sqrt{px^2 + qx + r})$ yang menghasilkan $\infty - \infty$, kalikan sekawannya atau cek $a = p \implies \frac{b - q}{2\sqrt{a}}$.

**Contoh Soal 2:** Hitung nilai dari $\lim_{x \to 0} \frac{1 - \cos 4x}{x \sin 2x}$.
1. Substitusi $x = 0 \to \frac{0}{0}$. Ubah $1 - \cos 4x = 2\sin^2 2x$:
   $$\lim_{x \to 0} \frac{2\sin 2x \cdot \sin 2x}{x \cdot \sin 2x} = 2 \lim_{x \to 0} \frac{\sin 2x}{x} = 2 \cdot 2 = \mathbf{4}$$

> **Kesalahan yang Sering Terjadi:** Menulis $\lim_{x \to 0} \frac{\cos ax}{bx} = \frac{a}{b}$ (padahal untuk $x \to 0$, $\cos 0 = 1$, sehingga $\frac{1}{0}$ bukan bentuk $0/0$ melainkan tak hingga!), serta tidak menyamakan argumen $(x - c)$ atau langsung menganggap $\frac{0}{0} = 1$.

**Rangkuman Inti:**
- Selalu substitusi langsung di awal; manipulasi aljabar hanya untuk bentuk tak tentu ($\frac{0}{0}, \frac{\infty}{\infty}, \infty - \infty$).
- Ubah $1 - \cos\theta$ menjadi $2\sin^2(\frac{\theta}{2})$ sebelum mencoret di limit trigonometri.`,
    },
  ],

  'sma12-turunan-fungsi': [
    {
      title: 'Definisi Turunan (Diferensial) sebagai Gradien Garis Singgung & Rumus Dasar [Tingkat Lanjut]',
      content_md: String.raw`**Turunan pertama** $f'(x) = \frac{dy}{dx}$ menyatakan laju perubahan sesaat sekaligus **gradien garis singgung** kurva $y = f(x)$ di titik tersebut:
$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

**Tabel Turunan Dasar:**
| Fungsi $y = f(x)$ | Turunan $y' = f'(x)$ | Fungsi $y = f(x)$ | Turunan $y' = f'(x)$ |
| :--- | :--- | :--- | :--- |
| $c$ (konstanta) | $0$ | $\sin x$ | $\cos x$ |
| $a x^n$ | $a \cdot n x^{n-1}$ | $\cos x$ | $-\sin x$ |
| $e^x$ | $e^x$ | $\tan x$ | $\sec^2 x$ |
| $\ln x$ | $\frac{1}{x}$ | $[u(x)]^n$ (Aturan Rantai) | $n[u(x)]^{n-1} \cdot u'(x)$ |`,
    },
    {
      title: 'Aturan Perkalian, Pembagian, Aturan Rantai & Uji Ekstrem Lokal',
      content_md: String.raw`Jika $u = u(x)$ dan $v = v(x)$ dapat diturunkan:
- **Aturan Perkalian ($u \cdot v$):** $(uv)' = u'v + uv'$.
- **Aturan Pembagian ($\frac{u}{v}$):** $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$.
- **Aturan Rantai (Komposisi $f(g(x))$):** $\frac{dy}{dx} = f'(g(x)) \cdot g'(x)$.

**Fungsi Naik, Turun & Titik Stasioner:**
- Fungsi **naik** jika $f'(x) > 0$; fungsi **turun** jika $f'(x) < 0$.
- **Titik stasioner** terjadi saat **$f'(x) = 0$** (diperiksa dengan turunan kedua $f''(x) < 0 \to$ **maksimum lokal**; $f''(x) > 0 \to$ **minimum lokal**).

**Contoh Soal 1:** Tentukan persamaan garis singgung kurva $y = x^3 - 3x + 4$ di titik $(2, 6)$!
1. Cari turunan pertama sebagai fungsi gradien: $y' = 3x^2 - 3$.
2. Hitung gradien di $x = 2$: $m = 3(2)^2 - 3 = 12 - 3 = 9$.
3. Susun persamaan garis melalui $(2, 6)$: $y - 6 = 9(x - 2) \implies \mathbf{y = 9x - 12}$.`,
    },
    {
      title: 'Aplikasi Optimasi Turunan & Kesalahan Lupa Aturan Rantai',
      content_md: String.raw`Dalam masalah optimasi nyata (memaksimumkan volume kotak tanpa tutup dari selembar karton, meminimumkan biaya produksi), bentuk fungsi tujuan $V(x)$ dalam **satu variabel**, tentukan titik stasioner $V'(x) = 0$, lalu cek batas intervalnya.

**Contoh Soal 2:** Tentukan turunan pertama dari $f(x) = \sin(3x^2 - 5)$!
1. Gunakan Aturan Rantai: turunkan fungsi luar ($\sin \to \cos$), lalu kalikan dengan turunan fungsi dalam ($3x^2 - 5 \to 6x$).
2. $f'(x) = \cos(3x^2 - 5) \cdot (6x) = \mathbf{6x\cos(3x^2 - 5)}$.

> **Kesalahan yang Sering Terjadi:** Menurunkan $(2x + 1)^5$ menjadi $5(2x + 1)^4$ saja dan **lupa mengalikan turunan dalamnya ($\times 2$)**! Selain itu, menulis turunan perkalian $(u\cdot v)' = u' \cdot v'$ serta salah tanda pada turunan $\cos x$ yang wajib bernilai **$-\sin x$**.

**Rangkuman Inti:**
- Turunan rantai wajib dikalikan turunan fungsi di dalamnya: $[f(g(x))]' = f'(g(x)) \cdot g'(x)$.
- Nilai maksimum/minimum atau stasioner selalu dicari saat **$f'(x) = 0$**.`,
    },
  ],

  'sma12-integral-fungsi': [
    {
      title: 'Integral sebagai Antiturunan (Tak Tentu) & Konstanta Integrasi +C [Tingkat Lanjut]',
      content_md: String.raw`**Integral Tak Tentu** adalah kebalikan dari diferensiasi (antiturunan). Karena turunan dari konstanta apa pun bernilai $0$, hasil integral tak tentu selalu menyertakan konstanta sembarang **$+ C$**:

$$\int a x^n\,dx = \frac{a}{n + 1}x^{n + 1} + C \qquad (n \neq -1)$$

- Khusus $n = -1$: $\int \frac{1}{x}\,dx = \ln|x| + C$.
- $\int \sin(ax+b)\,dx = -\frac{1}{a}\cos(ax+b) + C$
- $\int \cos(ax+b)\,dx = \frac{1}{a}\sin(ax+b) + C$
- $\int e^{ax}\,dx = \frac{1}{a}e^{ax} + C$`,
    },
    {
      title: 'Teknik Substitusi, Integral Parsial & Teorema Dasar Kalkulus (Integral Tentu)',
      content_md: String.raw`1. **Integral Substitusi:** Dipakai bila muncul bentuk $\int f(g(x)) \cdot g'(x)\,dx$: misalkan $u = g(x) \Rightarrow du = g'(x)\,dx$.
2. **Integral Parsial ($\int u\,dv = uv - \int v\,du$):** Dipakai untuk perkalian dua fungsi berbeda jenis (misal aljabar $\times$ trigonometri atau $\times$ eksponen).
3. **Integral Tentu (Teorema Dasar Kalkulus):** Jika $F'(x) = f(x)$, maka:
   $$\int_{a}^{b} f(x)\,dx = \Big[F(x)\Big]_{a}^{b} = F(b) - F(a)$$
   *(Pada integral tentu, konstanta $C$ saling menghilangkan).*

**Contoh Soal 1:** Hitunglah nilai integral tentu $\int_{1}^{3} (3x^2 - 4x + 2)\,dx$.
1. Cari antiturunannya: $F(x) = \frac{3}{3}x^3 - \frac{4}{2}x^2 + 2x = x^3 - 2x^2 + 2x$.
2. Evaluasi batas atas $3$ dikurangi batas bawah $1$:
   $$F(3) - F(1) = (27 - 18 + 6) - (1 - 2 + 2) = 15 - 1 = \mathbf{14}$$`,
    },
    {
      title: 'Aplikasi Luas Daerah & Volume Benda Putar serta Kesalahan Tanda Sin/Cos',
      content_md: String.raw`Aplikasi geometris utama integral tentu:
- **Luas Daerah di antara dua kurva** $y_{\text{atas}}$ dan $y_{\text{bawah}}$ pada $[a, b]$:
  $$L = \int_{a}^{b} (y_{\text{atas}} - y_{\text{bawah}})\,dx$$
- **Volume Benda Putar mengelilingi sumbu-$X$** sejauh $360^\circ$:
  $$V = \pi \int_{a}^{b} \Big([f(x)]^2 - [g(x)]^2\Big)\,dx$$

**Contoh Soal 2:** Hitunglah integral substitusi $\int 6x(x^2 + 1)^4\,dx$!
1. Misalkan $u = x^2 + 1$, maka $\frac{du}{dx} = 2x \Rightarrow 6x\,dx = 3\,du$.
2. Integralkan dalam $u$: $\int 3u^4\,du = \frac{3}{5}u^5 + C = \mathbf{\frac{3}{5}(x^2 + 1)^5 + C}$.

> **Kesalahan yang Sering Terjadi:** Tertukar tanda integrasi trigonometri ($\int \sin x\,dx$ dikira $+\cos x$, padahal **$-\cos x + C$** karena turunan $\cos x$ adalah $-\sin x$!), lupa menulis $+C$ pada integral tak tentu, serta menulis rumus volume benda putar dua kurva sebagai $\pi \int (f - g)^2\,dx$ alih-alih **$\pi \int (f^2 - g^2)\,dx$**.

**Rangkuman Inti:**
- Pangkat integral naik $1$ dan dibagi pangkat baru ($\frac{a}{n+1}x^{n+1} + C$ untuk $n \neq -1$).
- Integral tentu: $F(\text{batas atas}) - F(\text{batas bawah})$; volume benda putar: $\pi\int (y_{\text{luar}}^2 - y_{\text{dalam}}^2)\,dx$.`,
    },
  ],
};

module.exports = { SMA_K10_K12_CONCEPTS };
