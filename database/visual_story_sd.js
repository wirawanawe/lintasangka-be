/**
 * Generator 720 Soal Bergambar (360) & Soal Cerita (360) untuk 60 Topik SD (Kelas 1 - 6).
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
    standard_sec: obj.standard_sec || (style === 'story' ? 50 : 40),
    standard_md: obj.standard_md,
    trick_sec: obj.trick_sec || 12,
    trick_md: obj.trick_md,
  };
}

function buildSdVisual(topic, k, rng) {
  const cid = topic.curricula[k % topic.curricula.length];
  const wrap = (obj) => makeItem(topic, cid, 'visual', k, obj, rng);

  switch (topic.kind) {
    case 'k1_bil20': {
      if (k % 2 === 0) {
        const a = 4 + (k % 6);
        const b = 3 + (Math.floor(k / 2) % 6);
        const ans = a + b;
        return wrap({
          body_md: `Perhatikan gambar garis bilangan berikut ini! Hasil lompatan dari $${a}$ ditambah $${b}$ adalah ...\n\n${diagramBlock({
            type: 'illustration',
            kind: 'number_line',
            min: 0,
            max: 20,
            step: 2,
            start: a,
            delta: b,
            caption: `Mulai dari titik ${a} lalu maju ${b} langkah`,
          })}`,
          distractors: [ans - 1, ans + 1, ans + 2],
          correct_answer: ans,
          hints: [`Titik awal berada di ${a}.`, `Melangkah ke kanan sebanyak ${b} satuan.`],
          standard_md: `Dari titik $${a}$ melangkah ke kanan sejauh $${b}$ tiba di titik **$${ans}$**.`,
          trick_md: `Genapkan ke $10$ atau hitung maju langsung: $${a} + ${b} = ${ans}$.`,
        });
      }
      const n1 = 5 + (k % 6);
      const n2 = 4 + (Math.floor(k / 2) % 5);
      const ans = n1 + n2;
      return wrap({
        body_md: `Hitung jumlah seluruh bulatan pada ilustrasi dua keranjang berikut!\n\n${diagramBlock({
          type: 'illustration',
          kind: 'objects',
          groups: [
            { label: 'Apel Merah', count: n1, color: '#e11d48' },
            { label: 'Jeruk Emas', count: n2, color: '#f59e0b' },
          ],
          caption: 'Gabungan benda dari dua keranjang',
        })}`,
        distractors: [ans - 1, ans + 1, Math.abs(n1 - n2)],
        correct_answer: ans,
        hints: [`Apel ada ${n1} dan jeruk ada ${n2}.`, `Jumlahkan keduanya.`],
        standard_md: `$${n1} + ${n2} = ${ans}$.`,
        trick_md: `Kelompokkan $10$ benda lebih dulu $\\Rightarrow ${ans}$.`,
      });
    }

    case 'k1_pengukuran': {
      const hour = 1 + ((k * 2) % 12);
      const isHalf = k % 2 === 1;
      const minute = isHalf ? 30 : 0;
      const ans = `${String(hour).padStart(2, '0')}.${isHalf ? '30' : '00'}`;
      return wrap({
        question_type: 'mcq',
        body_md: `Amati gambar jam dinding analog di bawah ini! Pukul berapakah yang ditunjukkan oleh kedua jarum jam tersebut?\n\n${diagramBlock({
          type: 'illustration',
          kind: 'clock',
          hour,
          minute,
          caption: 'Perhatikan arah jarum pendek (hitam) dan jarum panjang (biru)',
        })}`,
        distractors: [
          `${String((hour % 12) + 1).padStart(2, '0')}.${isHalf ? '30' : '00'}`,
          `${String(hour).padStart(2, '0')}.${isHalf ? '00' : '30'}`,
          `${String(hour).padStart(2, '0')}.15`,
        ],
        correct_answer: ans,
        hints: [`Jarum pendek menunjuk jam ${hour}.`, `Jarum panjang di angka ${isHalf ? 6 : 12}.`],
        standard_md: `Jarum pendek menunjuk jam $${hour}$ dan jarum panjang menunjuk menit $${isHalf ? '30' : '00'}$, jadi pukul **${ans}**.`,
        trick_md: `Jarum panjang di $12 \\to .00$, di $6 \\to .30 \\Rightarrow$ **${ans}**.`,
      });
    }

    case 'k1_bil120':
    case 'k2_bil100':
    case 'k2_bil1000':
    case 'k3_ratusan':
    case 'k3_ribuan': {
      const start = topic.grade === 1 ? 30 + k * 10 : topic.grade === 2 ? 40 + k * 20 : 120 + k * 35;
      const delta = topic.grade === 1 ? 20 : topic.grade === 2 ? 15 : 40;
      const ans = start + delta;
      return wrap({
        body_md: `Perhatikan lompatan pada garis bilangan berikut! Bilangan yang tepat di ujung panah kanan adalah ...\n\n${diagramBlock({
          type: 'illustration',
          kind: 'number_line',
          min: start - delta,
          max: start + delta * 2,
          step: delta,
          start,
          delta,
          caption: `Lompatan bernilai +${delta} dari titik ${start}`,
        })}`,
        distractors: [ans + delta, Math.max(0, start - delta), ans + 10],
        correct_answer: ans,
        hints: [`Mulai di ${start}.`, `Tambahkan ${delta}.`],
        standard_md: `$${start} + ${delta} = ${ans}$.`,
        trick_md: `Geser satu interval $+${delta}$ ke kanan $\\Rightarrow ${ans}$.`,
      });
    }

    case 'k2_pengukuran':
    case 'k3_pengukuran':
    case 'k4_pengukuran':
    case 'k5_pengukuran': {
      const w = 10 + k * 4;
      const h = 6 + k * 2;
      const ans = 2 * (w + h);
      return wrap({
        body_md: `Perhatikan gambar denah lapangan persegi panjang di bawah ini! Berapakah panjang lintasan satu putaran penuh (keliling) dalam satuan meter?\n\n${diagramBlock({
          type: 'rectangle',
          w,
          h,
          unit: 'm',
          caption: 'Denah ukuran lapangan lari sekolah',
        })}`,
        distractors: [w + h, w * h, ans + 4],
        correct_answer: ans,
        hints: [`Panjang = ${w} m, Lebar = ${h} m.`, `Keliling = 2 × (p + l).`],
        standard_md: `$$K = 2 \\times (${w} + ${h}) = ${ans}\\text{ m}$$`,
        trick_md: `Setengah keliling $= ${w + h}$, gandakan $\\Rightarrow ${ans}\\text{ m}$.`,
      });
    }

    case 'k2_pecahan':
    case 'k3_pecahan':
    case 'k4_pecahan':
    case 'k4_pec_des':
    case 'k4_persen':
    case 'k5_persen': {
      const isPercent = topic.kind.includes('persen');
      const isDec = topic.kind === 'k4_pec_des';
      const partsList = isPercent ? [4, 5, 10, 20, 4, 5] : [4, 5, 8, 10, 4, 5];
      const parts = partsList[k % partsList.length];
      const shaded = 1 + (k % (parts - 1));
      const pctVal = Math.round((shaded / parts) * 100);
      const ans = isPercent
        ? `${pctVal}%`
        : isDec
        ? (shaded / parts).toFixed(2).replace('.', ',').replace(/,?0+$/, '')
        : fmtFrac(shaded, parts);
      const qLabel = isPercent ? 'persentase' : isDec ? 'bentuk desimal' : 'nilai pecahan paling sederhana';
      return wrap({
        question_type: 'mcq',
        body_md: `Perhatikan gambar pita pecahan berikut ini! Tentukan **${qLabel}** dari bagian yang diwarnai kuning!\n\n${diagramBlock({
          type: 'illustration',
          kind: 'fraction',
          bars: [{ label: 'Pita A', parts, shaded }],
          caption: `${shaded} bagian diarsir dari ${parts} bagian sama besar`,
        })}`,
        distractors: isPercent
          ? [`${100 - pctVal}%`, `${pctVal + 10}%`, `${Math.max(5, pctVal - 10)}%`]
          : isDec
          ? [`0,${shaded}${parts}`, `0,${parts - shaded}`, `0,${shaded}`]
          : [fmtFrac(parts - shaded, parts), fmtFrac(shaded, parts + 1), fmtFrac(shaded + 1, parts + 2)],
        correct_answer: ans,
        hints: [`Ada ${shaded} kotak diwarnai dari seluruhnya ${parts} kotak.`],
        standard_md: `Bagian terarsir bernilai $\\frac{${shaded}}{${parts}}$ = **${ans}**.`,
        trick_md: `Hitung kotak kuning $\\div$ total kotak $\\Rightarrow$ **${ans}**.`,
      });
    }

    case 'k5_addsub_pec':
    case 'k6_op_pec': {
      const d = k % 2 === 0 ? 8 : 6;
      const a = 1 + (k % 3);
      const b = 1 + ((k + 1) % 2);
      const ans = fmtFrac(a + b, d);
      return wrap({
        question_type: 'mcq',
        body_md: `Amati dua pita pecahan di bawah ini! Jika bagian kuning pada Pita 1 dan Pita 2 digabungkan (dijumlahkan), nilai pecahan paling sederhananya adalah ...\n\n${diagramBlock({
          type: 'illustration',
          kind: 'fraction',
          bars: [
            { label: 'Pita 1', parts: d, shaded: a },
            { label: 'Pita 2', parts: d, shaded: b },
          ],
          caption: `Kedua pita terbagi ${d} bagian sama besar`,
        })}`,
        distractors: [fmtFrac(a + b, d * 2), fmtFrac(Math.abs(a - b), d), fmtFrac(d - a - b, d)],
        correct_answer: ans,
        hints: [`Pita 1 = ${a}/${d}, Pita 2 = ${b}/${d}.`, `Penyebut sudah sama, jumlahkan pembilangnya.`],
        standard_md: `$$\\frac{${a}}{${d}} + \\frac{${b}}{${d}} = \\frac{${a + b}}{${d}} = ${ans}$$`,
        trick_md: `Gabung pembilang $(${a}+${b})/${d} \\Rightarrow$ **${ans}**.`,
      });
    }

    case 'k2_geometri':
    case 'k3_geometri':
    case 'k4_segibanyak': {
      const sides = 3 + (k % 5);
      const sideLen = 5 + k * 2;
      const ans = sides * sideLen;
      return wrap({
        body_md: `Perhatikan gambar bangun segi banyak beraturan berikut! Semua sisinya sama panjang. Berapakah keliling bangun tersebut?\n\n${diagramBlock({
          type: 'polygon',
          sides,
          sideLabel: sideLen,
          unit: 'cm',
          caption: `Poligon beraturan dengan ${sides} sisi`,
        })}`,
        distractors: [ans + sideLen, Math.max(3, ans - sideLen), sideLen * sideLen],
        correct_answer: ans,
        hints: [`Jumlah sisi = ${sides}, tiap sisi = ${sideLen} cm.`, `Keliling = banyak sisi × panjang sisi.`],
        standard_md: `$$K = ${sides} \\times ${sideLen} = ${ans}\\text{ cm}$$`,
        trick_md: `Semua sisi sama panjang: $${sides} \\times ${sideLen} = ${ans}$.`,
      });
    }

    case 'k4_sudut': {
      const variant = k % 2 === 0 ? 'supplementary' : 'complementary';
      const a = variant === 'supplementary' ? 45 + k * 15 : 25 + k * 8;
      const total = variant === 'supplementary' ? 180 : 90;
      const ans = total - a;
      return wrap({
        body_md: `Perhatikan gambar pasangan sudut berikut! Berapakah besar sudut $x$?\n\n${diagramBlock({
          type: 'angle',
          variant,
          deg: a,
          label1: `${a}°`,
          label2: 'x°',
          caption: variant === 'supplementary' ? 'Kedua sudut membentuk garis lurus (180°)' : 'Kedua sudut membentuk sudut siku-siku (90°)',
        })}`,
        distractors: [ans + 10, Math.abs(90 - a) === ans ? 180 - a : Math.abs(90 - a), a],
        correct_answer: ans,
        hints: [`Sudut ${variant === 'supplementary' ? 'berpelurus totalnya 180°' : 'berpenyiku totalnya 90°'}.`, `Hitung ${total} - ${a}.`],
        standard_md: `$$x = ${total}^\\circ - ${a}^\\circ = ${ans}^\\circ$$`,
        trick_md: `Langsung kurangi dari $${total}^\\circ \\Rightarrow ${ans}^\\circ$.`,
      });
    }

    case 'k3_luaskeliling':
    case 'k4_luaskeliling':
    case 'k6_luaskeliling': {
      if (k % 2 === 0) {
        const w = 9 + k * 2;
        const h = 5 + k;
        const askArea = topic.grade >= 4;
        const ans = askArea ? w * h : 2 * (w + h);
        return wrap({
          body_md: `Perhatikan gambar persegi panjang di bawah ini! Hitunglah **${askArea ? 'luas' : 'keliling'}** bangun datar tersebut (tulis angkanya saja)!\n\n${diagramBlock({
            type: 'rectangle',
            w,
            h,
            unit: 'cm',
            caption: `Persegi panjang berukuran ${w} cm × ${h} cm`,
          })}`,
          distractors: [askArea ? 2 * (w + h) : w * h, ans + 6, Math.max(4, ans - 4)],
          correct_answer: ans,
          hints: [askArea ? 'Luas = panjang × lebar.' : 'Keliling = 2 × (panjang + lebar).'],
          standard_md: askArea ? `$$L = ${w} \\times ${h} = ${ans}\\text{ cm}^2$$` : `$$K = 2 \\times (${w} + ${h}) = ${ans}\\text{ cm}$$`,
          trick_md: askArea ? `$${w} \\times ${h} = ${ans}$.` : `$2(${w + h}) = ${ans}$.`,
        });
      }
      const a = 8 + k * 2;
      const b = 6 + k * 2;
      const ans = (a * b) / 2;
      return wrap({
        body_md: `Hitunglah **luas segitiga siku-siku** pada gambar berikut!\n\n${diagramBlock({
          type: 'triangle_right',
          a,
          b,
          unit: 'cm',
          caption: 'Alas dan tinggi saling tegak lurus',
        })}`,
        distractors: [a * b, a + b, ans + 4],
        correct_answer: ans,
        hints: ['Luas segitiga = ½ × alas × tinggi.'],
        standard_md: `$$L = \\frac{1}{2} \\times ${a} \\times ${b} = ${ans}\\text{ cm}^2$$`,
        trick_md: `Bagi dua salah satu sisi genap lalu kalikan $\\Rightarrow ${ans}$.`,
      });
    }

    case 'k5_geo2d': {
      if (k % 3 === 0) {
        const top = 8 + k * 2;
        const bot = 14 + k * 2;
        const h = 6 + k;
        const ans = ((top + bot) * h) / 2;
        return wrap({
          body_md: `Perhatikan gambar trapesium berikut! Hitunglah luas trapesium tersebut (dalam $\\text{cm}^2$)!\n\n${diagramBlock({
            type: 'trapezoid',
            top,
            bottom: bot,
            height: h,
            unit: 'cm',
            caption: 'Dua sisi sejajar dengan tinggi tegak lurus',
          })}`,
          distractors: [(top + bot) * h, (top * bot) / 2, ans + 10],
          correct_answer: ans,
          hints: [`Jumlah sisi sejajar = ${top} + ${bot} = ${top + bot}.`, 'Luas = ½ × (a + b) × t.'],
          standard_md: `$$L = \\frac{(${top} + ${bot}) \\times ${h}}{2} = ${ans}\\text{ cm}^2$$`,
          trick_md: `Rata-rata sisi sejajar (${(top + bot) / 2}) $\\times$ tinggi (${h}) $= ${ans}$.`,
        });
      }
      if (k % 3 === 1) {
        const base = 12 + k * 2;
        const h = 7 + k;
        const ans = base * h;
        return wrap({
          body_md: `Perhatikan gambar jajar genjang di bawah ini! Berapakah luas jajar genjang tersebut ($\\text{cm}^2$)?\n\n${diagramBlock({
            type: 'parallelogram',
            base,
            height: h,
            unit: 'cm',
            caption: 'Gunakan alas dan garis tinggi tegak lurus',
          })}`,
          distractors: [ans / 2, 2 * (base + h), ans + 8],
          correct_answer: ans,
          hints: ['Luas jajar genjang = alas × tinggi.'],
          standard_md: `$$L = ${base} \\times ${h} = ${ans}\\text{ cm}^2$$`,
          trick_md: `Langsung kalikan alas $\\times$ tinggi $= ${ans}$.`,
        });
      }
      const d1 = 10 + k * 2;
      const d2 = 12 + k * 2;
      const ans = (d1 * d2) / 2;
      return wrap({
        body_md: `Perhatikan gambar belah ketupat dengan panjang kedua diagonalnya berikut! Hitunglah luasnya ($\\text{cm}^2$)!\n\n${diagramBlock({
          type: 'rhombus_kite',
          variant: 'rhombus',
          d1,
          d2,
          unit: 'cm',
          caption: 'Diagonal saling berpotongan tegak lurus',
        })}`,
        distractors: [d1 * d2, d1 + d2, ans + 12],
        correct_answer: ans,
        hints: ['Luas belah ketupat = ½ × d₁ × d₂.'],
        standard_md: `$$L = \\frac{${d1} \\times ${d2}}{2} = ${ans}\\text{ cm}^2$$`,
        trick_md: `Bagi $2$ satu diagonal dulu, lalu kali $\\Rightarrow ${ans}$.`,
      });
    }

    case 'k6_lingkaran': {
      const r = 7 * (1 + (k % 3));
      const askArea = k % 2 === 0;
      const ans = askArea ? 22 * (r / 7) * r : 2 * 22 * (r / 7);
      return wrap({
        body_md: `Perhatikan gambar lingkaran di bawah ini! Dengan $\\pi = \\frac{22}{7}$, tentukan **${askArea ? 'luas (cm²)' : 'keliling (cm)'}** lingkaran tersebut!\n\n${diagramBlock({
          type: 'circle',
          mode: 'full',
          r,
          unit: 'cm',
          caption: `Lingkaran dengan jari-jari r = ${r} cm`,
        })}`,
        distractors: [askArea ? 2 * 22 * (r / 7) : 22 * (r / 7) * r, ans + 22, ans + 44],
        correct_answer: ans,
        hints: [askArea ? 'Luas = π × r × r.' : 'Keliling = 2 × π × r.'],
        standard_md: askArea ? `$$L = \\frac{22}{7} \\times ${r} \\times ${r} = ${ans}$$` : `$$K = 2 \\times \\frac{22}{7} \\times ${r} = ${ans}$$`,
        trick_md: `Coret $${r}$ dengan penyebut $7$ dulu $\\Rightarrow ${ans}$.`,
      });
    }

    case 'k5_geo3d':
    case 'k6_bangun':
    case 'k6_vol_lp':
    case 'k5_jaring':
    case 'k5_pangkat3': {
      if (k % 2 === 0 || topic.kind === 'k5_pangkat3' || topic.kind === 'k5_jaring') {
        const p = 10 + (k % 4) * 2;
        const l = topic.kind === 'k5_pangkat3' ? p : 6 + (k % 3) * 2;
        const t = topic.kind === 'k5_pangkat3' ? p : 8 + (k % 3) * 2;
        const askLP = k % 3 === 2;
        const ans = askLP ? 2 * (p * l + p * t + l * t) : p * l * t;
        return wrap({
          body_md: `Amati gambar bangun ruang balok/kubus berikut! Hitunglah **${askLP ? 'luas permukaan (cm²)' : 'volume (cm³)'}** bangun ruang tersebut!\n\n${diagramBlock({
            type: 'cuboid',
            p,
            l,
            t,
            unit: 'cm',
            caption: `Ukuran panjang ${p} cm, lebar ${l} cm, tinggi ${t} cm`,
          })}`,
          distractors: [askLP ? p * l * t : 2 * (p * l + p * t + l * t), ans + 24, Math.max(10, ans - 20)],
          correct_answer: ans,
          hints: [askLP ? 'LP = 2(pl + pt + lt).' : 'Volume = p × l × t.'],
          standard_md: askLP
            ? `$$LP = 2(${p * l} + ${p * t} + ${l * t}) = ${ans}$$`
            : `$$V = ${p} \\times ${l} \\times ${t} = ${ans}$$`,
          trick_md: `Kalikan dimensi utama langsung $\\Rightarrow ${ans}$.`,
        });
      }
      const r = 7;
      const t = 10 + k * 2;
      const ans = 154 * t;
      return wrap({
        body_md: `Perhatikan gambar tabung di bawah ini ($\\pi = \\frac{22}{7}$)! Berapakah **volume** tabung tersebut dalam $\\text{cm}^3$?\n\n${diagramBlock({
          type: 'cylinder',
          r,
          t,
          unit: 'cm',
          caption: `Tabung berjari-jari ${r} cm dan tinggi ${t} cm`,
        })}`,
        distractors: [22 * 7 * t, 44 * (r + t), ans + 154],
        correct_answer: ans,
        hints: ['Luas alas lingkaran = 22/7 × 7 × 7 = 154 cm².', 'Volume = Luas alas × tinggi.'],
        standard_md: `$$V = \\frac{22}{7} \\times 7^2 \\times ${t} = 154 \\times ${t} = ${ans}\\text{ cm}^3$$`,
        trick_md: `Hafalkan $r=7 \\Rightarrow$ luas alas $154$, kali $${t} = ${ans}$.`,
      });
    }

    case 'k5_denah':
    case 'k6_koordinat': {
      const px = 2 + (k % 4);
      const py = topic.grade === 6 ? -(1 + (k % 3)) : 1 + (k % 4);
      const qx = px + 4;
      const qy = py + 3;
      const ans = qx - px + (qy - py);
      return wrap({
        body_md: `Perhatikan bidang koordinat Kartesius di bawah ini! Berapakah jumlah langkah mendatar dan langkah tegak dari titik $A(${px}, ${py})$ menuju titik $B(${qx}, ${qy})$?\n\n${diagramBlock({
          type: 'cartesian',
          xMin: -2,
          xMax: 10,
          yMin: -5,
          yMax: 8,
          points: [
            { x: px, y: py, label: `A(${px},${py})`, color: '#0284c7' },
            { x: qx, y: qy, label: `B(${qx},${qy})`, color: '#10b981' },
          ],
          segments: [{ x1: px, y1: py, x2: qx, y2: py }, { x1: qx, y1: py, x2: qx, y2: qy }],
          caption: 'Lintasan mendatar lalu tegak dari A ke B',
        })}`,
        distractors: [ans + 2, Math.max(1, ans - 2), qx + Math.abs(qy)],
        correct_answer: ans,
        hints: [`Langkah mendatar = ${qx} - ${px} = 4.`, `Langkah tegak = ${qy} - (${py}) = 3.`],
        standard_md: `$$\\Delta x + \\Delta y = (${qx} - ${px}) + (${qy} - (${py})) = 4 + 3 = ${ans}$$`,
        trick_md: `Jumlahkan selisih $x$ dan selisih $y \\Rightarrow 4 + 3 = ${ans}$.`,
      });
    }

    case 'k3_data':
    case 'k4_data':
    case 'k5_data':
    case 'k6_data1':
    case 'k6_data2': {
      const v1 = 10 + k * 2;
      const v2 = 16 + k * 2;
      const v3 = 12 + k * 2;
      const v4 = 22 + k * 2;
      const askDiff = k % 2 === 0;
      const ans = askDiff ? v4 - v1 : Math.round((v1 + v2 + v3 + v4) / 4);
      return wrap({
        body_md: `Amati diagram batang penjualan buku di bawah ini! Tentukan **${askDiff ? 'selisih penjualan tertinggi dan terendah' : 'rata-rata penjualan selama 4 hari tersebut'}**!\n\n${diagramBlock({
          type: 'chart',
          kind: k % 3 === 1 ? 'line' : 'bar',
          title: 'Penjualan Buku (Eksemplar)',
          items: [
            { label: 'Sen', value: v1 },
            { label: 'Sel', value: v2 },
            { label: 'Rab', value: v3 },
            { label: 'Kam', value: v4 },
          ],
          caption: 'Data penjualan harian toko buku sekolah',
        })}`,
        distractors: [ans + 2, Math.max(1, ans - 2), v1 + v4],
        correct_answer: ans,
        hints: [askDiff ? `Tertinggi = ${v4}, Terendah = ${v1}.` : `Jumlahkan semua nilai lalu bagi 4.`],
        standard_md: askDiff
          ? `$$${v4} - ${v1} = ${ans}$$`
          : `$$\\bar{x} = \\frac{${v1}+${v2}+${v3}+${v4}}{4} = \\frac{${v1 + v2 + v3 + v4}}{4} = ${ans}$$`,
        trick_md: askDiff ? `Maks $-$ Min $= ${v4} - ${v1} = ${ans}$.` : `Total $\\div 4 = ${ans}$.`,
      });
    }

    default: {
      // Sifat operasi, desimal, multidigit, romawi, rasio, pembulatan, uang, bilangan negatif
      const a = 6 + k * 3;
      const b = 4 + k * 2;
      const c = 2 + k;
      if (topic.kind === 'k2_uang') {
        const total = a * 1000 + b * 500;
        return wrap({
          question_type: 'mcq',
          body_md: `Perhatikan diagram batang jumlah tabungan harian berikut (dalam ribuan rupiah)! Berapakah total tabungan setelah ditambahkan koin senilai $\\text{Rp}${b * 500}$?\n\n${diagramBlock({
            type: 'chart',
            kind: 'bar',
            title: 'Tabungan Harian (Rp)',
            items: [
              { label: 'Senin', value: a * 500, display: fmtRp(a * 500) },
              { label: 'Selasa', value: a * 500, display: fmtRp(a * 500) },
            ],
            caption: 'Total tabungan + tambahan koin',
          })}`,
          distractors: [fmtRp(total + 1000), fmtRp(total - 500), fmtRp(a * 1000)],
          correct_answer: fmtRp(total),
          hints: [`Senin + Selasa = ${fmtRp(a * 1000)}.`, `Tambah ${fmtRp(b * 500)}.`],
          standard_md: `$$${fmtRp(a * 1000)} + ${fmtRp(b * 500)} = ${fmtRp(total)}$$`,
          trick_md: `Jumlahkan ribuan dulu $\\Rightarrow$ **${fmtRp(total)}**.`,
        });
      }
      if (topic.kind === 'k6_negatif') {
        const start = -8 + k;
        const jump = 5 + k * 2;
        const ans = start + jump;
        return wrap({
          body_md: `Perhatikan garis bilangan bulat di bawah ini! Jika penanda bergerak dari posisi $${start}$ sejauh $+${jump}$ ke kanan, posisi akhirnya adalah ...\n\n${diagramBlock({
            type: 'illustration',
            kind: 'number_line',
            min: -10,
            max: 14,
            step: 2,
            start,
            delta: jump,
            caption: `Gerak maju +${jump} dari bilangan negatif ${start}`,
          })}`,
          distractors: [start - jump, ans + 2, -ans],
          correct_answer: ans,
          hints: [`Mulai di ${start}, maju ${jump} langkah ke kanan.`],
          standard_md: `$${start} + ${jump} = ${ans}$.`,
          trick_md: `Selisih mutlak $${jump} - ${Math.abs(start)} = ${ans}$.`,
        });
      }
      const cols = 4 + (k % 3);
      const rows = 2 + (k % 3);
      const isArea = k % 2 === 0;
      const ans = isArea ? cols * rows : 2 * (cols + rows);
      return wrap({
        body_md: `Amati model persegi panjang berikut ini! Hitunglah **${isArea ? 'luas (hasil perkalian kedua sisi)' : 'keliling'}** bangun tersebut!\n\n${diagramBlock({
          type: 'rectangle',
          w: cols * 3,
          h: rows * 2,
          labelW: `${cols * (k % 2 === 0 ? 1 : 2)}`,
          labelH: `${rows * (k % 2 === 0 ? 1 : 2)}`,
          unit: 'satuan',
          caption: 'Model visual perkalian dan penjumlahan sisi',
        })}`,
        distractors: [ans + 4, Math.max(1, ans - 3), cols + rows + c],
        correct_answer: isArea
          ? cols * (k % 2 === 0 ? 1 : 2) * rows * (k % 2 === 0 ? 1 : 2)
          : 2 * (cols * (k % 2 === 0 ? 1 : 2) + rows * (k % 2 === 0 ? 1 : 2)),
        hints: [`Sisi mendatar = ${cols * (k % 2 === 0 ? 1 : 2)}, sisi tegak = ${rows * (k % 2 === 0 ? 1 : 2)}.`],
        standard_md: `Hitung langsung sesuai label sisi pada model persegi panjang.`,
        trick_md: `Gunakan pasangan perkalian atau $2\\times(\\text{panjang}+\\text{lebar})$.`,
      });
    }
  }
}

function buildSdStory(topic, k, rng) {
  const cid = topic.curricula[k % topic.curricula.length];
  const wrap = (obj) => makeItem(topic, cid, 'story', k, obj, rng);

  const names = ['Ayu', 'Bima', 'Citra', 'Doni', 'Eka', 'Farah'];
  const nama = names[k % names.length];

  if (topic.kind === 'k1_pengukuran') {
    const jamMulai = 7 + (k % 4);
    const lama = 2 + (k % 3);
    const ans = `${String(jamMulai + lama).padStart(2, '0')}.00`;
    return wrap({
      question_type: 'mcq',
      body_md: `Pada hari Minggu pagi, ${nama} mulai merapikan kamar pada pukul **${String(jamMulai).padStart(2, '0')}.00**. Setelah selesai merapikan kamar dan membaca buku selama **$${lama}$ jam**, pukul berapakah ${nama} selesai?`,
      distractors: [
        `${String(jamMulai + lama + 1).padStart(2, '0')}.00`,
        `${String(jamMulai + lama - 1).padStart(2, '0')}.00`,
        `${String(jamMulai + lama).padStart(2, '0')}.30`,
      ],
      correct_answer: ans,
      hints: [`Tambahkan ${lama} pada angka jam ${jamMulai}.`],
      standard_md: `$$${jamMulai} + ${lama} = ${jamMulai + lama} \\Rightarrow \\text{pukul } \\mathbf{${ans}}$$`,
      trick_md: `Menit tetap $.00$, hitung jamnya $${jamMulai} + ${lama} = ${jamMulai + lama}$ (**${ans}**).`,
    });
  }

  if (topic.kind === 'k1_bil120') {
    const awal = 60 + k * 8;
    const tambah = 20 + (k % 3) * 10;
    const ans = awal + tambah;
    return wrap({
      body_md: `Pak Guru menata $${awal}$ buah buku cerita di rak perpustakaan kelas. Pagi ini, kepala sekolah menambahkan lagi $${tambah}$ buku cerita baru ke rak yang sama. Berapa banyak buku cerita di rak sekarang?`,
      distractors: [ans + 10, awal - tambah, ans - 10],
      correct_answer: ans,
      hints: ['Menambahkan lagi berarti operasi penjumlahan.', `Tambahkan ${awal} dengan ${tambah}.`],
      standard_md: `$${awal} + ${tambah} = ${ans}$ buku.`,
      trick_md: `Tambahkan puluhannya langsung: $${awal / 10} + ${tambah / 10} = ${ans / 10}$ puluhan ($${ans}$).`,
    });
  }

  if (topic.kind === 'k1_bil20') {
    const a = 7 + (k % 6);
    const b = 5 + (Math.floor(k / 2) % 5);
    const ans = a + b;
    return wrap({
      body_md: `${nama} memelihara $${a}$ ekor ikan hias di akuarium. Pada hari ulang tahunnya, paman menghadiahkan $${b}$ ekor ikan lagi. Berapa ekor jumlah seluruh ikan hias ${nama} sekarang?`,
      distractors: [ans - 1, ans + 1, a - b],
      correct_answer: ans,
      hints: [`Genapkan ${a} menjadi 10 lebih dulu dengan meminjam ${10 - a} dari ${b}.`],
      standard_md: `$${a} + ${b} = ${ans}$ ekor.`,
      trick_md: `**Making 10:** $(${a} + ${10 - a}) + ${b - (10 - a)} = 10 + ${b - (10 - a)} = ${ans}$.`,
    });
  }

  if (topic.kind === 'k2_uang') {
    const buku = 4000 + (k % 3) * 1000;
    const pensil = 2500 + (k % 2) * 500;
    const bayar = 20000;
    const ans = fmtRp(bayar - (buku * 2 + pensil));
    return wrap({
      question_type: 'mcq',
      body_md: `${nama} membeli $2$ buku tulis seharga @${fmtRp(buku)} dan $1$ pensil warna seharga ${fmtRp(pensil)}. Jika ${nama} membayar dengan selembar uang ${fmtRp(bayar)}, berapakah uang kembaliannya?`,
      distractors: [fmtRp(bayar - buku - pensil), fmtRp(buku * 2 + pensil), fmtRp(bayar - (buku * 2 + pensil) + 1000)],
      correct_answer: ans,
      hints: [`Harga 2 buku = ${fmtRp(buku * 2)}.`, `Jumlahkan seluruh belanja lalu kurangkan dari ${fmtRp(bayar)}.`],
      standard_md: `Total $= ${fmtRp(buku * 2 + pensil)}$, kembalian $= ${fmtRp(bayar)} - ${fmtRp(buku * 2 + pensil)} = \\mathbf{${ans}}$.`,
      trick_md: `Hitung ribuan utuh lalu sisa ratusan $\\Rightarrow$ **${ans}**.`,
    });
  }

  if (topic.kind === 'k2_pecahan' || topic.kind === 'k3_pecahan' || topic.kind === 'k4_pecahan') {
    const total = 12 + (k % 3) * 6;
    const bagian = k % 2 === 0 ? 3 : 2;
    const ans = total / bagian;
    return wrap({
      body_md: `Ibu membuat $${total}$ potong kue bolu untuk acara keluarga. Sebanyak $\\frac{1}{${bagian}}$ bagian kue dibagikan kepada tetangga sebelah rumah. Berapa potong kue yang dibagikan?`,
      distractors: [total - ans, ans + 2, Math.max(1, ans - 2)],
      correct_answer: ans,
      hints: [`1/${bagian} bagian berarti membagi ${total} ke dalam ${bagian} kelompok sama banyak.`],
      standard_md: `$$\\frac{1}{${bagian}} \\times ${total} = ${total} \\div ${bagian} = ${ans}\\text{ potong}$$`,
      trick_md: `Langsung bagi $${total} \\div ${bagian} = ${ans}$.`,
    });
  }

  if (topic.kind === 'k4_fpbkpk') {
    const a = 6 + (k % 3) * 2;
    const b = a + 4;
    const kpk = (a * b) / gcd(a, b);
    return wrap({
      body_md: `${nama} berlatih berenang setiap $${a}$ hari sekali, sedangkan adiknya berlatih berenang setiap $${b}$ hari sekali. Jika hari ini mereka berenang bersama-sama, berapa hari lagi mereka akan berenang bersama lagi?`,
      distractors: [a + b, a * b === kpk ? kpk * 2 : a * b, gcd(a, b)],
      correct_answer: kpk,
      hints: [`Masalah jadwal bertemu kembali diselesaikan dengan KPK(${a}, ${b}).`],
      standard_md: `KPK dari $${a}$ dan $${b}$ adalah **$${kpk}$ hari**.`,
      trick_md: `Cari kelipatan $${b}$ terkecil yang habis dibagi $${a} \\Rightarrow ${kpk}$.`,
    });
  }

  if (topic.kind === 'k4_persen' || topic.kind === 'k5_persen') {
    const harga = (100 + k * 20) * 1000;
    const diskon = 20;
    const ans = fmtRp((harga * (100 - diskon)) / 100);
    return wrap({
      question_type: 'mcq',
      body_md: `Sebuah tas sekolah dijual seharga ${fmtRp(harga)} dan sedang mendapat potongan harga (diskon) sebesar $${diskon}\\%$. Berapakah uang yang harus dibayar ${nama} di kasir?`,
      distractors: [fmtRp((harga * diskon) / 100), fmtRp(harga - 20000), fmtRp(harga)],
      correct_answer: ans,
      hints: [`Diskon ${diskon}% berarti hanya membayar 80% dari harga awal.`],
      standard_md: `Diskon $= ${fmtRp((harga * diskon) / 100)} \\implies \\text{Bayar} = \\mathbf{${ans}}$.`,
      trick_md: `$0{,}8 \\times ${fmtRp(harga)} = \\mathbf{${ans}}$.`,
    });
  }

  if (topic.kind === 'k4_desimal' || topic.kind === 'k5_addsub_des' || topic.kind === 'k6_op_des') {
    const b1 = 2.5 + k * 0.5;
    const b2 = 1.25;
    const ans = (b1 + b2).toFixed(2).replace('.', ',');
    return wrap({
      question_type: 'mcq',
      body_md: `Ibu membeli $${String(b1).replace('.', ',')}\\text{ kg}$ buah apel dan $${String(b2).replace('.', ',')}\\text{ kg}$ buah pir untuk persiapan arisan. Berapa kilogram total berat buah yang dibeli Ibu?`,
      distractors: [
        (b1 - b2).toFixed(2).replace('.', ','),
        (b1 + b2 + 0.5).toFixed(2).replace('.', ','),
        (b1 + 1.5).toFixed(2).replace('.', ','),
      ],
      correct_answer: ans,
      hints: ['Luruskan posisi tanda koma saat menjumlahkan desimal.'],
      standard_md: `$$${String(b1).replace('.', ',')}0 + ${String(b2).replace('.', ',')} = \\mathbf{${ans}\\text{ kg}}$$`,
      trick_md: `Jumlahkan bagian bulat dan pecahannya terpisah $\\Rightarrow$ **${ans} kg**.`,
    });
  }

  if (topic.kind === 'k5_addsub_pec' || topic.kind === 'k5_muldiv_pec' || topic.kind === 'k6_op_pec') {
    const liter = 4 + (k % 3) * 2;
    const botols = liter * 2;
    return wrap({
      body_md: `Ibu menyeduh $${liter}\\text{ liter}$ jus jeruk segar lalu menuangkannya ke dalam botol-botol kecil berkapasitas $\\frac{1}{2}\\text{ liter}$. Berapa buah botol yang terisi penuh?`,
      distractors: [liter / 2, botols + 2, liter],
      correct_answer: botols,
      hints: [`Membagi ${liter} dengan 1/2 sama dengan ${liter} × 2.`],
      standard_md: `$$${liter} \\div \\frac{1}{2} = ${liter} \\times 2 = ${botols}\\text{ botol}$$`,
      trick_md: `Setiap $1$ liter mengisi $2$ botol $\\Rightarrow ${liter} \\times 2 = ${botols}$.`,
    });
  }

  if (topic.kind === 'k6_lingkaran') {
    const putaran = 50 + k * 10;
    const r = 14;
    const kelilingCm = 88;
    const ansMeter = Math.round((kelilingCm * putaran) / 100 * 10) / 10;
    const ansStr = Number.isInteger(ansMeter) ? String(ansMeter) : String(ansMeter).replace('.', ',');
    return wrap({
      question_type: 'mcq',
      body_md: `Roda sepeda ${nama} memiliki jari-jari $${r}\\text{ cm}$ ($\\pi = \\frac{22}{7}$, keliling $= 88\\text{ cm}$). Jika roda tersebut berputar penuh sebanyak $${putaran}$ kali tanpa selip, berapa **meter** jarak yang telah ditempuh?`,
      distractors: [`${ansMeter * 10}`, `${putaran}`, `${ansMeter + 8.8}`].map((s) => s.replace('.', ',')),
      correct_answer: ansStr,
      hints: [`Jarak (cm) = ${putaran} × 88 cm.`, 'Ubah cm ke meter dengan membagi 100.'],
      standard_md: `$$J = \\frac{88 \\times ${putaran}}{100} = \\mathbf{${ansStr}\\text{ meter}}$$`,
      trick_md: `$0{,}88\\text{ m} \\times ${putaran} = \\mathbf{${ansStr}\\text{ meter}}$.`,
    });
  }

  if (topic.kind === 'k5_geo3d' || topic.kind === 'k6_vol_lp' || topic.kind === 'k5_pangkat3') {
    const p = 50;
    const l = 40;
    const t = 30 + k * 10;
    const liter = (p * l * t) / 1000;
    return wrap({
      body_md: `Sebuah akuarium berbentuk balok memiliki panjang $${p}\\text{ cm}$, lebar $${l}\\text{ cm}$, dan tinggi $${t}\\text{ cm}$. Jika diisi air hingga penuh, berapa **liter** air yang dapat ditampung akuarium tersebut? ($1\\text{ liter} = 1.000\\text{ cm}^3$)`,
      distractors: [liter * 10, liter / 2, liter + 20],
      correct_answer: liter,
      hints: ['Hitung volume balok p × l × t dalam cm³ dulu, lalu bagi 1.000.'],
      standard_md: `$$V = \\frac{${p} \\times ${l} \\times ${t}}{1.000} = \\mathbf{${liter}\\text{ liter}}$$`,
      trick_md: `Bagi $1.000$ lebih dulu ($5 \\times 4 \\times ${t / 10} = ${liter}\\text{ L}$).`,
    });
  }

  if (topic.kind === 'k6_negatif') {
    const awal = -(4 + k * 2);
    const naik = 3 * (3 + k);
    const ans = awal + naik;
    return wrap({
      body_md: `Suhu awal es batu di dalam lemari pendingin adalah $${awal}^\\circ\\text{C}$. Setelah dikeluarkan ke ruang dapur selama beberapa waktu, suhunya naik sebesar $${naik}^\\circ\\text{C}$. Berapa derajat Celcius suhu es tersebut sekarang?`,
      distractors: [awal - naik, -ans, ans + 4],
      correct_answer: ans,
      hints: ['Suhu naik berarti dijumlahkan (+).'],
      standard_md: `$$${awal} + ${naik} = ${ans}^\\circ\\text{C}$$`,
      trick_md: `Selisih mutlak $${naik} - ${Math.abs(awal)} = ${ans}^\\circ\\text{C}$.`,
    });
  }

  if (topic.kind === 'k5_pengukuran' || topic.kind === 'k5_rasio') {
    const speed = 50 + (k % 4) * 10;
    const timeH = 2 + (k % 3);
    const ans = speed * timeH;
    return wrap({
      body_md: `Sebuah bus antarkota berangkat pukul $07.00$ dengan kecepatan rata-rata tetap $${speed}\\text{ km/jam}$ dan tiba di kota tujuan pukul $${String(7 + timeH).padStart(2, '0')}.00$ tanpa berhenti. Berapa km jarak kedua kota tersebut?`,
      distractors: [ans + speed, Math.round(ans / 2), ans - 20],
      correct_answer: ans,
      hints: [`Lama perjalanan = ${timeH} jam.`, 'Jarak = Kecepatan × Waktu.'],
      standard_md: `$$s = ${speed} \\times ${timeH} = ${ans}\\text{ km}$$`,
      trick_md: `Langsung kalikan $${speed} \\times ${timeH} = ${ans}$.`,
    });
  }

  if (topic.kind.includes('data')) {
    const nAwal = 4;
    const meanAwal = 75 + k * 2;
    const nilaiBaru = 95 - k * 2;
    const ans = Math.round(((nAwal * meanAwal + nilaiBaru) / 5) * 10) / 10;
    const ansStr = Number.isInteger(ans) ? String(ans) : String(ans).replace('.', ',');
    return wrap({
      body_md: `Rata-rata nilai ulangan Matematika $${nAwal}$ siswa kelompok ${nama} adalah $${meanAwal}$. Ketika ${nama} ikut ulangan susulan dan meraih nilai $${nilaiBaru}$, berapakah rata-rata baru seluruh $5$ siswa tersebut?`,
      distractors: [meanAwal + 2, Math.round((meanAwal + nilaiBaru) / 2), meanAwal + 4],
      correct_answer: ansStr,
      hints: [`Total nilai 4 siswa = 4 × ${meanAwal} = ${nAwal * meanAwal}.`, 'Tambahkan nilai baru lalu bagi 5.'],
      standard_md: `$$\\bar{x}_{\\text{baru}} = \\frac{${nAwal * meanAwal} + ${nilaiBaru}}{5} = \\mathbf{${ansStr}}$$`,
      trick_md: `Selisih nilai (${nilaiBaru - meanAwal}) dibagi $5$ orang langsung ditambahkan ke rata-rata awal $\\Rightarrow$ **${ansStr}**.`,
    });
  }

  if (topic.kind.includes('luaskeliling') || topic.kind.includes('geometri') || topic.kind === 'k4_segibanyak' || topic.kind === 'k5_geo2d') {
    const p = 18 + k * 2;
    const l = 12 + k;
    const ans = 2 * (p + l);
    return wrap({
      body_md: `Pak Budi ingin memagari kebun sayurnya yang berbentuk persegi panjang dengan panjang $${p}\\text{ m}$ dan lebar $${l}\\text{ m}$ memakai kawat satu putaran. Berapa meter panjang kawat yang dibutuhkan?`,
      distractors: [p * l, p + l, ans + 4],
      correct_answer: ans,
      hints: ['Pagar mengelilingi tepi kebun berarti mencari Keliling persegi panjang.'],
      standard_md: `$$K = 2 \\times (${p} + ${l}) = ${ans}\\text{ m}$$`,
      trick_md: `Tambah panjang dan lebar ($${p + l}$) lalu kali $2 = ${ans}$.`,
    });
  }

  // Remaining SD topics: multidigit, kalibagi, campuran, sifat, ratusan, ribuan, kuadrat, romawi, pengukuran, koordinat
  const wadah = 5 + (k % 5);
  const isi = 12 + k * 2;
  const keluar = 8 + k;
  const ans = wadah * isi - keluar;
  return wrap({
    body_md: `Sebuah toko alat tulis menyediakan $${wadah}$ dus pensil yang masing-masing berisi $${isi}$ batang pensil. Siang ini terjual sebanyak $${keluar}$ batang pensil kepada siswa sekolah. Berapa batang pensil yang masih tersisa?`,
    distractors: [wadah * isi + keluar, wadah + isi - keluar, ans + 6],
    correct_answer: ans,
    hints: [`Hitung stok awal (${wadah} × ${isi}) lebih dulu.`, `Kurangkan dengan ${keluar}.`],
    standard_md: `$$(${wadah} \\times ${isi}) - ${keluar} = ${wadah * isi} - ${keluar} = ${ans}\\text{ batang}$$`,
    trick_md: `Dahulukan perkalian baru kurangi $${keluar} \\Rightarrow ${ans}$.`,
  });
}

function generateSdVisualAndStory() {
  const { SD_TOPICS } = require('./sd_curriculum');
  let seed = 777123;
  const rng = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  const out = [];
  for (const topic of SD_TOPICS) {
    for (let k = 0; k < 6; k++) {
      out.push(buildSdVisual(topic, k, rng));
    }
    for (let k = 0; k < 6; k++) {
      out.push(buildSdStory(topic, k, rng));
    }
  }
  return out;
}

module.exports = { generateSdVisualAndStory, buildSdVisual, buildSdStory };
