/**
 * Generator 480 Soal Bergambar (240) & Soal Cerita (240) untuk 40 Topik SMP - SMA (Kelas 7 - 12).
 * Setiap topik menghasilkan 6 Soal Bergambar (`visual`) + 6 Soal Cerita (`story`).
 */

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

function fmtFrac(n, d) {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  const nn = n / g;
  const dd = d / g;
  return dd === 1 ? `${nn}` : `${nn}/${dd}`;
}

function fmtRp(n) {
  return 'Rp' + Number(n).toLocaleString('id-ID').replace(/,/g, '.');
}

function diagramBlock(spec) {
  return '```diagram\n' + JSON.stringify(spec) + '\n```';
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

function makeItem(topic, cid, style, k, obj, rng) {
  const diff = obj.difficulty || (k % 3 === 0 ? 'easy' : k % 3 === 1 ? 'medium' : 'hard');
  const qType = obj.question_type || (k % 5 === 4 ? 'short_answer' : 'mcq');
  const ans = String(obj.correct_answer);
  return {
    topic_id: topic.id,
    curriculum_id: cid,
    difficulty: diff,
    question_type: qType,
    question_style: style,
    body_md: obj.body_md,
    options: qType === 'short_answer' ? null : buildOptions(ans, obj.distractors || [], rng),
    correct_answer: ans,
    hints: obj.hints,
    standard_sec: obj.standard_sec || (style === 'story' ? 55 : 45),
    standard_md: obj.standard_md,
    trick_sec: obj.trick_sec || 14,
    trick_md: obj.trick_md,
  };
}

function buildSmpSmaVisual(topic, k, rng) {
  const cid = topic.curricula[k % topic.curricula.length];
  const wrap = (obj) => makeItem(topic, cid, 'visual', k, obj, rng);

  switch (topic.kind) {
    case 's7_bulat_rasional': {
      const start = -6 + k;
      const jump = 4 + k * 2;
      const ans = start + jump;
      return wrap({
        body_md: `Perhatikan garis bilangan di bawah ini! Nilai bilangan bulat di titik akhir setelah bergeser $+${jump}$ dari $${start}$ adalah ...\n\n${diagramBlock({
          type: 'illustration',
          kind: 'number_line',
          min: -10,
          max: 14,
          step: 2,
          start,
          delta: jump,
          caption: 'Pergeseran pada garis bilangan bulat',
        })}`,
        distractors: [start - jump, ans + 2, -ans],
        correct_answer: ans,
        hints: [`Titik awal = ${start}, bergerak ke kanan ${jump} satuan.`],
        standard_md: `$$${start} + ${jump} = ${ans}$$`,
        trick_md: `Selisih mutlak $${jump} - ${Math.abs(start)} = ${ans}$.`,
      });
    }

    case 's7_rasio': {
      const top = 3 + k;
      const bot = 5 + k;
      const total = (top + bot) * 5;
      const ans = top * 5;
      return wrap({
        body_md: `Perhatikan model pita rasio perbandingan peserta Klub A dan Klub B ($${top} : ${bot}$) untuk total **$${total}$ siswa** di bawah ini! Banyak siswa pada Klub A adalah ...\n\n${diagramBlock({
          type: 'illustration',
          kind: 'fraction',
          bars: [
            { label: 'Klub A', parts: top + bot, shaded: top },
            { label: 'Klub B', parts: top + bot, shaded: bot },
          ],
          caption: `Perbandingan A : B = ${top} : ${bot} dengan total ${total} siswa`,
        })}`,
        distractors: [bot * 5, total, ans + 5],
        correct_answer: ans,
        hints: [`Jumlah seluruh bagian = ${top} + ${bot} = ${top + bot}.`, 'Nilai 1 bagian = 5 siswa.'],
        standard_md: `$$\\frac{${top}}{${top + bot}} \\times ${total} = ${ans}\\text{ siswa}$$`,
        trick_md: `$1\\text{ kotak} = 5$, jadi $${top} \\times 5 = ${ans}$.`,
      });
    }

    case 's7_aljabar':
    case 's7_plsv': {
      const x = 3 + k;
      const w = x + 4;
      const h = 5 + (k % 3);
      const K = 2 * (w + h);
      return wrap({
        body_md: `Perhatikan gambar persegi panjang di bawah ini! Jika panjangnya $(x + 4)\\text{ cm}$, lebarnya $${h}\\text{ cm}$, dan kelilingnya adalah **$${K}\\text{ cm}$**, berapakah nilai $x$?\n\n${diagramBlock({
          type: 'rectangle',
          w: 16,
          h: 9,
          labelW: 'x + 4',
          labelH: String(h),
          unit: 'cm',
          caption: `Keliling persegi panjang = ${K} cm`,
        })}`,
        distractors: [x + 2, Math.max(1, x - 2), x + 4],
        correct_answer: x,
        hints: [`Setengah keliling = ${K} ÷ 2 = ${K / 2}.`, `Selesaikan (x + 4) + ${h} = ${K / 2}.`],
        standard_md: `$$2((x + 4) + ${h}) = ${K} \\implies x + ${h + 4} = ${K / 2} \\implies x = ${x}$$`,
        trick_md: `$x = \\frac{${K}}{2} - ${h + 4} = ${x}$.`,
      });
    }

    case 's7_garis_sudut': {
      const deg = 55 + k * 8;
      const isParallel = k % 2 === 0;
      const ans = isParallel ? deg : 180 - deg;
      return wrap({
        body_md: isParallel
          ? `Perhatikan dua garis sejajar yang dipotong garis transversal pada gambar berikut! Besar sudut sehadap $x$ adalah ...\n\n${diagramBlock({
              type: 'angle',
              variant: 'parallel',
              deg,
              label1: `${deg}°`,
              label2: 'x°',
              caption: 'Dua garis sejajar dipotong garis transversal',
            })}`
          : `Perhatikan gambar dua sudut saling berpelurus berikut! Jika salah satu sudutnya $${deg}^\\circ$, berapakah besar sudut $x$?\n\n${diagramBlock({
              type: 'angle',
              variant: 'supplementary',
              deg,
              label1: `${deg}°`,
              label2: 'x°',
              caption: 'Kedua sudut membentuk garis lurus',
            })}`,
        distractors: [isParallel ? 180 - deg : deg, ans + 15, Math.abs(90 - deg)],
        correct_answer: ans,
        hints: [isParallel ? 'Sudut sehadap pada garis sejajar besarnya sama.' : 'Jumlah dua sudut berpelurus = 180°.'],
        standard_md: isParallel ? `Karena sehadap, $x = ${deg}^\\circ$.` : `$$x = 180^\\circ - ${deg}^\\circ = ${ans}^\\circ$$`,
        trick_md: isParallel ? `Sudut sehadap langsung sama ($${deg}^\\circ$).` : `$180 - ${deg} = ${ans}^\\circ$.`,
      });
    }

    case 's7_kesebangunan': {
      const ad = 4 + (k % 3) * 2;
      const db = 2 + (k % 3);
      const ab = ad + db;
      const de = ad * 2;
      const bc = ab * 2;
      return wrap({
        body_md: `Pada segitiga pada gambar di bawah ini, garis sejajar bagian tengah ($DE$) membagi sisi miring $AD = ${ad}\\text{ cm}$ dan $DB = ${db}\\text{ cm}$. Jika panjang alas bawah $BC = ${bc}\\text{ cm}$, berapakah panjang garis $DE$ (dalam cm)?\n\n${diagramBlock({
          type: 'triangle',
          base: bc,
          sideL: `AD=${ad}, DB=${db}`,
          parallelRatio: Number((ad / ab).toFixed(2)),
          parallelLabel: 'DE = ?',
          unit: 'cm',
          caption: 'Segitiga sebangun ΔADE ~ ΔABC (DE sejajar BC)',
        })}`,
        distractors: [Math.round((ad / db) * bc), de + 3, bc - ad],
        correct_answer: de,
        hints: [`Total sisi utuh AB = ${ad} + ${db} = ${ab} cm.`, 'Gunakan perbandingan AD / AB = DE / BC.'],
        standard_md: `$$\\frac{${ad}}{${ab}} = \\frac{DE}{${bc}} \\implies DE = ${de}\\text{ cm}$$`,
        trick_md: `Skala segitiga kecil ke besar $= \\frac{${ad}}{${ab}} \\Rightarrow ${de}\\text{ cm}$.`,
      });
    }

    case 's7_data':
    case 's8_stat_peluang':
    case 's9_peluang_fh':
    case 'a10_stat_peluang': {
      const v1 = 20 + k * 5;
      const v2 = 30 + k * 5;
      const v3 = 15 + k * 5;
      const v4 = 35 + k * 5;
      const total = v1 + v2 + v3 + v4;
      const askProb = topic.kind.includes('peluang');
      const ans = askProb ? fmtFrac(v2, total) : `${Math.round((v4 / total) * 360)}°`;
      return wrap({
        question_type: 'mcq',
        body_md: askProb
          ? `Perhatikan diagram batang jumlah peserta kegiatan berikut! Jika dipilih $1$ orang secara acak, peluang terpilihnya peserta kelompok **B** adalah ...\n\n${diagramBlock({
              type: 'chart',
              kind: 'bar',
              title: 'Peserta Kegiatan Sekolah',
              items: [
                { label: 'A', value: v1 },
                { label: 'B', value: v2 },
                { label: 'C', value: v3 },
                { label: 'D', value: v4 },
              ],
              caption: `Total peserta = ${total} orang`,
            })}`
          : `Perhatikan diagram lingkaran pembagian minat olahraga berikut (total $${total}$ siswa)! Berapa derajat besar sudut pusat juring kategori **D**?\n\n${diagramBlock({
              type: 'chart',
              kind: 'pie',
              title: 'Distribusi Pilihan Siswa',
              items: [
                { label: 'A', value: v1, display: `${v1}` },
                { label: 'B', value: v2, display: `${v2}` },
                { label: 'C', value: v3, display: `${v3}` },
                { label: 'D', value: v4, display: `${v4}` },
              ],
              caption: `Total siswa = ${total} orang`,
            })}`,
        distractors: askProb
          ? [fmtFrac(v1, total), fmtFrac(v3, total), fmtFrac(v4, total)]
          : [`${Math.round((v1 / total) * 360)}°`, `${Math.round((v2 / total) * 360)}°`, `${Math.round((v4 / total) * 100)}°`],
        correct_answer: ans,
        hints: [`Total keseluruhan data = ${total}.`],
        standard_md: askProb
          ? `$$P(B) = \\frac{${v2}}{${total}} = ${ans}$$`
          : `$$\\theta_D = \\frac{${v4}}{${total}} \\times 360^\\circ = ${ans}$$`,
        trick_md: askProb ? `Rasio bagian B per total $\\Rightarrow$ **${ans}**.` : `Kalikan proporsi dengan $360^\\circ \\Rightarrow$ **${ans}**.`,
      });
    }

    case 's8_pythagoras':
    case 's8_pangkat_akar': {
      const triples = [
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [9, 12, 15],
        [7, 24, 25],
        [10, 24, 26],
      ];
      const [a, b, c] = triples[k % triples.length];
      const findHyp = k % 2 === 0;
      const ans = findHyp ? c : b;
      return wrap({
        body_md: findHyp
          ? `Perhatikan segitiga siku-siku pada gambar berikut! Hitunglah panjang sisi miring (hipotenusa) tersebut!\n\n${diagramBlock({
              type: 'triangle_right',
              a,
              b,
              c: '?',
              unit: 'cm',
              caption: 'Segitiga siku-siku dengan sisi penyiku diketahui',
            })}`
          : `Perhatikan segitiga siku-siku pada gambar berikut! Jika alasnya $${a}\\text{ cm}$ dan sisi miringnya $${c}\\text{ cm}$, hitunglah tinggi segitiga ($t$)!\n\n${diagramBlock({
              type: 'triangle_right',
              a,
              b: '?',
              c,
              unit: 'cm',
              caption: 'Hipotenusa diketahui, cari sisi tegak',
            })}`,
        distractors: [ans + 2, Math.max(1, ans - 2), findHyp ? a + b : c - a],
        correct_answer: ans,
        hints: [findHyp ? `Gunakan c² = a² + b².` : `Gunakan b² = c² - a².`],
        standard_md: findHyp
          ? `$$c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}} = ${c}\\text{ cm}$$`
          : `$$b = \\sqrt{${c}^2 - ${a}^2} = \\sqrt{${c * c - a * a}} = ${b}\\text{ cm}$$`,
        trick_md: `**Triple Pythagoras (${a}, ${b}, ${c}):** langsung **${ans}**.`,
      });
    }

    case 's8_garis_lurus':
    case 's8_relasi_fungsi':
    case 's8_spldv':
    case 's9_spldv_lanjut': {
      const m = k % 2 === 0 ? 2 : 1;
      const c = 1 + (k % 3);
      const x1 = 1, y1 = m * x1 + c;
      const x2 = 3, y2 = m * x2 + c;
      const askM = topic.kind === 's8_garis_lurus';
      const ans = askM ? m : m * 4 + c;
      return wrap({
        body_md:
          (askM
            ? `Amati garis lurus yang melewati titik $A(${x1}, ${y1})$ dan $B(${x2}, ${y2})$ pada grafik Kartesius berikut! Gradien ($m$) garis tersebut adalah ...`
            : `Berdasarkan grafik fungsi linear pada bidang Kartesius di bawah ini yang melalui $A(${x1}, ${y1})$ dan $B(${x2}, ${y2})$, nilai $f(4)$ adalah ...`) +
          `\n\n${diagramBlock({
              type: 'cartesian',
              xMin: -2,
              xMax: 6,
              yMin: -2,
              yMax: 10,
              lines: [{ m, c }],
              points: [
                { x: x1, y: y1, label: `A(${x1},${y1})`, color: '#0284c7' },
                { x: x2, y: y2, label: `B(${x2},${y2})`, color: '#10b981' },
              ],
              caption: 'Grafik fungsi/garis linear pada bidang Kartesius',
            })}`,
        distractors: [ans + 1, Math.max(1, ans - 1), ans + 2],
        correct_answer: ans,
        hints: [`Hitung gradien m = (${y2} - ${y1}) / (${x2} - ${x1}) = ${m}.`],
        standard_md: askM
          ? `$$m = \\frac{${y2} - ${y1}}{${x2} - ${x1}} = ${m}$$`
          : `Persamaan garisnya $f(x) = ${m === 1 ? '' : m}x + ${c}$, sehingga $f(4) = ${ans}$.`,
        trick_md: askM ? `$\\Delta y / \\Delta x = ${y2 - y1}/${x2 - x1} = ${m}$.` : `Dari $x=3$ ke $x=4$ naik $+${m} \\Rightarrow ${y2} + ${m} = ${ans}$.`,
      });
    }

    case 's9_bangun_ruang': {
      if (k % 2 === 0) {
        const r = 6;
        const t = 8 + (k % 3) * 0; // (6, 8, 10) or (3,4,5) scaled
        const mult = 1 + (k % 3);
        const rr = 3 * mult;
        const tt = 4 * mult;
        const ss = 5 * mult;
        const ans = `${rr * ss}π`;
        return wrap({
          question_type: 'mcq',
          body_md: `Perhatikan gambar kerucut di bawah ini! Jika jari-jari alas $r = ${rr}\\text{ cm}$ dan tinggi tegak $t = ${tt}\\text{ cm}$, luas selimut kerucut tersebut (dalam $\\pi$) adalah ...\n\n${diagramBlock({
            type: 'cone',
            r: rr,
            t: tt,
            unit: 'cm',
            caption: `Kerucut dengan r = ${rr} cm dan t = ${tt} cm`,
          })}`,
          distractors: [`${rr * tt}π`, `${rr * (rr + ss)}π`, `${2 * rr * ss}π`],
          correct_answer: ans,
          hints: [`Cari garis pelukis s = √(${rr}² + ${tt}²) = ${ss} cm.`, 'Luas selimut = π × r × s.'],
          standard_md: `$$s = ${ss}\\text{ cm} \\implies L_{\\text{selimut}} = \\pi(${rr})(${ss}) = \\mathbf{${ans}}$$`,
          trick_md: `Triple $(${rr}, ${tt}, ${ss}) \\Rightarrow \\pi r s = \\mathbf{${ans}}$.`,
        });
      }
      const r = 3 + (k % 4) * 3;
      const ans = `${Math.round((4 / 3) * r * r * r)}π`;
      return wrap({
        question_type: 'mcq',
        body_md: `Amati gambar bangun ruang bola berikut dengan jari-jari $r = ${r}\\text{ cm}$! Volume bola tersebut dalam $\\pi$ adalah ...\n\n${diagramBlock({
          type: 'sphere',
          r,
          unit: 'cm',
          caption: `Bola pejal berjari-jari r = ${r} cm`,
        })}`,
        distractors: [`${4 * r * r}π`, `${r * r * r}π`, `${Math.round((2 / 3) * r * r * r)}π`],
        correct_answer: ans,
        hints: ['Volume bola = (4/3) × π × r³.'],
        standard_md: `$$V = \\frac{4}{3}\\pi (${r})^3 = \\mathbf{${ans}}$$`,
        trick_md: `Masukkan $r = ${r}$ ke $\\frac{4}{3}\\pi r^3 \\Rightarrow$ **${ans}**.`,
      });
    }

    case 's9_transformasi':
    case 'a11_trans_matriks':
    case 'a12_trans_fungsi': {
      const px = 2 + (k % 3);
      const py = 1 + (k % 3);
      const dx = 3;
      const dy = 2;
      const ans = `(${px + dx}, ${py + dy})`;
      return wrap({
        question_type: 'mcq',
        body_md: `Perhatikan bidang koordinat berikut! Jika titik $P(${px}, ${py})$ digeser (translasi) $T\\binom{${dx}}{${dy}}$ menuju $P'$, koordinat bayangan $P'$ adalah ...\n\n${diagramBlock({
          type: 'cartesian',
          xMin: -1,
          xMax: 8,
          yMin: -1,
          yMax: 7,
          points: [
            { x: px, y: py, label: `P(${px},${py})`, color: '#0284c7' },
            { x: px + dx, y: py + dy, label: `P'(?, ?)`, color: '#f59e0b' },
          ],
          segments: [{ x1: px, y1: py, x2: px + dx, y2: py + dy }],
          caption: `Translasi T(${dx}, ${dy}) dari titik P`,
        })}`,
        distractors: [`(${px - dx}, ${py - dy})`, `(${py + dy}, ${px + dx})`, `(${px + dy}, ${py + dx})`],
        correct_answer: ans,
        hints: [`x' = ${px} + ${dx}, y' = ${py} + ${dy}.`],
        standard_md: `$$P' = (${px} + ${dx},\\; ${py} + ${dy}) = \\mathbf{${ans}}$$`,
        trick_md: `Tambah komponen sejajar: **${ans}**.`,
      });
    }

    case 's9_kuadrat':
    case 'a10_fungsi_kuadrat': {
      const h = 1 + (k % 3);
      const v = -(1 + (k % 3));
      const a = 1;
      const xAsk = h + 2;
      const ans = a * (xAsk - h) * (xAsk - h) + v;
      return wrap({
        body_md: `Perhatikan grafik parabola dengan titik puncak $P(${h}, ${v})$ pada bidang Kartesius di bawah ini! Jika fungsi kuadrat tersebut berbentuk $f(x) = (x - ${h})^2 ${v}$, nilai $f(${xAsk})$ adalah ...\n\n${diagramBlock({
          type: 'cartesian',
          xMin: -2,
          xMax: 6,
          yMin: -5,
          yMax: 6,
          parabola: { a, b: -2 * a * h, c: a * h * h + v },
          points: [{ x: h, y: v, label: `Puncak (${h},${v})`, color: '#e11d48' }],
          caption: `Grafik parabola f(x) dengan puncak di (${h}, ${v})`,
        })}`,
        distractors: [ans + 2, v, ans - 2],
        correct_answer: ans,
        hints: [`Substitusi x = ${xAsk} ke rumus fungsi kuadrat.`],
        standard_md: `$$f(${xAsk}) = (${xAsk} - ${h})^2 ${v} = 4 ${v} = ${ans}$$`,
        trick_md: `Jarak ke sumbu simetri $= 2 \\Rightarrow 2^2 + (${v}) = ${ans}$.`,
      });
    }

    case 'a10_trig_dasar':
    case 'a11_trig_identitas': {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ];
      const [b, a, c] = triples[k % triples.length];
      const ans = fmtFrac(a, b);
      return wrap({
        question_type: 'mcq',
        body_md: `Perhatikan segitiga siku-siku pada gambar berikut dengan sudut lancip $\\theta$! Jika panjang sisi samping $= ${a}$ dan sisi depan $= ${b}$ (atau kebalikannya sesuai label gambar: alas $= ${b}$, tinggi tegak $= ${a}$), nilai **$\\tan\\theta$** adalah ...\n\n${diagramBlock({
          type: 'triangle_right',
          a: b,
          b: a,
          c,
          angleLabel: 'θ',
          caption: `Segitiga siku-siku dengan alas ${b}, tinggi ${a}, miring ${c}`,
        })}`,
        distractors: [fmtFrac(b, a), fmtFrac(a, c), fmtFrac(b, c)],
        correct_answer: ans,
        hints: [`tan θ = sisi depan (tinggi = ${a}) / sisi samping (alas = ${b}).`],
        standard_md: `$$\\tan\\theta = \\frac{\\text{depan}}{\\text{samping}} = \\mathbf{${ans}}$$`,
        trick_md: `**De-Sa:** $\\frac{${a}}{${b}} = \\mathbf{${ans}}$.`,
      });
    }

    case 'a11_lingkaran':
    case 'a12_busur_juring': {
      if (topic.kind === 'a11_lingkaran' && k % 2 === 0) {
        const centralDeg = 80 + k * 10;
        const ans = centralDeg / 2;
        return wrap({
          body_md: `Perhatikan gambar sudut pusat dan sudut keliling lingkaran yang menghadap busur yang sama di bawah ini! Jika besar sudut pusatnya $${centralDeg}^\\circ$, berapakah besar sudut keliling ($x$)?\n\n${diagramBlock({
            type: 'circle',
            mode: 'inscribed',
            centralDeg,
            centralLabel: `${centralDeg}°`,
            inscribedLabel: 'x°',
            caption: 'Sudut pusat dan sudut keliling menghadap busur sama',
          })}`,
          distractors: [centralDeg, centralDeg * 2, 180 - centralDeg],
          correct_answer: ans,
          hints: ['Sudut keliling = ½ × Sudut pusat jika menghadap busur yang sama.'],
          standard_md: `$$x = \\frac{1}{2} \\times ${centralDeg}^\\circ = ${ans}^\\circ$$`,
          trick_md: `Langsung bagi $2 \\Rightarrow ${ans}^\\circ$.`,
        });
      }
      const r = 7 * (1 + (k % 2));
      const deg = 90;
      const area = Math.round(((deg / 360) * 22 * r * r) / 7);
      return wrap({
        body_md: `Amati gambar juring lingkaran berjari-jari $r = ${r}\\text{ cm}$ dan bersudut pusat $${deg}^\\circ$ di bawah ini! Berapakah luas juring tersebut dalam $\\text{cm}^2$ ($\\pi = \\frac{22}{7}$)?\n\n${diagramBlock({
          type: 'circle',
          mode: 'sector',
          sectorDeg: deg,
          r,
          unit: 'cm',
          caption: `Juring lingkaran sudut ${deg}° dengan r = ${r} cm`,
        })}`,
        distractors: [area * 2, area * 4, Math.round(area / 2)],
        correct_answer: area,
        hints: ['Juring 90° merupakan ¼ bagian dari luas lingkaran penuh.'],
        standard_md: `$$L = \\frac{90^\\circ}{360^\\circ} \\times \\frac{22}{7} \\times ${r}^2 = \\mathbf{${area}\\text{ cm}^2}$$`,
        trick_md: `$\\frac{1}{4}$ luas lingkaran $= \\mathbf{${area}}$.`,
      });
    }

    case 'a11_bivariat': {
      const pts = [
        { x: 1, y: 3 + k },
        { x: 2, y: 5 + k },
        { x: 3, y: 7 + k },
        { x: 4, y: 9 + k },
        { x: 5, y: 11 + k },
      ];
      return wrap({
        question_type: 'mcq',
        body_md: `Perhatikan diagram pencar (scatter plot) di bawah ini antara jam belajar ($x$) dan skor kuis ($y$)! Jenis dan kekuatan korelasi linear yang tampak pada grafik adalah ...\n\n${diagramBlock({
          type: 'chart',
          kind: 'scatter',
          title: 'Diagram Pencar Jam Belajar vs Skor',
          points: pts,
          caption: 'Sebaran titik data bivariat',
        })}`,
        distractors: ['Korelasi negatif sempurna', 'Tidak ada korelasi (acak)', 'Korelasi negatif lemah'],
        correct_answer: 'Korelasi positif kuat (sempurna)',
        hints: ['Amati arah kemiringan titik dari kiri bawah ke kanan atas.'],
        standard_md: `Saat $x$ naik $1$, $y$ naik konstan $+2$ tepat segaris lurus naik $\\Rightarrow$ **Korelasi positif kuat (sempurna)** ($r = +1$).`,
        trick_md: `Titik membentuk garis naik rapat sempurna $\\Rightarrow$ **Korelasi positif kuat (sempurna)**.`,
      });
    }

    case 'a12_irisan_kerucut': {
      const a = 4 + (k % 3);
      const b = 3;
      const ans = a * 2;
      return wrap({
        body_md: `Perhatikan grafik elips berpusat di $O(0,0)$ dengan setengah sumbu mayor mendatar $a = ${a}$ dan setengah sumbu minor tegak $b = ${b}$ pada gambar berikut! Panjang seluruh **sumbu mayor** elips tersebut adalah ...\n\n${diagramBlock({
          type: 'cartesian',
          xMin: -(a + 1),
          xMax: a + 1,
          yMin: -(b + 2),
          yMax: b + 2,
          conic: { kind: 'ellipse', a, b },
          points: [
            { x: a, y: 0, label: `(${a},0)`, color: '#e11d48' },
            { x: -a, y: 0, label: `(-${a},0)`, color: '#e11d48' },
          ],
          caption: `Elips x²/${a * a} + y²/${b * b} = 1`,
        })}`,
        distractors: [a, b * 2, a * b],
        correct_answer: ans,
        hints: ['Panjang sumbu mayor = 2a.'],
        standard_md: `Dengan $a = ${a}$, panjang sumbu mayor $= 2a = 2(${a}) = \\mathbf{${ans}}$.`,
        trick_md: `Ujung kiri ke ujung kanan $= ${a} - (-${a}) = ${ans}$.`,
      });
    }

    default: {
      // Polinomial, Matriks, Kompleks, Eksponen/Log, Barisan, Vektor, SPLTV, Kombinatorika, Limit, Turunan, Integral
      const a = 2 + (k % 3);
      const b = 1 + (k % 4);
      const x0 = 2 + (k % 3);
      const y0 = a * x0 * x0;
      const isAreaInt = topic.kind === 'a12_integral';
      const ans = isAreaInt ? Math.round((a * Math.pow(3, 3)) / 3) : 2 * a * x0;
      return wrap({
        body_md: isAreaInt
          ? `Perhatikan grafik parabola $f(x) = ${a}x^2$ pada bidang Kartesius berikut! Hitunglah luas daerah di bawah kurva dari $x = 0$ sampai $x = 3$!\n\n${diagramBlock({
              type: 'cartesian',
              xMin: -1,
              xMax: 4,
              yMin: -1,
              yMax: a * 10,
              parabola: { a, b: 0, c: 0 },
              points: [{ x: 3, y: a * 9, label: `(3, ${a * 9})`, color: '#0284c7' }],
              caption: `Kurva y = ${a}x² pada [0, 3]`,
            })}`
          : `Perhatikan grafik parabola $f(x) = ${a}x^2$ yang melalui titik $P(${x0}, ${y0})$ berikut! ${topic.kind === 'a12_turunan' ? `Tentukan gradien garis singgung kurva tepat di titik $x = ${x0}$!` : `Hitunglah nilai $2a \\cdot x_0$ dari grafik berkoefisien $a=${a}$ di $x_0=${x0}$!`}\n\n${diagramBlock({
              type: 'cartesian',
              xMin: -1,
              xMax: 5,
              yMin: -1,
              yMax: a * (x0 + 1) * (x0 + 1),
              parabola: { a, b: 0, c: 0 },
              points: [{ x: x0, y: y0, label: `P(${x0},${y0})`, color: '#e11d48' }],
              caption: `Kurva f(x) = ${a}x² melalui (${x0}, ${y0})`,
            })}`,
        distractors: [ans + b, Math.max(1, ans - b), a * x0],
        correct_answer: ans,
        hints: [isAreaInt ? 'Gunakan integral tentu ∫₀³ ax² dx = [a/3 x³]₀³.' : `Turunan f'(x) = ${2 * a}x, masukkan x = ${x0}.`],
        standard_md: isAreaInt
          ? `$$\\int_0^3 ${a}x^2\\,dx = \\left[\\frac{${a}}{3}x^3\\right]_0^3 = ${ans}$$`
          : `$$f'(${x0}) = ${2 * a}(${x0}) = ${ans}$$`,
        trick_md: isAreaInt ? `$\\frac{${a}}{3}\\cdot 27 = ${ans}$.` : `Kalikan $2(${a})(${x0}) = ${ans}$.`,
      });
    }
  }
}

