export type AfdTabId =
  | "skd"
  | "aug"
  | "pan"
  | "des"
  | "tfk"
  | "kro"
  | "balance";

export interface AfdPracticumMeta {
  id: AfdTabId;
  numberLabel: string;
  shortLabel: string;
  title: string;
  pdfFileName: string;
  principle: string;
  keyObservations: string[];
}

export const AFD_PRACTICUMS: AfdPracticumMeta[] = [
  {
    id: "skd",
    numberLabel: "Praktikum 1",
    shortLabel: "1. Sifat Kimia Dasar",
    title: "Sifat Kimia Dasar — Kelarutan Polaritas & Derajat Keasaman (pH vs pKa)",
    pdfFileName: "B_SKD_8.pdf",
    principle:
      "Berdasarkan prinsip 'like dissolves like', zat polar larut dalam pelarut polar (air), sedangkan senyawa nonpolar seperti Iodium (I₂) larut sempurna membentuk larutan ungu jernih dalam n-heksana. Sementara itu, pH larutan dipengaruhi konsentrasi dan kekuatan asam, sedangkan pKa merupakan tetapan molekul.",
    keyObservations: [
      "Iodium (I₂) tidak larut/mengendap dalam air namun larut sempurna ungu jernih dalam n-heksana.",
      "Asam benzoat 0,01 M (pH ≈ 3), Asam asetat 0,1 M (pH ≈ 3) vs 1 M (pH ≈ 2), Asam askorbat 1 M (pKa 4,10; pH ≈ 2,05).",
    ],
  },
  {
    id: "aug",
    numberLabel: "Praktikum 2",
    shortLabel: "2. Analisis Unsur & Gugus",
    title: "Analisis Unsur (N, S, Ca, Halogen) dan Gugus Fungsional Organik",
    pdfFileName: "B_AUG_8.pdf",
    principle:
      "Identifikasi kualitatif unsur dan gugus fungsi dilakukan lewat reaksi khas: endapan putih Ca-oksalat untuk Ca²⁺, endapan garam perak untuk halogen, warna spesifik kompleks FeCl₃ untuk fenol, hidrazon jingga-cokelat 2,4-DNP untuk karbonil C=O, serta reduksi Fehling merah bata & uji Schiff ungu untuk aldehida.",
    keyObservations: [
      "Halogen + AgNO₃ → endapan garam perak halida; Ca²⁺ + Amonium Oksalat → endapan putih.",
      "Karbonil + 2,4-DNP → endapan jingga-cokelat; Aldehida + Fehling (panas) → endapan merah bata Cu₂O.",
      "Asam karboksilat + alkohol/H₂SO₄ (esterifikasi) → aroma khas buah/bunga.",
    ],
  },
  {
    id: "pan",
    numberLabel: "Praktikum 3",
    shortLabel: "3. Pemisahan Analitik",
    title: "Pemisahan Analitik I & II — Ekstraksi Cair–Cair, Rekristalisasi & Filtrasi",
    pdfFileName: "B_PAN_8.pdf",
    principle:
      "Pemisahan campuran memanfaatkan koefisien distribusi (ekstraksi I₂ dalam air oleh kloroform ρ = 1,49 g/mL di lapisan bawah + pengering Na₂SO₄ anhidrat), perbedaan kelarutan panas–dingin (rekristalisasi asam benzoat menjadi kristal putih bersih), sentrifugasi, dan filtrasi vakum (Buchner vs Sintered Glass).",
    keyObservations: [
      "Kloroform (ρ > 1) berada di LAPISAN BAWAH corong pisah dan menarik I₂ menjadi ungu gelap.",
      "Penambahan Na₂SO₄ anhidrat mengikat sisa air sehingga fasa organik menjadi jernih.",
      "Pendinginan larutan jenuh panas asam benzoat memisahkan kristal jarum putih murni dari pengotor biru.",
    ],
  },
  {
    id: "des",
    numberLabel: "Praktikum 4",
    shortLabel: "4. Destilasi",
    title: "Destilasi Sederhana Campuran Etanol–Air, Piknometer & Uji Iodoform",
    pdfFileName: "B_DES_8.pdf",
    principle:
      "Pemisahan campuran dua cairan dengan perbedaan titik didih signifikan melalui penguapan pada ~78°C dan kondensasi uap menjadi destilat etanol. Kadar etanol ditentukan dari bobot jenis piknometer via Tabel Alkoholimetrik, lalu dikonfirmasi dengan Reaksi Iodoform dan Oksidasi Permanganat.",
    keyObservations: [
      "Suhu puncak uap etanol di adaptor 3-way ≈ 78°C (cairan titik didih rendah menetes lebih dulu).",
      "Dari piknometer diperoleh BJ ≈ 0,938–0,939 g/mL untuk karakterisasi kadar etanol.",
      "Etanol + NaOH 1 N + I₂ (3 mnt) → bau khas iodoform & endapan kuning; KMnO₄/H₂SO₄ tereduksi berubah warna.",
    ],
  },
  {
    id: "tfk",
    numberLabel: "Praktikum 5",
    shortLabel: "5. Tetapan Fisika",
    title: "Penetapan Tetapan Fisika (Susut Pengeringan, Rotasi Optik, Indeks Bias, Suhu Lebur, Bobot Jenis)",
    pdfFileName: "B_TFK_8.pdf",
    principle:
      "Lima penetapan tetapan fisika baku mutu Farmakope: Susut Pengeringan (105°C hingga bobot tetap), Rotasi Optik spesifik menggunakan polarimeter 589 nm, Indeks Bias (Refraktometer Abbe 25°C), Rentang Suhu Lebur (kapiler awal–sempurna), dan Bobot Jenis menggunakan piknometer 25°C.",
    keyObservations: [
      "Rotasi jenis [α]²⁵_589nm = (100 × α) / (l × c) untuk senyawa optis aktif.",
      "Suhu lebur dicatat dari tetes cair pertama (suhu awal) hingga melebur sempurna (suhu akhir).",
      "Bobot jenis sampel cair = (Bobot sampel dalam piknometer / Bobot air volume sama) × ρ air.",
    ],
  },
  {
    id: "kro",
    numberLabel: "Praktikum 6",
    shortLabel: "6. Kromatografi",
    title: "Kromatografi Kolom (Metil Jingga & Fenolftalein) & KLT (Sulfonamida)",
    pdfFileName: "B_KRO_8.pdf",
    principle:
      "Pemisahan komponen berdasarkan afinitas relatif terhadap fase diam dan fase gerak. Pada Kromatografi Kolom memakai fase gerak polar (etanol–air–NaOH), zat berwarna lebih polar terelusi lebih awal ke fraksi 1–8. Pada KLT identifikasi Sulfasetamid Na dan Sulfadimidin didasarkan nilai Rf.",
    keyObservations: [
      "Kolom: fraksi awal berwarna jingga (1–3) berganti merah pekat (4–5), merah muda (6–7), hingga bening (8).",
      "KLT: Sulfasetamid Na (jarak bercak 2,5 cm; Rf ≈ 0,42) dan Sulfadimidin (jarak 3,5 cm; Rf ≈ 0,58).",
    ],
  },
  {
    id: "balance",
    numberLabel: "Teknik Dasar",
    shortLabel: "0. Neraca & Pengenceran",
    title: "Teknik Dasar Penimbangan Saksama (0,1 mg) & Pengenceran Kuantitatif Labu Ukur",
    pdfFileName: "Teknik Dasar AFD",
    principle:
      "Ketelitian analisis kuantitatif berawal dari prosedur tare neraca analitik 4 desimal dengan pintu kaca tertutup serta pengenceran berjenjang akurat memakai pipet volume dan labu ukur kelas A (V₁·C₁ = V₂·C₂).",
    keyObservations: [
      "Selalu tekan Tare/Zero setelah meletakkan kertas perkamen dan tutup pintu pelindung angin sebelum membaca bobot.",
      "Meniskus cekung tepat bersinggungan dengan garis tera labu ukur.",
    ],
  },
];
