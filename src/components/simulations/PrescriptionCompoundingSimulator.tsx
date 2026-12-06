"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  FlaskConical,
  MessageSquareHeart,
  Scale,
  ShieldAlert,
  Tag,
} from "lucide-react";
import { Badge, Button, Card, Input, ScientificNotice } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

interface RxCalculationCheck {
  promptLabel: string;
  formulaHint: string;
  unit: string;
  expectedValue: number;
  tolerance: number;
}

interface PioQuestion {
  id: string;
  patientQuestion: string;
  choices: {
    text: string;
    score: number;
    feedback: string;
  }[];
}

interface BaseRxCase {
  id: string;
  badge: string;
  title: string;
  patientInfo: string;
  stockNote?: string;
  rxLines: string[];
  abbreviations: { abbr: string; meaning: string }[];
  screeningIssue: string;
  screeningOptions: string[];
  correctScreeningIdx: number;
  screeningExplanation: string;
  targetDosageForm: string;
  correctLabelType: "Putih (Obat Dalam)" | "Biru (Obat Luar)";
  extraLabelTags: string[];
  targetEquipment: string[];
  equipmentChoices: string[];
  compoundingSteps: string[];
  calculationCheck: RxCalculationCheck;
}

interface Farset2RxCase extends BaseRxCase {
  drpHighlights: string[];
  copyResepNote: string;
  pioQuestions: PioQuestion[];
}

const FARSET1_CASES: BaseRxCase[] = [
  {
    id: "f1-pulv",
    badge: "Peracikan Dasar 1 • Pulveres d.t.d.",
    title: "Resep 1 — Serbuk Bagi Pediatrik dengan d.t.d.",
    patientInfo: "An. Raka (6 tahun, 20 kg)",
    rxLines: [
      "R/ Parasetamol 250 mg",
      "   Klorfeniramin Maleat (CTM) 1 mg",
      "   Saccharum Lactis q.s.",
      "   m.f. pulv. d.t.d. No. X",
      "   S.t.d.d. pulv. I p.c.",
    ],
    abbreviations: [
      {
        abbr: "m.f. pulv. d.t.d. No. X",
        meaning: "Misce fac pulveres da tales doses No. X — campur dan buat serbuk bagi masing-masing takaran sebanyak 10 bungkus.",
      },
      {
        abbr: "S.t.d.d. pulv. I p.c.",
        meaning: "Signa ter de die pulveres I post coenam — tandai tiga kali sehari satu bungkus sesudah makan.",
      },
      { abbr: "q.s.", meaning: "Quantum satis — secukupnya (pengisi hingga bobot ± 300–500 mg/bungkus)." },
    ],
    screeningIssue: "Verifikasi kaidah penimbangan resep dengan tanda 'da tales doses (d.t.d.)':",
    screeningOptions: [
      "Karena terdapat d.t.d. No. X, seluruh takaran per bungkus dikalikan 10 (Parasetamol 2.500 mg dan CTM 10 mg), lalu dibagi rata menjadi 10 bungkus beretiket putih.",
      "Parasetamol cukup ditimbang 250 mg total lalu dibagi 10 bungkus tanpa dikalikan.",
      "Sediaan diserahkan menggunakan etiket biru karena merupakan sediaan serbuk racikan.",
    ],
    correctScreeningIdx: 0,
    screeningExplanation:
      "Tanda d.t.d. berarti jumlah yang tertulis di resep berlaku untuk SETIAP bungkus, sehingga total penimbangan harus dikali jumlah sediaan (×10).",
    targetDosageForm: "Pulveres (Serbuk Bagi — 10 bungkus)",
    correctLabelType: "Putih (Obat Dalam)",
    extraLabelTags: ["3x sehari 1 bungkus", "Sesudah makan"],
    targetEquipment: ["Mortir & Stamper", "Timbangan Miligram", "Kertas Perkamen & Sudip"],
    equipmentChoices: [
      "Mortir & Stamper",
      "Timbangan Miligram",
      "Kertas Perkamen & Sudip",
      "Cangkang Kapsul",
      "Pot Salep",
    ],
    compoundingSteps: [
      "Lapisi pori-pori mortir dengan sedikit Saccharum Lactis (SL) gerus halus.",
      "Karena bobot CTM sangat kecil (10 mg < batas 50 mg), lakukan pengenceran bertingkat/geometris dengan SL + indikator Carmin hingga homogen.",
      "Tambahkan Parasetamol 2.500 mg sedikit demi sedikit sambil digerus homogen dengan campuran CTM.",
      "Bagi massa serbuk secara visual/penimbangan sama banyak di atas 10 lembar kertas perkamen, bungkus rapi, lalu beri etiket putih.",
    ],
    calculationCheck: {
      promptLabel: "Total Bobot Parasetamol yang Harus Ditimbang (mg)",
      formulaHint: "Takaran per bungkus × jumlah bungkus = 250 mg × 10",
      unit: "mg",
      expectedValue: 2500,
      tolerance: 5,
    },
  },
  {
    id: "f1-caps",
    badge: "Peracikan Dasar 2 • Kapsul Tanpa d.t.d.",
    title: "Resep 2 — Kapsul Antinyeri Tanpa Tanda d.t.d.",
    patientInfo: "Ny. Sinta (34 tahun, 55 kg)",
    rxLines: [
      "R/ Asam Mefenamat 2.500 mg",
      "   Vitamin B1 100 mg",
      "   m.f. caps. No. X",
      "   S.p.r.n. caps. I p.c. (max 3 dd)",
    ],
    abbreviations: [
      {
        abbr: "m.f. caps. No. X",
        meaning: "Campur dan buatlah 10 kapsul (tanpa d.t.d. artinya bobot tertulis sudah untuk total 10 kapsul).",
      },
      { abbr: "S.p.r.n. caps. I p.c.", meaning: "Tandai bila perlu 1 kapsul sesudah makan (maksimal 3 kali sehari)." },
    ],
    screeningIssue: "Verifikasi aturan penimbangan resep kapsul TANPA tanda d.t.d.:",
    screeningOptions: [
      "Tanpa d.t.d., penimbangan total tetap 2.500 mg Asam Mefenamat + 100 mg Vitamin B1 untuk 10 kapsul (250 mg + 10 mg per kapsul), dikemas dengan etiket putih.",
      "Asam Mefenamat harus dikalikan 10 lagi menjadi 25.000 mg.",
      "Resep tanpa d.t.d. tidak dapat dibuat menjadi bentuk kapsul.",
    ],
    correctScreeningIdx: 0,
    screeningExplanation:
      "Bila resep tidak mencantumkan d.t.d., maka massa bahan yang tertulis adalah bobot TOTAL untuk seluruh 10 kapsul (250 mg Asam Mefenamat/kapsul).",
    targetDosageForm: "Kapsul Gelatin Keras (No. 1 / No. 0 — 10 kapsul)",
    correctLabelType: "Putih (Obat Dalam)",
    extraLabelTags: ["Bila perlu (nyeri)", "Sesudah makan"],
    targetEquipment: ["Mortir & Stamper", "Timbangan Miligram", "Cangkang Kapsul", "Kertas Perkamen & Sudip"],
    equipmentChoices: [
      "Mortir & Stamper",
      "Timbangan Miligram",
      "Cangkang Kapsul",
      "Kertas Perkamen & Sudip",
      "Pot Salep",
    ],
    compoundingSteps: [
      "Timbang Vitamin B1 100 mg dan Asam Mefenamat 2.500 mg (setara 5 tablet 500 mg bila memakai sediaan jadi).",
      "Gerus Vitamin B1 dalam mortir yang telah dilapisi sebagian serbuk, lalu tambahkan Asam Mefenamat secara pengenceran geometris hingga homogen.",
      "Hitung bobot isi per kapsul (2.600 mg / 10 = 260 mg) lalu pilih ukuran cangkang kapsul No. 1 atau No. 2 sesuai volume serbuk.",
      "Bagi serbuk ke dalam 10 cangkang kapsul dengan merata, bersihkan dinding luar kapsul dengan tisu bersih, masukkan wadah plastik & tempel etiket putih.",
    ],
    calculationCheck: {
      promptLabel: "Dosis Asam Mefenamat per 1 Kapsul (mg)",
      formulaHint: "Total Asam Mefenamat / jumlah kapsul = 2.500 mg / 10",
      unit: "mg",
      expectedValue: 250,
      tolerance: 5,
    },
  },
  {
    id: "f1-ung",
    badge: "Peracikan Dasar 3 • Unguentum / Salep 2-4",
    title: "Resep 3 — Salep 2-4 Antijamur & Keratolitik (Obat Luar)",
    patientInfo: "Tn. Budi (28 tahun, Dermatofitosis)",
    rxLines: [
      "R/ Acidum Salicylicum 2%",
      "   Sulfur Praecipitatum 4%",
      "   Vaselin Album ad 20 g",
      "   m.f. ungt.",
      "   S.u.e. b.d.d. applic. part. dol.",
    ],
    abbreviations: [
      { abbr: "m.f. ungt.", meaning: "Misce fac unguentum — campur dan buatlah sediaan salep." },
      { abbr: "ad 20 g", meaning: "Hingga bobot total seluruh salep mencapai 20 gram (bukan ditambah 20 g)." },
      { abbr: "S.u.e. b.d.d. applic. part. dol.", meaning: "Untuk pemakaian luar, oleskan 2 kali sehari pada bagian yang sakit." },
    ],
    screeningIssue: "Identifikasi kaidah teknik peracikan Acidum Salicylicum & Sulfur dalam basis Vaselin Album:",
    screeningOptions: [
      "Acidum Salicylicum ditetesi 2–3 tetes etanol 95% sebelum digerus halus agar tidak berpasir; Sulfur Praecipitatum diayak mesh 100 lalu dicampur ke basis Vaselin Album hingga bobot total 20 g dengan etiket biru.",
      "Acidum Salicylicum dilarutkan dalam 10 mL air panas lalu dicampur langsung dengan vaselin.",
      "Vaselin Album tetap ditimbang 20 g penuh di luar bobot zat aktif dan diberi etiket putih.",
    ],
    correctScreeningIdx: 0,
    screeningExplanation:
      "Asam salisilat bersifat ringan/mengiritasi hidung bila digerus kering sehingga ditetesi beberapa tetes etanol 95% terlebih dulu hingga mengering dalam mortir, lalu digabungkan dengan Vaselin Album sampai total 20 g ('ad 20 g') dan beretiket biru.",
    targetDosageForm: "Unguentum (Salep — Pot Salep 20 g)",
    correctLabelType: "Biru (Obat Luar)",
    extraLabelTags: ["OBAT LUAR", "Oleskan tipis 2x sehari"],
    targetEquipment: ["Mortir & Stamper", "Timbangan Miligram", "Pot Salep", "Ayakan Mesh 100 & Sudip"],
    equipmentChoices: [
      "Mortir & Stamper",
      "Timbangan Miligram",
      "Pot Salep",
      "Ayakan Mesh 100 & Sudip",
      "Cangkang Kapsul",
    ],
    compoundingSteps: [
      "Hitung bobot masing-masing: Asam Salisilat = 2% × 20 g = 400 mg; Sulfur = 4% × 20 g = 800 mg; Vaselin Album = 20.000 − 1.200 = 18.800 mg (18,8 g).",
      "Masukkan Acidum Salicylicum ke mortir, tetesi etanol 95% secukupnya (2–3 tetes), gerus hingga etanol menguap & serbuk halus.",
      "Tambahkan sebagian Vaselin Album untuk mengikat serbuk halus, lalu masukkan Sulfur Praecipitatum yang telah diayak (mesh 100) dan sisa Vaselin hingga homogen.",
      "Kumpulkan massa salep dengan sudip mika, masukkan ke dalam pot salep bertutup rapat, bersihkan tepi pot, dan tempelkan etiket BIRU bertuliskan 'OBAT LUAR'.",
    ],
    calculationCheck: {
      promptLabel: "Total Bobot Acidum Salicylicum yang Ditimbang (mg)",
      formulaHint: "2% × 20 g = (2/100) × 20.000 mg",
      unit: "mg",
      expectedValue: 400,
      tolerance: 5,
    },
  },
];