function buildSmpSmaStory(topic, k, rng) {
  const cid = topic.curricula[k % topic.curricula.length];
  const wrap = (obj) => makeItem(topic, cid, 'story', k, obj, rng);

  if (topic.kind === 's7_rasio') {
    const pekerja = 12 + k * 2;
    const hari = 15;
    const targetHari = 10;
    const perlu = (pekerja * hari) / targetHari;
    const tambah = perlu - pekerja;
    return wrap({
      body_md: `Sebuah jembatan desa direncanakan selesai dibangun dalam waktu $${hari}$ hari oleh $${pekerja}$ orang pekerja. Karena harus segera dipakai sebelum musim panen, pekerjaan ditargetkan selesai dalam $${targetHari}$ hari. Berapa **tambahan pekerja** yang harus didatangkan?`,
      distractors: [perlu, tambah + 2, Math.max(1, tambah - 2)],
      correct_answer: tambah,
      hints: [`Hubungan berbalik nilai: ${pekerja} × ${hari} = P_total × ${targetHari}.`, 'Kurangi pekerja total dengan pekerja awal.'],
      standard_md: `$$P_{\\text{total}} = \\frac{${pekerja} \\times ${hari}}{${targetHari}} = ${perlu} \\implies \\text{Tambahan} = ${perlu} - ${pekerja} = ${tambah}\\text{ orang}$$`,
      trick_md: `Kali lurus lalu kurangi awal $\\Rightarrow ${tambah}$ pekerja.`,
    });
  }

  if (topic.kind === 's7_bulat_rasional' || topic.kind === 's7_aljabar' || topic.kind === 's7_plsv') {
    const suhuAwal = -5 - k;
    const naik = 3 * (4 + k);
    const akhir = suhuAwal + naik;
    return wrap({
      body_md: `Pada pagi hari suhu di puncak gunung tercatat $${suhuAwal}^\\circ\\text{C}$. Ketika matahari terbit hingga tengah hari, suhu udara naik sebesar $${naik}^\\circ\\text{C}$. Berapa derajat Celcius suhu udara saat tengah hari?`,
      distractors: [suhuAwal - naik, -akhir, akhir + 3],
      correct_answer: akhir,
      hints: ['Kenaikan suhu berarti menambahkan nilai positif pada suhu awal.'],
      standard_md: `$$${suhuAwal} + ${naik} = ${akhir}^\\circ\\text{C}$$`,
      trick_md: `Selisih $${naik} - ${Math.abs(suhuAwal)} = ${akhir}^\\circ\\text{C}$.`,
    });
  }

  if (topic.kind === 's7_garis_sudut' || topic.kind === 's7_kesebangunan') {
    const tAnak = 150; // cm = 1.5 m
    const bAnak = 2;
    const bTiang = 8 + k * 2;
    const ans = (1.5 * bTiang) / bAnak;
    const ansStr = Number.isInteger(ans) ? String(ans) : String(ans).replace('.', ',');
    return wrap({
      question_type: 'mcq',
      body_md: `Seorang siswa SMP bertinggi badan $1{,}5\\text{ m}$ ($${tAnak}\\text{ cm}$) berdiri di halaman sekolah dan menghasilkan bayangan sepanjang $${bAnak}\\text{ m}$. Pada waktu yang bersamaan, panjang bayangan tiang bendera sekolah adalah $${bTiang}\\text{ m}$. Berapa meter tinggi tiang bendera tersebut?`,
      distractors: [`${ans + 1.5}`, `${ans + 3}`, `${bTiang * 1.5}`].map((s) => s.replace('.', ',')),
      correct_answer: ansStr,
      hints: ['Gunakan perbandingan segitiga sebangun: Tinggi Tiang / Bayangan Tiang = Tinggi Siswa / Bayangan Siswa.'],
      standard_md: `$$\\frac{t}{${bTiang}} = \\frac{1{,}5}{${bAnak}} \\implies t = \\mathbf{${ansStr}\\text{ m}}$$`,
      trick_md: `Rasio tinggi ke bayangan $= 0{,}75 \\Rightarrow 0{,}75 \\times ${bTiang} = \\mathbf{${ansStr}\\text{ m}}$.`,
    });
  }

  if (topic.kind === 's7_data' || topic.kind === 's8_stat_peluang' || topic.kind === 'a10_stat_peluang' || topic.kind === 'a11_bivariat') {
    const n1 = 10;
    const m1 = 76 + k;
    const n2 = 15;
    const m2 = 86 + k;
    const ans = (n1 * m1 + n2 * m2) / (n1 + n2);
    return wrap({
      body_md: `Nilai rata-rata ujian Matematika kelas A yang berisi $${n1}$ siswa adalah $${m1}$, sedangkan nilai rata-rata kelas B yang berisi $${n2}$ siswa adalah $${m2}$. Berapakah nilai rata-rata gabungan seluruh $25$ siswa tersebut?`,
      distractors: [(m1 + m2) / 2, ans + 1, ans - 2],
      correct_answer: ans,
      hints: [`Total nilai A = ${n1} × ${m1} dan B = ${n2} × ${m2}.`, 'Bagi jumlah total nilai dengan 25.'],
      standard_md: `$$\\bar{x}_{\\text{gab}} = \\frac{${n1 * m1} + ${n2 * m2}}{25} = \\frac{${n1 * m1 + n2 * m2}}{25} = ${ans}$$`,
      trick_md: `Perbandingan siswa $2:3 \\Rightarrow ${m1} + \\frac{3}{5}(${m2 - m1}) = ${ans}$.`,
    });
  }

  if (topic.kind === 's8_pythagoras') {
    const u = 6 * (1 + (k % 3));
    const t = 8 * (1 + (k % 3));
    const ans = 10 * (1 + (k % 3));
    return wrap({
      body_md: `Sebuah kapal nelayan berlayar lurus ke arah **Utara** sejauh $${u}\\text{ km}$, lalu berbelok tegak lurus ke arah **Timur** sejauh $${t}\\text{ km}$. Berapakah jarak terpendek (garis lurus) kapal sekarang dari pelabuhan awal?`,
      distractors: [u + t, Math.abs(t - u), ans + 2],
      correct_answer: ans,
      hints: ['Utara dan Timur saling tegak lurus (90°), membentuk segitiga siku-siku.'],
      standard_md: `$$d = \\sqrt{${u}^2 + ${t}^2} = \\sqrt{${u * u + t * t}} = ${ans}\\text{ km}$$`,
      trick_md: `Kelipatan Triple $(6, 8, 10) \\Rightarrow ${ans}\\text{ km}$.`,
    });
  }

  if (topic.kind === 's8_spldv' || topic.kind === 's9_spldv_lanjut' || topic.kind === 'a10_spltv') {
    const buku = 5000 + (k % 3) * 1000;
    const pena = 3000;
    const tot1 = 2 * buku + 3 * pena;
    const tot2 = 3 * buku + 2 * pena;
    const ans = buku + pena;
    return wrap({
      question_type: 'mcq',
      body_md: `Rani membeli $2$ buku tulis dan $3$ pulpen di koperasi sekolah seharga ${fmtRp(tot1)}, sedangkan Dika membeli $3$ buku tulis dan $2$ pulpen yang sama seharga ${fmtRp(tot2)}. Berapakah harga **$1$ buku tulis dan $1$ pulpen** jika dibeli bersama?`,
      distractors: [fmtRp(buku), fmtRp(pena), fmtRp(ans + 1000)],
      correct_answer: fmtRp(ans),
      hints: [`Jumlahkan kedua persamaan menjadi 5 buku + 5 pulpen = ${fmtRp(tot1 + tot2)}.`],
      standard_md: `Dari SPLDV didapat harga buku $= ${fmtRp(buku)}$, pulpen $= ${fmtRp(pena)}$, jumlahnya **${fmtRp(ans)}**.`,
      trick_md: `**Jumlah Simetris:** $\\frac{${tot1 + tot2}}{5} = ${fmtRp(ans)}$.`,
    });
  }

  if (topic.kind === 's9_bangun_ruang') {
    const r = 7;
    const tTab = 20 + k * 2;
    const liter = (154 * tTab) / 1000;
    const literStr = String(liter).replace('.', ',');
    return wrap({
      question_type: 'mcq',
      body_md: `Sebuah drum air berbentuk tabung memiliki jari-jari alas $${r}\\text{ cm}$ ($\\pi = \\frac{22}{7}$) dan tinggi $${tTab}\\text{ cm}$ (atau anggap berjari-jari $7\\text{ dm}$ dan tinggi $${tTab / 10}\\text{ dm}$). Berapa **liter** volume penuh tangki air berjari-jari $7\\text{ dm}$ dan tinggi $${tTab / 10}\\text{ dm}$?`,
      distractors: [`${154 * (tTab / 10) + 154}`, `${44 * (tTab / 10)}`, `${154 * (tTab / 10) * 2}`],
      correct_answer: String(154 * (tTab / 10)),
      hints: ['1 liter = 1 dm³.', 'Volume tabung = (22/7) × 7² × tinggi (dm).'],
      standard_md: `$$V = \\frac{22}{7} \\times 7^2 \\times ${tTab / 10} = 154 \\times ${tTab / 10} = \\mathbf{${154 * (tTab / 10)}\\text{ liter}}$$`,
      trick_md: `Luas alas $154\\text{ dm}^2 \\times ${tTab / 10} = ${154 * (tTab / 10)}$ liter.`,
    });
  }

  if (topic.kind === 's9_kuadrat' || topic.kind === 'a10_fungsi_kuadrat') {
    const kelilingHalf = 24 + k * 4;
    const maxSide = kelilingHalf / 2;
    const ans = maxSide * maxSide;
    return wrap({
      body_md: `Pak Hendra memiliki kawat sepanjang $${kelilingHalf * 2}\\text{ m}$ untuk memagari kebun cabai berbentuk persegi panjang secara tertutup ($4$ sisi). Berapakah **luas maksimum** kebun yang dapat dipagari oleh kawat tersebut (dalam $\\text{m}^2$)?`,
      distractors: [ans - 25, kelilingHalf * 2, ans + 36],
      correct_answer: ans,
      hints: [`2(p + l) = ${kelilingHalf * 2} ⇒ p + l = ${kelilingHalf}.`, `Luas maksimum tercapai saat p = l = ${maxSide}.`],
      standard_md: `$L(x) = x(${kelilingHalf} - x) = -x^2 + ${kelilingHalf}x$, puncak di $x_p = ${maxSide} \\implies L_{\\max} = ${maxSide}^2 = ${ans}\\text{ m}^2$.`,
      trick_md: `Luas persegi panjang terbesar selalu berbentuk persegi: $(K/4)^2 = ${maxSide}^2 = ${ans}$.`,
    });
  }

  if (topic.kind === 's9_peluang_fh' || topic.kind === 'a12_kombinatorika') {
    const nLempar = 240 + k * 60;
    const ans = nLempar / 3;
    return wrap({
      body_md: `Dalam sebuah percobaan peluang, sebuah dadu bersisi enam setimbang dilambungkan sebanyak $${nLempar}$ kali. Berapa kalikah **frekuensi harapan** munculnya mata dadu **kelipatan $3$**?`,
      distractors: [nLempar / 2, nLempar / 6, ans + 20],
      correct_answer: ans,
      hints: ['Kelipatan 3 pada dadu ada 2 angka: {3, 6}.', 'Peluang = 2/6 = 1/3.'],
      standard_md: `$$F_h = \\frac{2}{6} \\times ${nLempar} = \\frac{1}{3} \\times ${nLempar} = ${ans}\\text{ kali}$$`,
      trick_md: `Bagi tiga jumlah pelemparan: $${nLempar} \\div 3 = ${ans}$.`,
    });
  }

  if (topic.kind === 'a10_eks_log') {
    const n0 = 100 * (1 + (k % 3));
    const cycles = 3 + (k % 3);
    const totalMin = cycles * 20;
    const ans = n0 * Math.pow(2, cycles);
    return wrap({
      body_md: `Di laboratorium biologi, sebanyak $${n0}$ bakteri awal membelah diri menjadi **dua kali lipat** setiap $20$ menit. Berapa jumlah bakteri setelah **${totalMin} menit**?`,
      distractors: [n0 * cycles * 2, ans / 2, ans * 2],
      correct_answer: ans,
      hints: [`Banyak pembelahan = ${totalMin} / 20 = ${cycles} kali.`, `Gunakan N = ${n0} × 2^${cycles}.`],
      standard_md: `$$N = ${n0} \\times 2^{${cycles}} = ${n0} \\times ${Math.pow(2, cycles)} = ${ans}\\text{ bakteri}$$`,
      trick_md: `Gandakan $${n0}$ sebanyak $${cycles}$ kali $\\Rightarrow ${ans}$.`,
    });
  }

  if (topic.kind === 'a10_baris_deret') {
    const a = 40 + k * 10;
    const b = 5;
    const nRows = 10;
    const ans = (nRows / 2) * (2 * a + (nRows - 1) * b);
    return wrap({
      body_md: `Sebuah gedung pertunjukan menata kursi penonton dalam $10$ baris. Baris paling depan memuat $${a}$ kursi, dan setiap baris di belakangnya selalu bertambah $${b}$ kursi lebih banyak daripada baris di depannya. Berapakah kapasitas total kursi di gedung tersebut?`,
      distractors: [a + 9 * b, ans - 50, ans + 50],
      correct_answer: ans,
      hints: [`Deret aritmetika dengan a = ${a}, b = ${b}, n = 10.`],
      standard_md: `$$S_{10} = \\frac{10}{2}[2(${a}) + 9(${b})] = 5[${2 * a + 45}] = ${ans}\\text{ kursi}$$`,
      trick_md: `Rata-rata baris pertama ($${a}$) dan terakhir ($${a + 45}$) dikali $10 = ${ans}$.`,
    });
  }

  if (topic.kind === 'a10_trig_dasar' || topic.kind === 'a11_trig_identitas') {
    const jarak = 20 + k * 10;
    const tinggiAns = jarak;
    return wrap({
      body_md: `Seorang pengamat berdiri pada jarak mendatar $${jarak}\\text{ m}$ dari kaki sebuah mercusuar dan mengamati puncaknya dengan sudut elevasi $45^\\circ$ (tinggi mata pengamat diabaikan). Berapa meter tinggi mercusuar tersebut?`,
      distractors: [jarak * 2, Math.round(jarak / 2), jarak + 10],
      correct_answer: tinggiAns,
      hints: ['Gunakan tan 45° = tinggi / jarak mendatar.', 'Ingat tan 45° = 1.'],
      standard_md: `$$t = ${jarak} \\cdot \\tan 45^\\circ = ${jarak} \\times 1 = ${tinggiAns}\\text{ m}$$`,
      trick_md: `Sudut elevasi $45^\\circ \\Rightarrow$ tinggi **sama persis** dengan jarak datar ($${tinggiAns}\\text{ m}$).`,
    });
  }

  if (topic.kind === 'a11_matriks') {
    const rotiA = 4 + (k % 3);
    const rotiB = 3 + (k % 2);
    const h1 = 6000;
    const h2 = 8000;
    const ans = rotiA * h1 + rotiB * h2;
    return wrap({
      body_md: `Toko kue mencatat penjualan hari Senin ($${rotiA}$ roti cokelat dan $${rotiB}$ roti keju) sebagai matriks baris $\\begin{pmatrix} ${rotiA} & ${rotiB} \\end{pmatrix}$, serta daftar harga satuan $\\begin{pmatrix} ${h1} \\\\ ${h2} \\end{pmatrix}$. Berapakah total pemasukan toko tersebut pada hari Senin (dalam rupiah, tulis angkanya saja)?`,
      distractors: [ans + 4000, rotiA * h2 + rotiB * h1, ans - 2000],
      correct_answer: ans,
      hints: ['Kalikan matriks baris (1×2) dengan matriks kolom (2×1).'],
      standard_md: `$$(${rotiA})(${h1}) + (${rotiB})(${h2}) = ${rotiA * h1} + ${rotiB * h2} = ${ans}$$`,
      trick_md: `Dot product baris $\\times$ kolom $= ${ans}$.`,
    });
  }

  if (topic.kind === 'a12_turunan' || topic.kind === 'a12_integral') {
    const v0 = 3 + k;
    const tEnd = 2 + (k % 2);
    const isDeriv = topic.kind === 'a12_turunan';
    const ans = isDeriv ? 6 * tEnd * tEnd + 2 * v0 * tEnd : 2 * Math.pow(tEnd, 3) + v0 * Math.pow(tEnd, 2);
    return wrap({
      body_md: isDeriv
        ? `Posisi sebuah benda yang bergerak sepanjang lintasan lurus dinyatakan oleh $s(t) = 2t^3 + ${v0}t^2$ meter. Berapakah **kecepatan sesaat** benda tersebut pada detik ke-$t = ${tEnd}$ (dalam $\\text{m/detik}$)?`
        : `Sebuah partikel bergerak sepanjang garis lurus dengan fungsi kecepatan $v(t) = 6t^2 + ${2 * v0}t$ (dalam $\\text{m/detik}$). Berapakah jarak tempuh partikel tersebut dari $t = 0$ hingga $t = ${tEnd}\\text{ detik}$?`,
      distractors: [ans + 8, Math.max(1, ans - 6), ans + 12],
      correct_answer: ans,
      hints: [isDeriv ? "Kecepatan v(t) = turunan pertama s'(t)." : `Jarak = integral tentu v(t) dari t=0 ke t=${tEnd}.`],
      standard_md: isDeriv
        ? `$$v(t) = s'(t) = 6t^2 + ${2 * v0}t \\implies v(${tEnd}) = ${ans}\\text{ m/dtk}$$`
        : `$$\\int_0^{${tEnd}} (6t^2 + ${2 * v0}t)\\,dt = \\Big[2t^3 + ${v0}t^2\\Big]_0^{${tEnd}} = ${ans}\\text{ m}$$`,
      trick_md: isDeriv ? `Substitusi $t=${tEnd}$ ke $6t^2 + ${2 * v0}t \\Rightarrow ${ans}$.` : `Substitusi $t=${tEnd}$ ke $2t^3 + ${v0}t^2 \\Rightarrow ${ans}$.`,
    });
  }

  // Remaining topics (pangkat akar, garis lurus, relasi fungsi, transformasi, vektor, komposisi, lingkaran, kompleks, polinomial, busur, limit, irisan kerucut)
  const usd = 10 + k * 5;
  const rateUsdToIdr = 16000;
  const bonus = 5000;
  const totalRp = usd * rateUsdToIdr + bonus;
  return wrap({
    body_md: `Sebuah layanan penukaran poin belajar memodelkan tarif konversi melalui aturan linear berurutan: setiap $1$ koin bernilai $\\text{Rp}16.000$ ($g(x) = 16.000x$) ditambah bonus tetap aplikasi sebesar $\\text{Rp}5.000$ ($f(y) = y + 5.000$). Jika seorang pelajar menukar $${usd}$ koin, berapa rupiah total saldo yang diterima (tulis angkanya saja)?`,
    distractors: [(usd + bonus) * rateUsdToIdr, usd * rateUsdToIdr, totalRp + 16000],
    correct_answer: totalRp,
    hints: [`Hitung nilai ${usd} koin dalam rupiah terlebih dahulu, baru tambahkan bonus Rp5.000.`],
    standard_md: `$$g(${usd}) = ${usd * rateUsdToIdr} \\implies f(${usd * rateUsdToIdr}) = ${totalRp}$$`,
    trick_md: `$${usd} \\times 16.000 + 5.000 = ${totalRp}$.`,
  });
}

function generateSmpSmaVisualAndStory() {
  const { SMP_SMA_TOPICS } = require('./smp_sma_curriculum');
  let seed = 888456;
  const rng = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  const out = [];
  for (const topic of SMP_SMA_TOPICS) {
    for (let k = 0; k < 6; k++) {
      out.push(buildSmpSmaVisual(topic, k, rng));
    }
    for (let k = 0; k < 6; k++) {
      out.push(buildSmpSmaStory(topic, k, rng));
    }
  }
  return out;
}

module.exports = { generateSmpSmaVisualAndStory, buildSmpSmaVisual, buildSmpSmaStory };
