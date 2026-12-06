import { QuizQuestion } from "@/lib/types";

export const INITIAL_QUIZZES: QuizQuestion[] = [
  // 1. AFD
  {
    id: "q-afd-1",
    moduleId: "mod-afd-1",
    questionType: "calculation",
    difficulty: "basic",
    questionText:
      "Anda diminta membuat 100 mL larutan baku Parasetamol 10 ppm dari larutan stok 250 ppm. Berapa mL larutan stok yang harus dipipet ke dalam labu ukur 100 mL?",
    numericAnswer: { value: 4, tolerance: 0.05, unit: "mL" },
    explanation:
      "Menggunakan rumus pengenceran V1·C1 = V2·C2: V1 × 250 ppm = 100 mL × 10 ppm → V1 = 1000 / 250 = 4 mL.",
    points: 10,
  },
  {
    id: "q-afd-2",
    moduleId: "mod-afd-1",
    questionType: "multiple_choice",
    difficulty: "basic",
    questionText:
      "Alat gelas manakah yang memiliki ketelitian paling tinggi untuk menepatkan volume akhir 50,0 mL larutan baku dalam analisis kuantitatif?",
    options: [
      { id: "o1", key: "A", text: "Gelas piala (beaker glass) 100 mL", isCorrect: false },
      { id: "o2", key: "B", text: "Labu Erlenmeyer 100 mL", isCorrect: false },
      { id: "o3", key: "C", text: "Labu ukur (volumetric flask) 50 mL kelas A", isCorrect: true },
      { id: "o4", key: "D", text: "Gelas ukur 50 mL", isCorrect: false },
    ],
    explanation:
      "Labu ukur (volumetric flask) kelas A dirancang khusus untuk menampung volume tertentu dengan toleransi terkecil (±0,05 mL pada 50 mL).",
    points: 10,
  },
  {
    id: "q-afd-3",
    moduleId: "mod-afd-1",
    questionType: "procedure_ordering",
    difficulty: "intermediate",
    questionText:
      "Urutkan langkah penimbangan saksama dan pelarutan kuantitatif ke dalam labu ukur yang benar:",
    orderedSteps: [
      "Tepatkan volume dengan akuades hingga garis tanda batas meniskus bawah lalu homogenkan.",
      "Pastikan neraca analitik datar (waterpass) dan tekan tombol Tare/Zero dengan wadah kosong.",
      "Pindahkan zat ke gelas piala, larutkan, lalu tuang ke labu ukur melalui corong sambil membilas.",
      "Timbang bobot sampel dengan pintu ruang timbang tertutup hingga angka stabil."
    ],
    correctOrder: [1, 3, 2, 0],
    explanation:
      "Urutan standar: kalibrasi/tare neraca → timbang saksama pintu tertutup → larutkan & bilas kuantitatif ke labu ukur → tepatkan meniskus dan homogenkan.",
    points: 15,
  },

  // 2. Anfiskim (HPLC + UV-Vis/FTIR/GC)
  {
    id: "q-afk-1",
    moduleId: "mod-anfiskim-hplc",
    questionType: "chromatogram_interpretation",
    difficulty: "intermediate",
    questionText:
      "Pada kromatogram KCKT fase terbalik (C18), puncak Parasetamol muncul pada tR1 = 3,4 menit (W1 = 0,4 menit) dan puncak Kafein pada tR2 = 5,2 menit (W2 = 0,5 menit). Berapakah nilai Resolusi (Rs) kedua puncak tersebut?",
    chartHint: {
      peaks: [
        { name: "Parasetamol", tr: 3.4, area: 148200, height: 640 },
        { name: "Kafein", tr: 5.2, area: 112500, height: 480 },
      ],
    },
    options: [
      { id: "o1", key: "A", text: "Rs = 1,00 (belum terpisah baik)", isCorrect: false },
      { id: "o2", key: "B", text: "Rs = 2,00 (pemisahan tidak memenuhi syarat)", isCorrect: false },
      { id: "o3", key: "C", text: "Rs = 4,00 (pemisahan baseline memenuhi syarat ≥ 1,5)", isCorrect: true },
      { id: "o4", key: "D", text: "Rs = 0,45 (puncak tumpang tindih)", isCorrect: false },
    ],
    explanation:
      "Rs = 2 × (tR2 − tR1) / (W1 + W2) = 2 × (5,2 − 3,4) / (0,4 + 0,5) = 3,6 / 0,9 = 4,00. Karena Rs ≥ 1,5, kedua analit terpisah sempurna hingga baseline.",
    points: 15,
  },
  {
    id: "q-afk-2",
    moduleId: "mod-anfiskim-hplc",
    questionType: "instrument_identification",
    difficulty: "basic",
    questionText:
      "Komponen KCKT yang berfungsi menjaga aliran fase gerak bertekanan tinggi tetap konstan dan bebas pulsasi menuju kolom adalah:",
    options: [
      { id: "o1", key: "A", text: "Pompa tekanan tinggi (HPLC Pump)", isCorrect: true },
      { id: "o2", key: "B", text: "Detektor Photodiode Array (PDA)", isCorrect: false },
      { id: "o3", key: "C", text: "Degasser vakum", isCorrect: false },
      { id: "o4", key: "D", text: "Loop injektor", isCorrect: false },
    ],
    explanation:
      "Pompa KCKT mengalirkan fase gerak dari reservoir menuju kolom analitik pada tekanan hingga ratusan bar dengan laju alir presisi.",
    points: 10,
  },
  {
    id: "q-afk-3",
    moduleId: "mod-anfiskim-uvvis",
    questionType: "multiple_choice",
    difficulty: "intermediate",
    questionText:
      "Dalam analisis Spektrofotometri FTIR, pita serapan kuat dan tajam pada daerah 1680–1750 cm⁻¹ umumnya menunjukkan keberadaan gugus fungsi:",
    options: [
      { id: "o1", key: "A", text: "Regangan O–H alkohol bebas", isCorrect: false },
      { id: "o2", key: "B", text: "Regangan C=O (karbonil)", isCorrect: true },
      { id: "o3", key: "C", text: "Regangan C–H alifatik sp3", isCorrect: false },
      { id: "o4", key: "D", text: "Lenturan C–X halida", isCorrect: false },
    ],
    explanation:
      "Gugus karbonil (C=O) pada keton, asam karboksilat, ester, dan amida menghasilkan serapan sangat kuat dan tajam di kisaran 1650–1750 cm⁻¹.",
    points: 10,
  },

  // 3. Farmasetika 1
  {
    id: "q-frs1-1",
    moduleId: "mod-farset1-1",
    questionType: "calculation",
    difficulty: "basic",
    questionText:
      "Tertulis resep: R/ Parasetamol 250 mg; CTM 2 mg; m.f. pulv. d.t.d. No. XII. Berapa gram total Parasetamol yang harus ditimbang untuk meracik seluruh resep tersebut?",
    numericAnswer: { value: 3, tolerance: 0.05, unit: "gram" },
    explanation:
      "Karena terdapat tanda 'd.t.d.' (da tales doses = berikan sekian takaran), maka 250 mg adalah untuk setiap bungkus. Untuk 12 bungkus (No. XII): 12 × 250 mg = 3000 mg = 3 gram.",
    points: 10,
  },
  {
    id: "q-frs1-2",
    moduleId: "mod-farset1-1",
    questionType: "true_false",
    difficulty: "basic",
    questionText:
      "Singkatan 'S.t.d.d. pulv. I p.c.' pada resep berarti aturan pakai tiga kali sehari satu bungkus sesudah makan.",
    options: [
      { id: "o1", key: "B", text: "Benar", isCorrect: true },
      { id: "o2", key: "S", text: "Salah", isCorrect: false },
    ],
    explanation:
      "Signa ter de die pulveres I post coenam = Tandai tiga kali sehari satu bungkus sesudah makan.",
    points: 10,
  },

  // 4. Farmakognosi
  {
    id: "q-fkg-1",
    moduleId: "mod-farkog-1",
    questionType: "image_identification",
    difficulty: "intermediate",
    questionText:
      "Pada pengamatan mikroskopik serbuk daun dengan perbesaran 400× terlihat stomata yang dikelilingi oleh sel-sel epidermis yang bentuk dan ukurannya tidak berbeda nyata dengan sel epidermis sekitarnya, disertai rambut penutup uniseluler dan kristal Ca-oksalat roset. Tipe stomata dan simplisia yang paling sesuai adalah:",
    mediaLabel: "Atlas Mikroskopik: Stomata Anomositik + Trikoma + Kelenjar Lisigen",
    options: [
      { id: "o1", key: "A", text: "Stomata diasitik — Orthosiphonis Folium", isCorrect: false },
      { id: "o2", key: "B", text: "Stomata anomositik — Psidii Folium", isCorrect: true },
      { id: "o3", key: "C", text: "Stomata parasitik — Sennae Folium", isCorrect: false },
      { id: "o4", key: "D", text: "Stomata anisositik — Digitalis Folium", isCorrect: false },
    ],
    explanation:
      "Psidii Folium (daun jambu biji) memiliki stomata tipe anomositik, rambut penutup bersel tunggal berdinding tebal, kristal Ca-oksalat bentuk roset/prisma, dan rongga kelenjar minyak lisigen.",
    points: 15,
  },
  {
    id: "q-fkg-2",
    moduleId: "mod-farkog-1",
    questionType: "multiple_choice",
    difficulty: "basic",
    questionText:
      "Reagen yang digunakan pada preparat serbuk simplisia daun/kulit batang untuk menjernihkan jaringan dengan melarutkan amilum dan pigmen agar fragmen kristal serta stomata tampak jelas adalah:",
    options: [
      { id: "o1", key: "A", text: "Larutan Kloralhidrat", isCorrect: true },
      { id: "o2", key: "B", text: "Larutan Iodin 0,1 N", isCorrect: false },
      { id: "o3", key: "C", text: "Fenolftalein 1%", isCorrect: false },
      { id: "o4", key: "D", text: "Etanol absolut", isCorrect: false },
    ],
    explanation:
      "Kloralhidrat berfungsi sebagai agen penjernih (clearing agent) dalam pemeriksaan mikroskopik simplisia di Farmakope Herbal Indonesia.",
    points: 10,
  },

  // 5. ABBF
  {
    id: "q-abbf-1",
    moduleId: "mod-abbf-1",
    questionType: "calculation",
    difficulty: "intermediate",
    questionText:
      "Sebanyak 250,0 mg bahan baku Asam Salisilat (BM = 138,12 g/mol, valensi = 1) dilarutkan dalam etanol netral dan dititrasi dengan NaOH 0,1000 N hingga titik akhir fenolftalein pada volume 18,00 mL. Hitung persentase kadar Asam Salisilat tersebut!",
    numericAnswer: { value: 99.45, tolerance: 0.3, unit: "%" },
    explanation:
      "mg Asam Salisilat = V(mL) × N × BE = 18,00 × 0,1000 × 138,12 = 248,616 mg. Kadar (%) = (248,616 / 250,0) × 100% = 99,45%.",
    points: 15,
  },
  {
    id: "q-abbf-2",
    moduleId: "mod-abbf-1",
    questionType: "multiple_choice",
    difficulty: "basic",
    questionText:
      "Pada penetapan kadar Klorokuin Fosfat dengan metode Titrasi Bebas Air (TBA), mengapa digunakan pelarut asam asetat glasial dan titran asam perklorat (HClO4) 0,1 N?",
    options: [
      { id: "o1", key: "A", text: "Karena Klorokuin bersifat basa sangat lemah dalam air sehingga sulit diamati titik ekivalennya", isCorrect: true },
      { id: "o2", key: "B", text: "Agar menghasilkan reaksi pengendapan perak klorida", isCorrect: false },
      { id: "o3", key: "C", text: "Karena indikator amilum hanya bekerja dalam asam asetat glasial", isCorrect: false },
      { id: "o4", key: "D", text: "Untuk mencegah hidrolisis gugus ester seperti pada asetosal", isCorrect: false },
    ],
    explanation:
      "Senyawa basa sangat lemah tidak dapat dititrasi akurat dalam media air karena air berkompetisi sebagai basa/asam. Media asam asetat glasial meningkatkan sifat kebasaan relatif analit sehingga titik akhir tajam dengan indikator kristal violet.",
    points: 10,
  },

  // 6. Farmasi Fisika
  {
    id: "q-farfis-1",
    moduleId: "mod-farfis-1",
    questionType: "multiple_choice",
    difficulty: "intermediate",
    questionText:
      "Suatu suspensi menunjukkan penurunan viskositas ketika laju geser (shear rate) dinaikkan, dan kurva menurun (down-curve) berada di sebelah kiri kurva naik membentuk hysteresis loop karena pemulihan struktur membutuhkan waktu. Sifat aliran ini disebut:",
    options: [
      { id: "o1", key: "A", text: "Newtonian", isCorrect: false },
      { id: "o2", key: "B", text: "Dilatan", isCorrect: false },
      { id: "o3", key: "C", text: "Tiksotropik (Pseudoplastik dengan hysteresis)", isCorrect: true },
      { id: "o4", key: "D", text: "Rheopeksi", isCorrect: false },
    ],
    explanation:
      "Tiksotropi adalah sifat ideal pada suspensi/gel farmasi: mengencer saat dikocok atau dioles (shear-thinning) dan perlahan kembali kental saat didiamkan sehingga mencegah sedimentasi cepat.",
    points: 10,
  },
  {
    id: "q-farfis-2",
    moduleId: "mod-farfis-1",
    questionType: "calculation",
    difficulty: "intermediate",
    questionText:
      "Serbuk granul memiliki bobot jenis ruah (bulk density) 0,50 g/mL dan bobot jenis mampat (tapped density) 0,60 g/mL. Berapa persen Indeks Kompresibilitas Carr serbuk tersebut?",
    numericAnswer: { value: 16.67, tolerance: 0.3, unit: "%" },
    explanation:
      "Indeks Carr = ((ρ_tapped − ρ_bulk) / ρ_tapped) × 100% = ((0,60 − 0,50) / 0,60) × 100% = 16,67% (kategori sifat alir baik / good).",
    points: 15,
  },

  // 7. Mikrobiologi
  {
    id: "q-mikrob-1",
    moduleId: "mod-mikrob-1",
    questionType: "procedure_ordering",
    difficulty: "basic",
    questionText:
      "Susun urutan reagen yang benar pada prosedur Pewarnaan Gram:",
    orderedSteps: [
      "Safranin (pewarna tanding merah)",
      "Kristal Violet (pewarna primer ungu)",
      "Alkohol 96% / Aseton-Alkohol (dekolorisasi)",
      "Larutan Iodin Lugol (mordan pengikat)"
    ],
    correctOrder: [1, 3, 2, 0],
    explanation:
      "Urutan baku Pewarnaan Gram adalah Kristal Violet → Lugol (mordan) → Alkohol 96% (dekolorisasi) → Safranin (counterstain). Bakteri Gram positif tetap ungu, Gram negatif menjadi merah muda.",
    points: 10,
  },
  {
    id: "q-mikrob-2",
    moduleId: "mod-mikrob-1",
    questionType: "multiple_choice",
    difficulty: "intermediate",
    questionText:
      "Pada uji dilusi cair penentuan Kadar Hambat Minimal (KHM / MIC), tabung seri pengenceran antibiotik masing-masing 64, 32, 16, 8, 4, 2 µg/mL menunjukkan tabung 64, 32, 16, dan 8 µg/mL jernih, sedangkan tabung 4 dan 2 µg/mL keruh. Berapakah nilai KHM-nya?",
    options: [
      { id: "o1", key: "A", text: "4 µg/mL", isCorrect: false },
      { id: "o2", key: "B", text: "8 µg/mL", isCorrect: true },
      { id: "o3", key: "C", text: "16 µg/mL", isCorrect: false },
      { id: "o4", key: "D", text: "64 µg/mL", isCorrect: false },
    ],
    explanation:
      "KHM adalah konsentrasi terendah antimikroba yang masih mampu menghambat pertumbuhan mikroba secara kasat mata (tabung jernih terakhir), yaitu 8 µg/mL.",
    points: 10,
  },

  // 8. Teknologi Sediaan Padat
  {
    id: "q-teksol-1",
    moduleId: "mod-teksol-1",
    questionType: "multiple_choice",
    difficulty: "basic",
    questionText:
      "Dalam formulasi tablet, eksipien seperti Magnesium Stearat (0,5%–2%) ditambahkan paling akhir sebelum pengempaan dengan fungsi utama sebagai:",
    options: [
      { id: "o1", key: "A", text: "Penghancur (disintegrant) agar tablet cepat pecah di lambung", isCorrect: false },
      { id: "o2", key: "B", text: "Lubrikan untuk mengurangi gesekan antara dinding tablet dan die mesin cetak", isCorrect: true },
      { id: "o3", key: "C", text: "Pengikat basah (binder) untuk membentuk granul", isCorrect: false },
      { id: "o4", key: "D", text: "Pengisi (diluent) untuk mencukupi bobot tablet", isCorrect: false },
    ],
    explanation:
      "Magnesium stearat merupakan lubrikan hidrofobik yang mengurangi friksi tablet-die saat ejeksi. Pencampuran berlebih dapat memperlambat disolusi karena sifat hidrofobiknya.",
    points: 10,
  },
  {
    id: "q-teksol-2",
    moduleId: "mod-teksol-1",
    questionType: "true_false",
    difficulty: "intermediate",
    questionText:
      "Pada evaluasi kerapuhan tablet (friabilitas) menggunakan alat Roche Friabilator (100 putaran selama 4 menit), syarat penerimaan umum kehilangan bobot tablet adalah tidak lebih dari 1,0%.",
    options: [
      { id: "o1", key: "B", text: "Benar", isCorrect: true },
      { id: "o2", key: "S", text: "Salah", isCorrect: false },
    ],
    explanation:
      "Sesuai standar USP / Farmakope, tablet dinyatakan memenuhi syarat uji kerapuhan apabila persentase kehilangan bobot ≤ 1,0% tanpa adanya tablet yang retak/pecah.",
    points: 10,
  },

  // 9. Farmakologi
  {
    id: "q-farkol-1",
    moduleId: "mod-farkol-1",
    questionType: "calculation",
    difficulty: "intermediate",
    questionText:
      "Dosis efektif obat pada tikus putih (Km = 6) adalah 100 mg/kg BB. Menggunakan metode BSA FDA 2005 dengan Km manusia dewasa = 37, berapakah estimasi Human Equivalent Dose (HED) dalam mg/kg?",
    numericAnswer: { value: 16.22, tolerance: 0.3, unit: "mg/kg" },
    explanation:
      "HED = Dosis Hewan × (Km Hewan / Km Manusia) = 100 × (6 / 37) = 16,22 mg/kg. Catatan: Nilai ini adalah estimasi HED berbasis BSA, bukan dosis klinis langsung tanpa faktor keamanan.",
    points: 15,
  },
  {
    id: "q-farkol-2",
    moduleId: "mod-farkol-1",
    questionType: "multiple_choice",
    difficulty: "basic",
    questionText:
      "Manakah rute pemberian obat yang menghasilkan bioavailabilitas 100% (F = 1) karena obat langsung memasuki sirkulasi sistemik tanpa fase absorpsi maupun metabolisme lintas pertama?",
    options: [
      { id: "o1", key: "A", text: "Oral (PO)", isCorrect: false },
      { id: "o2", key: "B", text: "Intramuskular (IM)", isCorrect: false },
      { id: "o3", key: "C", text: "Intravena (IV)", isCorrect: true },
      { id: "o4", key: "D", text: "Subkutan (SC)", isCorrect: false },
    ],
    explanation:
      "Pemberian intravena memasukkan seluruh dosis obat langsung ke pembuluh darah vena sistemik sehingga bioavailabilitasnya 100% dan onsetnya paling cepat.",
    points: 10,
  },

  // 10. Farmakokinetika
  {
    id: "q-farkin-1",
    moduleId: "mod-farkin-1",
    questionType: "calculation",
    difficulty: "intermediate",
    questionText:
      "Suatu obat mengikuti kinetika eliminasi orde pertama dengan tetapan laju eliminasi ke = 0,231 jam⁻¹. Berapakah waktu paruh eliminasi (t1/2) obat tersebut?",
    numericAnswer: { value: 3, tolerance: 0.05, unit: "jam" },
    explanation:
      "Untuk kinetika orde satu: t1/2 = ln(2) / ke = 0,693 / 0,231 = 3,0 jam.",
    points: 10,
  },
  {
    id: "q-farkin-2",
    moduleId: "mod-farkin-1",
    questionType: "multiple_choice",
    difficulty: "advanced",
    questionText:
      "Jika suatu obat memiliki klirens total (Cl) sebesar 4,5 L/jam dan volume distribusi (Vd) sebesar 30 L, berapakah nilai tetapan laju eliminasi (ke)?",
    options: [
      { id: "o1", key: "A", text: "0,15 jam⁻¹", isCorrect: true },
      { id: "o2", key: "B", text: "6,67 jam⁻¹", isCorrect: false },
      { id: "o3", key: "C", text: "135 jam⁻¹", isCorrect: false },
      { id: "o4", key: "D", text: "0,30 jam⁻¹", isCorrect: false },
    ],
    explanation:
      "Hubungan primer farmakokinetik: Cl = ke × Vd, maka ke = Cl / Vd = 4,5 / 30 = 0,15 jam⁻¹.",
    points: 15,
  },

  // 11. Semisolid & Cair
  {
    id: "q-semsol-1",
    moduleId: "mod-semsol-1",
    questionType: "multiple_choice",
    difficulty: "intermediate",
    questionText:
      "Dalam pembuatan sediaan gel berbasis Carbopol 940, penambahan Trietanolamin (TEA) tetes demi tetes bertujuan untuk:",
    options: [
      { id: "o1", key: "A", text: "Menetralkan gugus karboksilat Carbopol agar rantai polimer mengembang membentuk gel jernih", isCorrect: true },
      { id: "o2", key: "B", text: "Menurunkan pH sediaan di bawah 2,0", isCorrect: false },
      { id: "o3", key: "C", text: "Berfungsi sebagai pengawet antimikroba utama", isCorrect: false },
      { id: "o4", key: "D", text: "Melarutkan fase minyak parafin cair", isCorrect: false },
    ],
    explanation:
      "Dispersi Carbopol dalam air bersifat asam (pH ~3) dan encer; netralisasi dengan basa organik seperti TEA hingga pH 5,5–7,0 mengionisasi gugus karboksilat sehingga terjadi tolak-menolak elektrostatik yang mengembangkan matriks gel.",
    points: 10,
  },

  // 12. Fitokimia
  {
    id: "q-fito-1",
    moduleId: "mod-fitokimia-1",
    questionType: "calculation",
    difficulty: "basic",
    questionText:
      "Dari 200 g serbuk kering daun simplisia yang diekstraksi dengan maserasi etanol 70%, diperoleh 24 g ekstrak kental setelah pemekatan rotavapor. Hitung persentase rendemen (% Yield) ekstrak tersebut!",
    numericAnswer: { value: 12, tolerance: 0.1, unit: "%" },
    explanation:
      "Rendemen (%) = (Bobot ekstrak kental / Bobot serbuk simplisia awal) × 100% = (24 / 200) × 100% = 12,0%.",
    points: 10,
  },
  {
    id: "q-fito-2",
    moduleId: "mod-fitokimia-1",
    questionType: "multiple_choice",
    difficulty: "intermediate",
    questionText:
      "Pada analisis KLT fase normal (plat Silika Gel polar) dengan fase gerak n-heksana : etil asetat (7:3), bercak senyawa X menempuh jarak 4,2 cm sementara batas eluen menempuh 7,0 cm. Berapa nilai Rf bercak X?",
    options: [
      { id: "o1", key: "A", text: "Rf = 0,42", isCorrect: false },
      { id: "o2", key: "B", text: "Rf = 0,60", isCorrect: true },
      { id: "o3", key: "C", text: "Rf = 1,67", isCorrect: false },
      { id: "o4", key: "D", text: "Rf = 0,70", isCorrect: false },
    ],
    explanation:
      "Rf = Jarak tempuh bercak / Jarak tempuh fase gerak = 4,2 cm / 7,0 cm = 0,60.",
    points: 10,
  },

  // 13. Farmasetika 2
  {
    id: "q-frs2-1",
    moduleId: "mod-farset2-1",
    questionType: "case_based",
    difficulty: "advanced",
    questionText:
      "Seorang pasien membawa resep berisi Simvastatin 20 mg (1×1 malam) dan Gemfibrozil 600 mg (2×1). Saat skrining klinis, masalah farmakoterapi apa yang harus diklarifikasi kepada dokter?",
    options: [
      { id: "o1", key: "A", text: "Risiko interaksi mayor peningkatan kadar statin dan toksisitas otot (miopati / rhabdomiolisis)", isCorrect: true },
      { id: "o2", key: "B", text: "Ketidakstabilan fisik serbuk karena titik leleh eutektik", isCorrect: false },
      { id: "o3", key: "C", text: "Simvastatin harus diminum pagi hari bersama antasida", isCorrect: false },
      { id: "o4", key: "D", text: "Gemfibrozil merupakan antibakteri golongan kuinolon", isCorrect: false },
    ],
    explanation:
      "Kombinasi Gemfibrozil dan Simvastatin menghambat glukuronidasi dan transporter OATP1B1 hati sehingga meningkatkan paparan sistemik simvastatin dan risiko miopati/rhabdomiolisis secara signifikan.",
    points: 15,
  },

  // 14. Teknologi Sediaan Steril
  {
    id: "q-str-1",
    moduleId: "mod-steril-1",
    questionType: "multiple_choice",
    difficulty: "intermediate",
    questionText:
      "Zat aktif X termolabil (terurai pada suhu > 70°C) akan diformulasikan sebagai larutan injeksi volume kecil. Metode sterilisasi dan ukuran pori filter yang paling tepat adalah:",
    options: [
      { id: "o1", key: "A", text: "Sterilisasi panas basah autoklaf 121°C selama 15 menit", isCorrect: false },
      { id: "o2", key: "B", text: "Filtrasi sterilisasi menggunakan membran filter 0,22 µm secara aseptis di Kelas A berlatar Kelas B", isCorrect: true },
      { id: "o3", key: "C", text: "Sterilisasi panas kering oven 170°C selama 2 jam", isCorrect: false },
      { id: "o4", key: "D", text: "Filtrasi kertas saring Whatman no. 1 di ruang Kelas D", isCorrect: false },
    ],
    explanation:
      "Larutan zat termolabil disterilkan dengan filtrasi membran steril ukuran pori nominal ≤ 0,22 µm dalam kondisi aseptis di zona Kelas A (LAF) berlatar belakang Kelas B.",
    points: 15,
  },

  // 15. Analisis Sediaan Farmasi (ASF)
  {
    id: "q-asf-1",
    moduleId: "mod-asf-1",
    questionType: "calculation",
    difficulty: "advanced",
    questionText:
      "20 tablet Vitamin C 500 mg ditimbang dengan bobot rata-rata 650 mg/tablet. Serbuk setara 200 mg Vitamin C (bobot serbuk ditimbang = 260 mg) dititrasi iodimetri dan memerlukan 22,50 mL I2 0,1000 N (tiap mL I2 0,1 N setara dengan 8,806 mg asam askorbat). Hitung % kadar Vitamin C terhadap klaim etiket!",
    numericAnswer: { value: 99.07, tolerance: 0.4, unit: "%" },
    explanation:
      "Massa Vitamin C terukur dalam sampel = 22,50 mL × 8,806 mg/mL = 198,135 mg. Karena 260 mg serbuk secara teoritis setara 200 mg klaim etiket (260/650 × 500 mg), maka % kadar terhadap etiket = (198,135 / 200) × 100% = 99,07%.",
    points: 20,
  },
];