const FARSET2_CASES: Farset2RxCase[] = [
  {
    id: "f2-resep1",
    badge: "Farset 2 • Resep 1 (Racikan Antibiotik + Steroid)",
    title: "Resep 1 — Racikan Pulveres Pediatrik & Pemisahan Antibiotik",
    patientInfo: "An. Diandra (10 tahun, 30 kg)",
    stockNote: "Tersedia: Ampicillin kapsul 500 mg, Pehachlor tablet 4 mg, Pehacort tablet 5 mg, Carmin, Saccharum Lactis.",
    rxLines: [
      "R/ Ampicillin 500 mg",
      "   Pehachlor 2 mg",
      "   Pehacort 2,5 mg",
      "   m.f. pulv. d.t.d. No. XII",
      "   S. 3 dd pulv. I",
    ],
    abbreviations: [
      { abbr: "m.f. pulv. d.t.d. No. XII", meaning: "Buat serbuk bagi masing-masing takaran sebanyak 12 bungkus." },
      { abbr: "Carmin q.s.", meaning: "Pewarna indikator homogenitas pada pengenceran bertingkat tablet dosis kecil." },
      { abbr: "N.I. (Ne Iteretur)", meaning: "Tidak boleh diulang tanpa resep baru (wajib untuk antibiotik & kortikosteroid)." },
    ],
    drpHighlights: [
      "Antibiotik (Ampicillin) dipisahkan dalam wadah pot tersendiri dan diberi penandaan 'HABISKAN' serta 'TIDAK BOLEH DIULANG' (N.I.).",
      "Pehachlor (CTM 2 mg × 12 = 24 mg → 6 tablet @ 4 mg) dan Pehacort (Prednison 2,5 mg × 12 = 30 mg → 6 tablet @ 5 mg) diracik dengan metode pengenceran geometris + Carmin agar distribusi seragam.",
      "Cek kesesuaian dosis anak 30 kg: Ampicillin 500 mg tiap 8 jam (1.500 mg/hari = 50 mg/kgBB/hari, sesuai rentang pediatrik 50–100 mg/kgBB/hari).",
    ],
    screeningIssue: "Skrining Farmasetis & Peracikan pada Resep 1 (Ampicillin + Pehachlor + Pehacort):",
    screeningOptions: [
      "Pisahkan pengemasan/peracikan antara antibiotik (Ampicillin 12 kapsul) dengan racikan Pehachlor + Pehacort (menggunakan indikator Carmin + SL hingga homogen), serta cantumkan 'HABISKAN' dan 'TIDAK BOLEH DIULANG'.",
      "Seluruh 12 kapsul Ampicillin dibuka, digerus menjadi satu dengan Pehacort dalam 1 mortir tanpa indikator warna.",
      "Karena pasien anak 10 tahun, dosis Ampicillin diturunkan sepihak menjadi 100 mg tanpa konfirmasi.",
    ],
    correctScreeningIdx: 0,
    screeningExplanation:
      "Berdasarkan protokol FFUI Resep 1, antibiotik dipisahkan agar kepatuhan menghabiskan terapi terjaga (12 kapsul/sediaan terpisah) dan kombinasi dosis kecil Pehacort-Pehachlor diracik dengan Carmin sebagai kontrol homogenitas.",
    targetDosageForm: "2 Sediaan: Pot Antibiotik (12 bungkus) + Pot Racikan Antihistamin/Steroid",
    correctLabelType: "Putih (Obat Dalam)",
    extraLabelTags: ["HABISKAN (Antibiotik)", "TIDAK BOLEH DIULANG", "Sesudah makan"],
    targetEquipment: ["2 Mortir & Stamper", "Timbangan Miligram", "Carmin & Kertas Perkamen", "2 Pot Plastik + Etiket Putih"],
    equipmentChoices: [
      "2 Mortir & Stamper",
      "Timbangan Miligram",
      "Carmin & Kertas Perkamen",
      "2 Pot Plastik + Etiket Putih",
      "Lemari Pendingin",
    ],
    compoundingSteps: [
      "Hitung bahan untuk 12 bungkus: Ampicillin 500 mg × 12 = 12 kapsul; Pehachlor 2 mg × 12 = 24 mg (6 tab @4 mg); Pehacort 2,5 mg × 12 = 30 mg (6 tab @5 mg).",
      "Siapkan Mortir 1: gerus Pehachlor (6 tab) + Pehacort (6 tab) + sedikit Carmin + Saccharum Lactis hingga warna merah muda merata (homogen).",
      "Bagi menjadi 12 bagian sama banyak, bungkus perkamen, masukkan Pot A + etiket putih ('3x sehari 1 bungkus sesudah makan').",
      "Siapkan Ampicillin 12 takaran pada wadah Pot B terpisah + etiket putih bertuliskan 'HABISKAN' dan 'TIDAK BOLEH DIULANG'.",
    ],
    copyResepNote: "Antibiotik & kortikosteroid tidak boleh diulang (N.I.); bila seluruh resep ditebus penuh maka tertulis 'det' tanpa iterasi.",
    calculationCheck: {
      promptLabel: "Jumlah Tablet Pehacort (5 mg/tab) yang Diambil untuk 12 Bungkus (tablet)",
      formulaHint: "(2,5 mg × 12 bungkus) / 5 mg per tablet",
      unit: "tablet",
      expectedValue: 6,
      tolerance: 0,
    },
    pioQuestions: [
      {
        id: "f2-r1-q1",
        patientQuestion:
          "Ibu pasien bertanya: 'Kenapa obat anak saya dipisah jadi dua pot ya, Pak/Bu? Apakah nanti minumnya disatukan dan boleh dihentikan kalau demam atau batuknya sudah hilang?'",
        choices: [
          {
            text: "Jelaskan bahwa Pot B berisi antibiotik Ampicillin untuk mengatasi infeksi bakteri sehingga WAJIB diminum teratur tiap 8 jam sampai HABIS seluruh 12 takaran (tidak boleh berhenti mendadak untuk mencegah resistensi), sedangkan Pot A berisi anti-radang/alergi Pehacort-Pehachlor yang diminum 3x sehari sesudah makan.",
            score: 100,
            feedback: "Tepat sekali! Mengedukasi fungsi tiap pot, kepatuhan menghabiskan antibiotik, aturan makan, dan pencegahan resistensi.",
          },
          {
            text: "Sampaikan keduanya diminum bersamaan dan antibiotik boleh langsung dihentikan kalau anak sudah merasa sembuh.",
            score: 25,
            feedback: "Berbahaya: menghentikan antibiotik sebelum tuntas meningkatkan risiko kambuh dan resistensi bakteri.",
          },
        ],
      },
      {
        id: "f2-r1-q2",
        patientQuestion:
          "Ibu pasien melanjutkan: 'Apakah resep ini bisa langsung saya tebus ulang bulan depan di apotek kalau anak saya sakit lagi?'",
        choices: [
          {
            text: "Sampaikan bahwa resep mengandung antibiotik dan kortikosteroid golongan keras yang TIDAK BOLEH DIULANG (N.I.) tanpa pemeriksaan dan resep baru dari dokter.",
            score: 100,
            feedback: "Benar! Konsisten dengan status obat keras antibiotik-steroid dan aturan penandaan N.I.",
          },
          {
            text: "Boleh saja bu, tinggal bawa salinan resepnya nanti langsung kami racikkan kembali.",
            score: 20,
            feedback: "Salah secara regulasi dan keselamatan pasien: antibiotik & steroid racikan tidak boleh diulang tanpa evaluasi dokter.",
          },
        ],
      },
    ],
  },
  {
    id: "f2-resep2",
    badge: "Farset 2 • Resep 2 (DRP Tablet Salut & Duplikasi)",
    title: "Resep 2 — Polifarmasi Saluran Cerna (Inkompatibilitas & Duplikasi)",
    patientInfo: "Ny. Arabela (45 tahun, Keluhan Dispepsia & GERD)",
    stockNote: "Ratinal 150 mg (Ranitidin HCl tablet salut selaput), Pantozol 20 mg (Pantoprazol tablet salut enterik), Vometa (Domperidon 10 mg).",
    rxLines: [
      "R/ Ratinal 150 No. X",
      "   Pantozol 20 No. X",
      "   Vometa No. X",
      "   m.f. pulv. da in caps. No. X",
      "   S. man. et vesp. pulv. I prn",
    ],
    abbreviations: [
      { abbr: "m.f. pulv. da in caps. No. X", meaning: "Buat serbuk dan masukkan ke dalam 10 cangkang kapsul." },
      { abbr: "S. man. et vesp. pulv. I prn", meaning: "Tandai pagi (mane) dan malam (vespere) 1 kapsul bila perlu." },
    ],
    drpHighlights: [
      "Inkompatibilitas Farmasetis: Pantozol (Pantoprazole) adalah TABLET SALUT ENTERIK yang tidak tahan asam lambung dan TIDAK BOLEH digerus/dihancurkan! Ratinal (Ranitidin) adalah tablet salut selaput yang higroskopis & pahit.",
      "Duplikasi Terapi Klinis: Ratinal (H2RA) dan Pantozol (PPI) sama-sama menekan sekresi asam lambung; kombinasi bersamaan menimbulkan duplikasi kecuali ada indikasi khusus terpisah.",
      "Potensi Interaksi & Aturan Pakai: Vometa (Domperidon) + Ranitidin memiliki risiko pemanjangan interval QT, dan PPI (Pantoprazole) bekerja optimal diminum rutin 30–60 menit sebelum makan (bukan p.r.n.).",
    ],
    screeningIssue: "Identifikasi masalah farmasetis & klinis paling kritis pada Resep 2:",
    screeningOptions: [
      "Pantozol (salut enterik) & Ratinal TIDAK BOLEH digerus ke dalam kapsul karena merusak pelindung asam lambung; selain itu terjadi duplikasi terapi penekan asam (PPI + H2RA) — wajib hubungi dokter untuk konfirmasi pemberian tablet utuh & rasionalisasi terapi.",
      "Ketiga obat aman digerus menjadi satu dalam kapsul agar pasien hanya menelan 1 kapsul pagi dan malam.",
      "Cukup keluarkan Vometa dari racikan tanpa perlu menghubungi dokter.",
    ],
    correctScreeningIdx: 0,
    screeningExplanation:
      "Tablet salut enterik (Pantozol) melindungi pantoprazol dari degradasi HCl lambung. Penggerusan akan menginaktivasi obat sebelum diserap di usus, ditambah adanya duplikasi H2RA + PPI.",
    targetDosageForm: "Tablet Utuh Terpisah (Hasil Klarifikasi Dokter — TIDAK Digerus)",
    correctLabelType: "Putih (Obat Dalam)",
    extraLabelTags: ["Telan utuh (jangan digerus)", "Minum sebelum makan"],
    targetEquipment: ["Lembar Klarifikasi Dokter", "Referensi PIONAS/MIMS", "Kemasan Strip Asli & Etiket Putih"],
    equipmentChoices: [
      "Lembar Klarifikasi Dokter",
      "Referensi PIONAS/MIMS",
      "Kemasan Strip Asli & Etiket Putih",
      "Mortir & Stamper (Untuk Menggerus)",
      "Cangkang Kapsul",
    ],
    compoundingSteps: [
      "Tunda peracikan segera setelah melihat instruksi 'm.f. pulv. da in caps' terhadap sediaan salut enterik (Pantozol).",
      "Susun poin klarifikasi ke dokter: (1) usul penghentian penggerusan / dispensasi tablet utuh, (2) klarifikasi duplikasi Ratinal + Pantozol & aturan minum prn.",
      "Setelah dokter menyetujui pemberian sediaan utuh (mis. Pantozol 20 mg 1x1 a.c. + Vometa 3x1 a.c. prn), siapkan obat dalam strip utuh.",
      "Berikan etiket terpisah per obat beserta peringatan tegas agar tablet ditelan utuh tanpa dibelah/digerus.",
    ],
    copyResepNote: "Jika salah satu obat dihentikan/ditunda sesuai konfirmasi dokter, catat perubahan pada lembar resep asli dengan paraf & tanggal konfirmasi dokter.",
    calculationCheck: {
      promptLabel: "Jumlah Tablet Utuh Pantozol 20 mg yang Disiapkan Setelah Konfirmasi Bentuk Utuh (tablet)",
      formulaHint: "Jumlah tablet sesuai permintaan resep No. X tanpa penggerusan",
      unit: "tablet",
      expectedValue: 10,
      tolerance: 0,
    },
    pioQuestions: [
      {
        id: "f2-r2-q1",
        patientQuestion:
          "Ny. Arabela bertanya: 'Dokter tadi bilang obatnya mau diracik jadi satu kapsul biar praktis. Kenapa apotekernya sekarang memberi tablet terpisah dan meminta saya tidak menggerusnya?'",
        choices: [
          {
            text: "Jelaskan dengan empatik bahwa Pantozol dilapisi salut khusus (salut enterik) agar tidak hancur oleh asam lambung sebelum sampai ke usus. Setelah berkoordinasi dengan dokter demi efektivitas obat, tablet diberikan utuh untuk ditelan langsung dengan air 30 menit sebelum makan.",
            score: 100,
            feedback: "Luar biasa! Menjelaskan alasan ilmiah secara mudah dipahami, menegaskan hasil koordinasi dokter, serta waktu minum optimal.",
          },
          {
            text: "Jawab singkat saja: 'Memang aturannya begitu bu, kalau mau silakan digerus sendiri di rumah pakai sendok.'",
            score: 10,
            feedback: "Salah total: membiarkan pasien menggerus tablet salut enterik menyebabkan kegagalan terapi!",
          },
        ],
      },
      {
        id: "f2-r2-q2",
        patientQuestion:
          "Pasien bertanya lagi: 'Bagaimana jarak minum antara Pantozol dan Vometa, serta gejala apa yang harus saya perhatikan?'",
        choices: [
          {
            text: "Pantozol diminum rutin pagi hari 30–60 menit sebelum makan; Vometa diminum 15–30 menit sebelum makan bila mual/kembung saja (jangka pendek), serta waspadai keluhan berdebar atau pusing hebat.",
            score: 100,
            feedback: "Tepat! Mencakup waktu minum farmakokinetik lambung yang akurat dan edukasi pemantauan efek samping.",
          },
          {
            text: "Minum semua obat setelah makan malam agar lambung terasa penuh.",
            score: 35,
            feedback: "Kurang tepat: PPI (Pantozol) dan prokinetik (Domperidon) bekerja paling baik sebelum makan.",
          },
        ],
      },
    ],
  },
  {
    id: "f2-resep4",
    badge: "Farset 2 • Resep 4 (ITER 3x & Kardiovaskular)",
    title: "Resep 4 — Polifarmasi Kardiovaskular ITER 3x & Salinan Resep",
    patientInfo: "Tn. Antoni Dwi (49 tahun, Penyakit Jantung Koroner & Dislipidemia)",
    stockNote: "Terdapat tanda 'ITER 3x' di kiri atas resep (total hak pengambilan = 1 kali resep asli + 3 kali pengulangan = 4 kali).",
    rxLines: [
      "ITER 3x",
      "R/ ISDN 5 mg No. X        S. p.r.n. sublingual (nyeri dada)",
      "R/ Simvastatin 20 mg No. X S. 1 dd tab I o.n.",
      "R/ Concor 2,5 mg No. X     S. 1 dd tab I m.",
      "R/ Plavix 75 mg No. X      S. 1 dd tab I p.c.",
    ],
    abbreviations: [
      { abbr: "ITER 3x", meaning: "Resep dapat diulang sebanyak 3 kali setelah pengambilan resep asli pertama selesai." },
      { abbr: "o.n. (omni nocte)", meaning: "Setiap malam sebelum tidur (waktu sintesis kolesterol hati maksimal)." },
      { abbr: "det orig / det iter 1x", meaning: "Penandaan pada Copy Resep bahwa resep asli (orig) atau iterasi ke-1 sudah diberikan." },
    ],
    drpHighlights: [
      "Interaksi Klinis ISDN + Concor (Bisoprolol): Efek vasodilator + beta-bloker dapat menimbulkan hipotensi aditif/ortostatik (edukasi pasien bangkit perlahan dari posisi duduk/tidur).",
      "Cara Pemakaian Kritis ISDN Sublingual: Letakkan di bawah lidah saat serangan nyeri dada (angina), JANGAN ditelan langsung; maksimal 3 tablet tiap 5 menit, segera ke IGD bila nyeri menetap > 15 menit.",
      "Copy Resep Wajib Dibuat karena terdapat instruksi ITER 3x (setelah pengambilan pertama ditulis 'det orig', tersisa 3 kali pengulangan).",
    ],
    screeningIssue: "Penilaian Klinis & Administrasi Copy Resep pada Resep 4 (ITER 3x):",
    screeningOptions: [
      "Waspadai risiko hipotensi aditif ISDN + Concor, edukasi teknik sublingual ISDN & minum Simvastatin malam hari, serta terbitkan Copy Resep bertanda 'det orig' (masih tersisa 3 kali iterasi).",
      "Pasien diberi Copy Resep bertanda 'nedet' karena resep ITER 3x hanya berlaku 1 kali tebus.",
      "ISDN 5 mg ditelan rutin setiap pagi bersamaan dengan Simvastatin dan Concor.",
    ],
    correctScreeningIdx: 0,
    screeningExplanation:
      "Pada resep ITER 3x pengambilan pertama, copy resep ditulis dengan keterangan 'det orig' untuk masing-masing R/ sehingga pasien masih memiliki hak menebus ulang 3 kali lagi di apotek.",
    targetDosageForm: "Tablet Konvensional & Tablet Sublingual + Copy Resep",
    correctLabelType: "Putih (Obat Dalam)",
    extraLabelTags: ["ISDN: Di bawah lidah bila nyeri dada", "Simvastatin: Malam hari", "Lampiran Copy Resep (det orig)"],
    targetEquipment: ["Blanko Copy Resep", "Stempel Apotek", "Etiket Putih & Plastik Klip Obat", "Referensi Interaksi Obat"],
    equipmentChoices: [
      "Blanko Copy Resep",
      "Stempel Apotek",
      "Etiket Putih & Plastik Klip Obat",
      "Referensi Interaksi Obat",
      "Timbangan Miligram",
    ],
    compoundingSteps: [
      "Verifikasi kelengkapan resep asli (tanda ITER 3x, paraf dokter, usia pasien 49 tahun).",
      "Siapkan keempat obat sesuai jumlah (masing-masing 10 tablet) dan beri etiket instruksi berbeda sesuai farmakokinetik masing-masing.",
      "Tulis Copy Resep lengkap mencantumkan 'ITER 3x' di bagian atas dan tanda 'det orig' di tiap item R/, beri tanggal, tanda tangan APA, dan cap apotek.",
      "Lakukan PIO terstruktur mengenai ISDN sublingual, waktu minum malam Simvastatin, serta kewaspadaan perdarahan Plavix (clopidogrel) & pusing hipotensi.",
    ],
    copyResepNote: "Pengambilan ke-1: tandai 'det orig' pada R/1–R/4 (sisa 3x iter). Pengambilan ke-2: 'det iter 1x', ke-3: 'det iter 2x', ke-4: 'det iter 3x' / 'det lengkap'.",
    calculationCheck: {
      promptLabel: "Total Maksimal Pengambilan Obat yang Diizinkan (Resep Asli + ITER 3x) (kali)",
      formulaHint: "1 (resep asli) + 3 (jumlah pengulangan iter)",
      unit: "kali",
      expectedValue: 4,
      tolerance: 0,
    },
    pioQuestions: [
      {
        id: "f2-r4-q1",
        patientQuestion:
          "Tn. Antoni bertanya: 'Kalau tiba-tiba dada saya nyeri sekali, tablet ISDN ini langsung saya telan pakai air segelas atau bagaimana ya, Dok/Apoteker?'",
        choices: [
          {
            text: "Jangan ditelan! Letakkan 1 tablet ISDN 5 mg di bawah lidah sambil duduk tenang hingga larut agar bekerja cepat dalam 2–5 menit. Jika nyeri belum mereda setelah 5 menit, boleh ulangi maksimal total 3 tablet; bila nyeri tetap ada > 15 menit segera ke IGD.",
            score: 100,
            feedback: "Sangat akurat dan menyelamatkan nyawa! Teknik sublingual, posisi duduk (cegah jatuh karena hipotensi), dan red-flag ke IGD dijelaskan jelas.",
          },
          {
            text: "Telan saja langsung dengan air hangat setelah makan supaya tidak pahit di mulut.",
            score: 10,
            feedback: "Berbahaya! Jika ditelan, ISDN mengalami metabolisme lintas pertama di hati sehingga efek anti-angina akut gagal bekerja cepat.",
          },
        ],
      },
      {
        id: "f2-r4-q2",
        patientQuestion:
          "Pasien juga bertanya: 'Kapan saya harus minum Simvastatin dan bagaimana menyimpan salinan resepnya?'",
        choices: [
          {
            text: "Simvastatin 20 mg diminum 1 kali sehari malam sebelum tidur (saat sintesis kolesterol paling tinggi). Simpan baik-baik Copy Resep bertanda 'det orig' ini untuk menebus ulang sisa 3 kali tanpa harus antre resep baru bila kondisi stabil.",
            score: 100,
            feedback: "Komprehensif! Menjawab alasan kronoterapi Simvastatin sekaligus fungsi praktis Copy Resep ITER 3x.",
          },
          {
            text: "Simvastatin diminum pagi bersama Plavix dan salinan resep boleh dibuang setelah obat habis.",
            score: 25,
            feedback: "Salah: Simvastatin memiliki waktu paruh pendek sehingga optimal malam hari, dan copy resep wajib disimpan untuk iterasi.",
          },
        ],
      },
    ],
  },
  {
    id: "f2-resep5",
    badge: "Farset 2 • Resep 5 (Pengenceran Krim Kombinasi)",
    title: "Resep 5 — Peracikan Krim Antijamur-Steroid dari Sediaan Jadi",
    patientInfo: "An. Diandra (10 tahun, Infeksi Kulit Campuran)",
    stockNote: "Stok apotek tersedia: Kalpanax Cream (Miconazole Nitrate 2% tube 10 g), Hydrocortisone Cream 2,5% (tube 5 g), dan basis Ceramide.",
    rxLines: [
      "R/ Miconazole Nitrate 1%",
      "   Hidrokortison 1%",
      "   Ceramide ad 10 g",
      "   m.f. cream",
      "   S. U. E.",
    ],
    abbreviations: [
      { abbr: "ad 10 g", meaning: "Hingga bobot total sediaan krim mencapai 10 gram." },
      { abbr: "S. U. E.", meaning: "Signa usus externus — tandai untuk pemakaian luar (Etiket Biru)." },
    ],
    drpHighlights: [
      "Perhitungan Pengenceran Krim Jadi (M1·V1 = M2·V2): Kalpanax 2% yang dibutuhkan = (1% / 2%) × 10 g = 5 gram; Krim Hidrokortison 2,5% = (1% / 2,5%) × 10 g = 4 gram; sisa basis Ceramide = 10 − (5 + 4) = 1 gram.",
      "Edukasi Terapi Topikal Anak: Oles tipis pada area terinfeksi saja; hindari pemakaian steroid jangka panjang atau oklusi rapat pada kulit anak untuk mencegah atrofi kulit.",
    ],
    screeningIssue: "Verifikasi perhitungan pengenceran sediaan krim jadi untuk membuat 10 g krim kombinasi:",
    screeningOptions: [
      "Timbang 5 g Kalpanax Cream 2% + 4 g Krim Hidrokortison 2,5% + 1 g basis Ceramide (total 10 g), campur secara levigasi hingga homogen dalam mortir, kemas pot salep + Etiket Biru.",
      "Campurkan 1 tube penuh Kalpanax (10 g) dengan 1 tube penuh Hidrokortison (5 g) lalu tambah Ceramide 10 g.",
      "Gunakan etiket putih karena mengandung kortikosteroid.",
    ],
    correctScreeningIdx: 0,
    screeningExplanation:
      "Dengan rumus pengenceran C1×W1 = C2×W2: dibutuhkan 5 g Kalpanax 2% (mengandung 100 mg miconazole = 1% dalam 10 g) dan 4 g Hidrokortison 2,5% (mengandung 100 mg hidrokortison = 1% dalam 10 g), lalu cukupkan dengan 1 g Ceramide.",
    targetDosageForm: "Krim Kombinasi Topikal (Pot 10 g)",
    correctLabelType: "Biru (Obat Luar)",
    extraLabelTags: ["OBAT LUAR", "Oleskan tipis pada lesi"],
    targetEquipment: ["Mortir & Stamper", "Timbangan Gram/Miligram", "Kertas Perkamen Penimbang Krim", "Pot Salep + Sudip Mika + Etiket Biru"],
    equipmentChoices: [
      "Mortir & Stamper",
      "Timbangan Gram/Miligram",
      "Kertas Perkamen Penimbang Krim",
      "Pot Salep + Sudip Mika + Etiket Biru",
      "Cangkang Kapsul",
    ],
    compoundingSteps: [
      "Timbang masing-masing di atas kertas perkamen yang telah ditara: Kalpanax Cream 2% (5,0 g), Hydrocortisone Cream 2,5% (4,0 g), dan basis Ceramide (1,0 g).",
      "Masukkan basis Ceramide sebagian ke dalam mortir, tambahkan Hydrocortisone Cream lalu Kalpanax Cream sedikit demi sedikit dan aduk perlahan searah hingga homogen (hindari penggerusan kasar agar emulsi tidak pecah).",
      "Pindahkan seluruh krim ke dalam pot salep 10 g menggunakan sudip mika.",
      "Beri Etiket Biru bertuliskan 'OBAT LUAR' dan cantumkan Beyond Use Date (BUD maksimal 30 hari untuk racikan mengandung air).",
    ],
    copyResepNote: "Racikan krim antibiotik/steroid/antifungal topikal sebaiknya tidak diulang otomatis tanpa evaluasi penyembuhan lesi oleh dokter.",
    calculationCheck: {
      promptLabel: "Jumlah Krim Hidrokortison 2,5% yang Harus Ditimbang (gram)",
      formulaHint: "W1 = (1% × 10 g) / 2,5% = 10 / 2,5",
      unit: "g",
      expectedValue: 4,
      tolerance: 0.1,
    },
    pioQuestions: [
      {
        id: "f2-r5-q1",
        patientQuestion:
          "Ibu anak bertanya: 'Cara pakainya dioles seberapa banyak bu? Boleh dipakai terus sampai berminggu-minggu dan ditaruh di suhu ruang selama berbulan-bulan?'",
        choices: [
          {
            text: "Oleskan TIPIS merata setelah kulit dibersihkan dan dikeringkan (cukup seujung jari/FTU), gunakan 1–2 minggu sesuai anjuran dokter (jangan terus-menerus bila kemerahan sudah hilang karena mengandung steroid), dan karena krim merupakan racikan berbasis air, masa simpan maksimal (BUD) adalah 30 hari.",
            score: 100,
            feedback: "Sempurna! Mengajarkan aturan oles tipis, peringatan kortikosteroid anak, dan Beyond Use Date (BUD 30 hari) krim racikan.",
          },
          {
            text: "Oleskan tebal-tebal lalu tutup rapat dengan plester, dan simpan sisanya hingga tahun depan.",
            score: 15,
            feedback: "Keliru: oklusi meningkatkan absorpsi sistemik steroid pada anak dan krim racikan stabil maksimal 30 hari.",
          },
        ],
      },
    ],
  },
  {
    id: "f2-resep7",
    badge: "Farset 2 • Resep 7 (Overdosis Pediatrik & nedet)",
    title: "Resep 7 — Skrining Dosis Pediatrik (Overdosis & Bentuk Sediaan Bayi)",
    patientInfo: "An. Cyntia (1 tahun 1 bulan, BB 11 kg)",
    stockNote: "Ibu pasien menyampaikan masih memiliki stok Tempra di rumah dan baru saja menebus Erythrin saja.",
    rxLines: [
      "R/ Erythrin 200 mg/5 mL fl I",
      "   S. 4 dd cth 1/2",
      "R/ Tempra Syr (160 mg/5 mL) 60 mL fl I",
      "   S. p.r.n. cth II",
    ],
    abbreviations: [
      { abbr: "cth (cochlear theae)", meaning: "Sendok takar 5 mL (cth 1/2 = 2,5 mL; cth II = 10 mL)." },
      { abbr: "nedet (ne detur)", meaning: "Tanda pada Copy Resep bahwa obat tersebut BELUM diserahkan/ditebus." },
    ],
    drpHighlights: [
      "OVERDOSIS PARASETAMOL BERAT: Pada Tempra Syr (160 mg/5 mL), aturan 'cth II' = 10 mL = 320 mg sekali minum! Padahal dosis lazim bayi 11 kg (10–15 mg/kgBB/kali) hanya 110–165 mg sekali minum!",
      "Ketidaktepatan Bentuk Sediaan (< 2 tahun): Untuk bayi usia 1 tahun 1 bulan, lebih tepat memakai Tempra DROPS (80 mg/0,8 mL) dengan dosis 1,2 mL (120 mg) tiap 4–6 jam.",
      "Cek Dosis Antibiotik Erythrin (Eritromisin 200 mg/5 mL): 4 × cth 1/2 (2,5 mL = 100 mg) → 400 mg/hari = 36,4 mg/kgBB/hari (sesuai rentang lazim 30–50 mg/kgBB/hari), wajib dikocok dahulu & dihabiskan.",
    ],
    screeningIssue: "Temuan DRP Kritis & Administrasi Copy Resep pada Pasien Bayi 11 kg:",
    screeningOptions: [
      "Tempra Syr 'cth II' (320 mg/kali) berisiko OVERDOSIS hepatotoksik pada bayi 11 kg! Wajib klarifikasi ke dokter untuk turun dosis ke 120–160 mg/kali atau beralih ke Tempra Drops 1,2 mL, serta tulis 'nedet' di Copy Resep jika tidak ditebus.",
      "Dosis Tempra cth II (10 mL) sudah aman untuk bayi 11 kg karena hanya diminum saat demam (prn).",
      "Antibiotik Erythrin 4 × 2,5 mL harus ditulis 'nedet' juga dan tidak perlu dikocok sebelum minum.",
    ],
    correctScreeningIdx: 0,
    screeningExplanation:
      "320 mg pada BB 11 kg setara ~29 mg/kgBB/kali (hampir 2× batas aman 15 mg/kgBB/kali!). Di samping itu, untuk resep yang belum diambil pasien dicatat sebagai 'nedet' pada salinan resep.",
    targetDosageForm: "Suspensi Oral Pediatrik + Salinan Resep (det / nedet)",
    correctLabelType: "Putih (Obat Dalam)",
    extraLabelTags: ["Erythrin: KOCOK DAHULU & HABISKAN", "Copy Resep: Erythrin (det) / Tempra (nedet)"],
    targetEquipment: ["Lembar Klarifikasi Dokter", "Sendok Takar / Pipet 2,5 mL", "Blanko Copy Resep", "Etiket Putih + Stiker Kocok Dahulu"],
    equipmentChoices: [
      "Lembar Klarifikasi Dokter",
      "Sendok Takar / Pipet 2,5 mL",
      "Blanko Copy Resep",
      "Etiket Putih + Stiker Kocok Dahulu",
      "Pot Salep",
    ],
    compoundingSteps: [
      "Hitung dosis rentang aman parasetamol bayi 11 kg: 10–15 mg/kgBB/kali = 110–165 mg/kali. Dosis tertulis cth II (320 mg) = OVERDOSIS!",
      "Hubungi dokter untuk klarifikasi penurunan dosis Tempra (atau koreksi menjadi Tempra Drops 1,2 mL bila demam) serta cek jenis sediaan yang dimiliki ibu di rumah.",
      "Untuk Erythrin 200 mg/5 mL sirup kering: rekonstitusi dengan aquadest hingga tanda batas (bila suspensi kering), beri etiket putih '4x sehari 2,5 mL (1/2 sendok takar)', stiker KOCOK DAHULU & HABISKAN.",
      "Terbitkan Copy Resep: tandai R/1 Erythrin = 'det' (sudah diambil) dan R/2 Tempra = 'nedet' (belum diambil).",
    ],
    copyResepNote: "R/1 Erythrin 200 fl I → 'det'; R/2 Tempra Syr (setelah koreksi dosis) → 'nedet' karena ibu sudah memiliki stok di rumah.",
    calculationCheck: {
      promptLabel: "Kandungan Parasetamol dari Takaran Salah 'cth II' Tempra Syr 160 mg/5 mL (mg)",
      formulaHint: "cth II = 10 mL; kadar = (10 mL / 5 mL) × 160 mg",
      unit: "mg",
      expectedValue: 320,
      tolerance: 5,
    },
    pioQuestions: [
      {
        id: "f2-r7-q1",
        patientQuestion:
          "Ibu An. Cyntia berkata: 'Di rumah saya memang punya Tempra Sirup kak, nanti pas anak demam saya kasihkan 2 sendok teh seperti resep ya?'",
        choices: [
          {
            text: "Segera cegah dengan tenang! Jelaskan bahwa 2 sendok teh (10 mL = 320 mg) terlalu tinggi/berisiko overdosis hati untuk berat badan adik 11 kg. Pastikan dulu sediaan di rumah apakah Sirup (160 mg/5 mL → maksimal 3,75–5 mL) atau Drops (80 mg/0,8 mL → 1,2–1,5 mL) sesuai konfirmasi dosis terbaru dari dokter.",
            score: 100,
            feedback: "Luar biasa! Mencegah kesalahan pemberian dosis serius di rumah dengan verifikasi kekuatan produk yang dimiliki ibu dan angka takaran pasti.",
          },
          {
            text: "Iya bu, ikuti saja 2 sendok takar kalau demamnya tinggi di atas 39°C.",
            score: 5,
            feedback: "Kritis & berbahaya: membiarkan pasien memberi 320 mg pada bayi 11 kg berisiko toksisitas parasetamol!",
          },
        ],
      },
      {
        id: "f2-r7-q2",
        patientQuestion:
          "Ibu bertanya lagi: 'Lalu untuk antibiotik Erythrin-nya bagaimana cara mengukur 2,5 mL dan berapa lama penyimpanannya setelah dicampur air?'",
        choices: [
          {
            text: "Kocok botol kuat-kuat sebelum menuang, gunakan pipet/spuit oral 2,5 mL (bukan sendok makan rumah), berikan teratur tiap 6 jam sampai habis, dan simpan sediaan sirup rekonstitusi maksimal 7–14 hari sesuai instruksi kemasan (buang sisa setelah terapi selesai).",
            score: 100,
            feedback: "Tepat sekali! Mengedukasi teknik pengocokan suspensi, akurasi alat ukur 2,5 mL, interval 6 jam, dan stabilitas sirup kering.",
          },
          {
            text: "Pakai sendok teh dapur setengah saja kira-kira, lalu sisanya disimpan di kulkas selama 6 bulan.",
            score: 20,
            feedback: "Salah: sendok rumah tidak akurat dan sirup rekonstitusi antibiotik cepat terdegradasi setelah > 14 hari.",
          },
        ],
      },
    ],
  },
];

export function PrescriptionCompoundingSimulator({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
  preset = "farset-1",
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
  preset?: string;
}) {
  const { saveSimulationResult } = useLabData();
  const isFarset2 = preset.includes("farset-2");

  const cases: (BaseRxCase | Farset2RxCase)[] = useMemo(
    () => (isFarset2 ? FARSET2_CASES : FARSET1_CASES),
    [isFarset2]
  );

  const [caseId, setCaseId] = useState<string>(isFarset2 ? FARSET2_CASES[0].id : FARSET1_CASES[0].id);
  const activeCase = cases.find((c) => c.id === caseId) ?? cases[0];

  const [selectedScreenIdx, setSelectedScreenIdx] = useState<number | null>(null);
  const [calcInputVal, setCalcInputVal] = useState<string>("");
  const [selectedLabel, setSelectedLabel] = useState<"Putih (Obat Dalam)" | "Biru (Obat Luar)" | null>(null);
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [pioAnswers, setPioAnswers] = useState<Record<string, number>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSelectCase = (rc: BaseRxCase | Farset2RxCase) => {
    setCaseId(rc.id);
    setSelectedScreenIdx(null);
    setCalcInputVal("");
    setSelectedLabel(null);
    setSelectedEquipment([]);
    setCheckedSteps([]);
    setPioAnswers({});
    setSavedNotice(false);
  };

  const toggleEquip = (eq: string) => {
    setSelectedEquipment((prev) =>
      prev.includes(eq) ? prev.filter((x) => x !== eq) : [...prev, eq]
    );
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  const screeningCorrect = selectedScreenIdx === activeCase.correctScreeningIdx;
  const parsedCalc = Number(calcInputVal);
  const calcValidInput = calcInputVal.trim() !== "" && !Number.isNaN(parsedCalc);
  const calcCorrect =
    calcValidInput &&
    Math.abs(parsedCalc - activeCase.calculationCheck.expectedValue) <=
      activeCase.calculationCheck.tolerance;
  const labelCorrect = selectedLabel === activeCase.correctLabelType;

  const farset2Case = isFarset2 ? (activeCase as Farset2RxCase) : null;
  const pioScoreAverage = useMemo(() => {
    if (!farset2Case) return null;
    const answered = farset2Case.pioQuestions.filter((q) => pioAnswers[q.id] !== undefined);
    if (!answered.length) return null;
    const total = answered.reduce(
      (sum, q) => sum + (q.choices[pioAnswers[q.id]]?.score ?? 0),
      0
    );
    return Math.round(total / farset2Case.pioQuestions.length);
  }, [farset2Case, pioAnswers]);

  const handleSave = () => {
    const calculationResults: Record<string, string | number> = {
      [isFarset2 ? "Skrining DRP & Klarifikasi" : "Verifikasi Kaidah Penimbangan"]:
        screeningCorrect ? "Tepat" : "Perlu Tinjauan",
      [activeCase.calculationCheck.promptLabel]: calcValidInput
        ? `${parsedCalc} ${activeCase.calculationCheck.unit} (${calcCorrect ? "Benar" : `Target: ${activeCase.calculationCheck.expectedValue}`})`
        : "Belum diisi",
      "Etiket Dipilih": selectedLabel
        ? `${selectedLabel}${labelCorrect ? " ✓" : " (Kurang Tepat)"}`
        : "Belum dipilih",
    };

    if (isFarset2 && farset2Case) {
      calculationResults["Skor Konseling PIO"] =
        pioScoreAverage !== null ? `${pioScoreAverage}/100` : "Belum diselesaikan";
    } else {
      calculationResults["Urutan Peracikan"] = `${checkedSteps.length}/${activeCase.compoundingSteps.length} langkah diverifikasi`;
    }

    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "prescription",
      parameters: {
        Praktikum: isFarset2 ? "Farmasetika 2 (Skrining Lanjut & PIO)" : "Farmasetika 1 (Peracikan Dasar)",
        Kasus: activeCase.title,
        Pasien: activeCase.patientInfo,
        Sediaan: activeCase.targetDosageForm,
      },
      materialsUsed: selectedEquipment.length ? selectedEquipment : activeCase.targetEquipment,
      calculationResults,
      outcomeSummary: isFarset2
        ? `Simulasi Farmasetika 2 (${activeCase.title}): Skrining ${screeningCorrect ? "Tepat" : "Perlu Koreksi"}, Etiket ${selectedLabel ?? "-"}, PIO ${pioScoreAverage !== null ? `${pioScoreAverage}/100` : "Belum Diisi"}.`
        : `Simulasi Peracikan Farmasetika 1 (${activeCase.title}): Penimbangan ${calcCorrect ? "Tepat" : "Perlu Cek"}, ${checkedSteps.length}/${activeCase.compoundingSteps.length} tahap peracikan selesai.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      {isFarset2 ? (
        <ScientificNotice variant="info" title="Praktikum Farmasetika 2 — Skrining Resep Lanjut, DRP, Copy Resep & PIO">
          Analisis kasus resep polifarmasi dan racikan khusus Farmasetika 2 (Resep 1–7), temukan DRP farmasetis/klinis, hitung pengenceran atau dosis, verifikasi aturan Copy Resep, lalu praktikkan Pelayanan Informasi Obat (PIO).
        </ScientificNotice>
      ) : (
        <ScientificNotice variant="info" title="Praktikum Farmasetika 1 — Pembacaan Resep & Teknik Peracikan Dasar">
          Fokus pada pembacaan singkatan Latin standar, perbedaan penimbangan d.t.d. vs tanpa d.t.d., perhitungan bobot bahan, pemilihan alat peracikan, penentuan etiket (Putih/Biru), serta alur pencampuran sediaan (Pulveres, Kapsul, dan Salep).
        </ScientificNotice>
      )}

      {/* Course-specific case tabs */}
      <div className="flex flex-wrap gap-2">
        {cases.map((rc) => (
          <Button
            key={rc.id}
            size="sm"
            variant={caseId === rc.id ? "primary" : "outline"}
            onClick={() => handleSelectCase(rc)}
          >
            <FileText className="h-3.5 w-3.5" />
            {rc.title.split("—")[0].trim()}
          </Button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Left: Prescription Sheet & Latin Decoder */}
        <Card className="lg:col-span-5 p-5 space-y-4">
          <div className="border-b border-brand-border pb-3">
            <Badge variant={isFarset2 ? "warning" : "mint"}>{activeCase.badge}</Badge>
            <h3 className="mt-1.5 text-sm font-bold text-brand-primary">{activeCase.title}</h3>
            <p className="text-xs text-brand-muted mt-0.5">Pro: {activeCase.patientInfo}</p>
            {activeCase.stockNote && (
              <p className="mt-2 rounded-lg bg-brand-accent/40 px-2.5 py-1.5 text-[11px] text-brand-primary">
                <strong>Catatan Stok/Kondisi:</strong> {activeCase.stockNote}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-brand-secondary/70 bg-[#FCFDFB] p-4 font-mono text-xs space-y-1.5 text-brand-primary shadow-inner">
            {activeCase.rxLines.map((line, i) => (
              <p key={i} className="whitespace-pre-wrap">
                {line}
              </p>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-brand-primary">
              Dekoder Singkatan Resep Latin:
            </p>
            <div className="space-y-1.5">
              {activeCase.abbreviations.map((ab) => (
                <div key={ab.abbr} className="rounded-lg bg-brand-bg px-3 py-2 text-xs">
                  <strong className="text-brand-primary">{ab.abbr}</strong>: {ab.meaning}
                </div>
              ))}
            </div>
          </div>

          {farset2Case && (
            <div className="space-y-2 pt-2 border-t border-brand-border">
              <p className="text-xs font-semibold text-brand-primary flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                Catatan Skrining DRP & Copy Resep:
              </p>
              <ul className="space-y-1.5 text-[11px] text-brand-text list-disc pl-4">
                {farset2Case.drpHighlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <div className="rounded-lg border border-brand-border bg-brand-bg p-2.5 text-[11px] text-brand-primary">
                <strong>Aturan Salinan Resep:</strong> {farset2Case.copyResepNote}
              </div>
            </div>
          )}
        </Card>

        {/* Right: Step-by-step Interactive Modules */}
        <div className="lg:col-span-7 space-y-4">
          {/* Step 1: Screening / Weighing Rule Check */}
          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <ShieldAlert className="h-4 w-4" />
              {isFarset2
                ? "1. Skrining DRP (Administratif, Farmasetis, Klinis) & Klarifikasi"
                : "1. Verifikasi Kaidah Penimbangan & Teknik Peracikan Dasar"}
            </h3>
            <p className="text-xs text-brand-muted">{activeCase.screeningIssue}</p>
            <div className="space-y-2">
              {activeCase.screeningOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedScreenIdx(idx)}
                  className={`w-full rounded-xl border p-3 text-left text-xs transition-all ${
                    selectedScreenIdx === idx
                      ? idx === activeCase.correctScreeningIdx
                        ? "border-brand-success bg-brand-success-bg text-brand-success font-medium"
                        : "border-brand-error bg-brand-error-bg text-brand-error"
                      : "border-brand-border hover:bg-brand-bg"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {selectedScreenIdx !== null && (
              <div className="rounded-lg bg-brand-bg px-3 py-2 text-[11px] text-brand-primary">
                <strong>Pembahasan:</strong> {activeCase.screeningExplanation}
              </div>
            )}
          </Card>

          {/* Step 2: Calculation + Label Type */}
          <Card className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <Scale className="h-4 w-4" />
              {isFarset2
                ? "2. Perhitungan Dosis/Pengenceran & Penentuan Etiket"
                : "2. Perhitungan Penimbangan Bahan & Pemilihan Etiket"}
            </h3>

            <div className="grid sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-7">
                <Input
                  label={`${activeCase.calculationCheck.promptLabel}`}
                  type="number"
                  step="0.1"
                  placeholder={`Masukkan angka (${activeCase.calculationCheck.unit})`}
                  value={calcInputVal}
                  onChange={(e) => setCalcInputVal(e.target.value)}
                />
                <p className="mt-1 text-[11px] text-brand-muted">
                  Petunjuk rumus: {activeCase.calculationCheck.formulaHint}
                </p>
              </div>
              <div className="sm:col-span-5 pb-1">
                {!calcValidInput ? (
                  <Badge variant="outline">Isi hasil perhitungan terlebih dahulu</Badge>
                ) : calcCorrect ? (
                  <Badge variant="success">
                    Tepat! {activeCase.calculationCheck.expectedValue} {activeCase.calculationCheck.unit}
                  </Badge>
                ) : (
                  <Badge variant="warning">Belum tepat — periksa kembali faktor takaran</Badge>
                )}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-brand-border">
              <p className="text-xs font-semibold text-brand-primary flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5" />
                Tentukan Jenis Etiket Kemasan:
              </p>
              <div className="flex flex-wrap gap-2">
                {(["Putih (Obat Dalam)", "Biru (Obat Luar)"] as const).map((lbl) => (
                  <button
                    key={lbl}
                    onClick={() => setSelectedLabel(lbl)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                      selectedLabel === lbl
                        ? lbl === activeCase.correctLabelType
                          ? "border-brand-success bg-brand-success-bg text-brand-success"
                          : "border-brand-error bg-brand-error-bg text-brand-error"
                        : "border-brand-border bg-white text-brand-text hover:bg-brand-bg"
                    }`}
                  >
                    Etiket {lbl}
                  </button>
                ))}
              </div>
              {selectedLabel === activeCase.correctLabelType && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeCase.extraLabelTags.map((tag) => (
                    <Badge key={tag} variant="mint">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </Card>

          {/* Step 3: Equipment & Compounding Steps Checklist */}
          <Card className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <FlaskConical className="h-4 w-4" />
              3. Pemilihan Alat & Alur Penyiapan/Peracikan Sediaan ({activeCase.targetDosageForm})
            </h3>

            <div className="space-y-1.5">
              <p className="text-xs font-medium text-brand-text">
                Pilih Perlengkapan yang Diperlukan ({activeCase.targetEquipment.length} item inti):
              </p>
              <div className="flex flex-wrap gap-2">
                {activeCase.equipmentChoices.map((eq) => {
                  const active = selectedEquipment.includes(eq);
                  const isExpected = activeCase.targetEquipment.includes(eq);
                  return (
                    <button
                      key={eq}
                      onClick={() => toggleEquip(eq)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                        active
                          ? isExpected
                            ? "border-brand-primary bg-brand-primary text-white"
                            : "border-amber-500 bg-amber-50 text-amber-800"
                          : "border-brand-border bg-white text-brand-text hover:bg-brand-bg"
                      }`}
                    >
                      {eq}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-brand-border">
              <p className="text-xs font-medium text-brand-text flex items-center gap-1.5">
                <ClipboardCheck className="h-3.5 w-3.5 text-brand-primary" />
                Checklist Urutan Langkah Kerja di Meja Racik:
              </p>
              <div className="space-y-1.5">
                {activeCase.compoundingSteps.map((step, idx) => {
                  const checked = checkedSteps.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleStep(idx)}
                      className={`w-full flex items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                        checked
                          ? "border-brand-success/50 bg-brand-success-bg/70 text-brand-primary"
                          : "border-brand-border bg-white text-brand-text hover:bg-brand-bg"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                          checked
                            ? "border-brand-success bg-brand-success text-white"
                            : "border-brand-border text-brand-muted"
                        }`}
                      >
                        {checked ? "✓" : idx + 1}
                      </span>
                      <span>{step}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Step 4: ONLY rendered in Farmasetika 2 — PIO Roleplay */}
          {farset2Case && (
            <Card className="p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                  <MessageSquareHeart className="h-4 w-4" />
                  4. Simulasi Role-Play Pelayanan Informasi Obat (PIO)
                </h3>
                {pioScoreAverage !== null && (
                  <Badge variant={pioScoreAverage >= 80 ? "success" : "warning"}>
                    Skor PIO: {pioScoreAverage}/100
                  </Badge>
                )}
              </div>

              <div className="space-y-4">
                {farset2Case.pioQuestions.map((pq, qIdx) => {
                  const chosen = pioAnswers[pq.id];
                  return (
                    <div key={pq.id} className="space-y-2 rounded-xl border border-brand-border p-3.5 bg-[#FAFBF9]">
                      <div className="rounded-lg bg-brand-accent/40 p-2.5 text-xs italic text-brand-primary">
                        <strong>Pertanyaan {qIdx + 1}:</strong> {pq.patientQuestion}
                      </div>
                      <div className="space-y-2">
                        {pq.choices.map((ch, cIdx) => (
                          <button
                            key={cIdx}
                            onClick={() =>
                              setPioAnswers((prev) => ({
                                ...prev,
                                [pq.id]: cIdx,
                              }))
                            }
                            className={`w-full rounded-xl border p-3 text-left text-xs transition-all ${
                              chosen === cIdx
                                ? ch.score >= 80
                                  ? "border-brand-success bg-brand-success-bg"
                                  : "border-brand-warning bg-brand-warning-bg"
                                : "border-brand-border bg-white hover:bg-brand-bg"
                            }`}
                          >
                            <p className="font-medium text-brand-text">{ch.text}</p>
                            {chosen === cIdx && (
                              <p className="mt-1.5 text-[11px] font-semibold text-brand-primary">
                                Skor Rubrik: {ch.score}/100 — {ch.feedback}
                              </p>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          <div className="flex justify-end">
            <Button onClick={handleSave}>
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Hasil {isFarset2 ? "Farmasetika 2" : "Farmasetika 1"} Tersimpan di Canvas
                </>
              ) : (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  Simpan Laporan {isFarset2 ? "Skrining & PIO" : "Peracikan Dasar"} ke Canvas
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
