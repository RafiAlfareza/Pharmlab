export interface PhytoPlantProfile {
  id: string;
  name: string;
  latinPart: string;
  family: string;
  organ: "Folium (Daun)" | "Rhizoma (Rimpang)" | "Herba (Seluruh Bagian Atas)";
  biomarker: string;
  metaboliteClass: string;
  polarity: "Semipolar hingga Polar" | "Semipolar";
  thermalSensitivity: string;
  recommendedMethod: "maserasi" | "sokletasi" | "refluks";
  recommendedSolvent: "Etanol 70%" | "Etil Asetat" | "n-Heksana";
  baseYieldFactor: number;
  standardMoistureMaxPct: number;
  standardRf: number;
  optimalEluentRatioHexEtOAc: number; // % Etil Asetat optimal on column (e.g. 40 means 60:40 Hex:EtOAc)
  specificReagent: "AlCl3 5%" | "H2SO4 10%" | "FeCl3";
  uv366Color: string;
  reagentResultDesc: string;
}

export interface PhytoStageDetail {
  id: number;
  shortTitle: string;
  fullTitle: string;
  phase: "Preparasi Simplisia" | "Ekstraksi & Pemekatan" | "Fraksinasi & Isolasi" | "Identifikasi Akhir";
  objective: string;
  scientificPrinciple: string;
  criticalParams: string[];
  commonMistakes: string[];
  simulationTask: string;
}

export const PHYTO_PLANTS: PhytoPlantProfile[] = [
  {
    id: "psidii",
    name: "Daun Jambu Biji (Psidii Folium)",
    latinPart: "Psidium guajava L. — Folium",
    family: "Myrtaceae",
    organ: "Folium (Daun)",
    biomarker: "Kuersetin (Flavonoid)",
    metaboliteClass: "Flavonoid & Tanin Polifenol",
    polarity: "Semipolar hingga Polar",
    thermalSensitivity: "Termolabil moderat — teroksidasi bila dipanaskan > 55–60°C dalam waktu lama.",
    recommendedMethod: "maserasi",
    recommendedSolvent: "Etanol 70%",
    baseYieldFactor: 0.14,
    standardMoistureMaxPct: 10,
    standardRf: 0.62,
    optimalEluentRatioHexEtOAc: 40,
    specificReagent: "AlCl3 5%",
    uv366Color: "Fluoresensi kuning kehijauan cerah (UV 366 nm)",
    reagentResultDesc: "Dengan AlCl3 5%, kompleks khelat flavonoid–Al3+ berpendar kuning terang intens pada UV 366 nm.",
  },
  {
    id: "curcumae",
    name: "Rimpang Temulawak (Curcumae Rhizoma)",
    latinPart: "Curcuma xanthorrhiza Roxb. — Rhizoma",
    family: "Zingiberaceae",
    organ: "Rhizoma (Rimpang)",
    biomarker: "Kurkuminoid (Kurkumin & Xantorizol)",
    metaboliteClass: "Diarilheptanoid / Polifenol",
    polarity: "Semipolar",
    thermalSensitivity: "Sensitif cahaya UV langsung & suhu > 60°C (isomerisasi/degradasi cincin diketon).",
    recommendedMethod: "maserasi",
    recommendedSolvent: "Etanol 70%",
    baseYieldFactor: 0.125,
    standardMoistureMaxPct: 10,
    standardRf: 0.55,
    optimalEluentRatioHexEtOAc: 35,
    specificReagent: "H2SO4 10%",
    uv366Color: "Fluoresensi kuning-jingga intens (UV 366 nm)",
    reagentResultDesc: "Bercak kuning khas pada sinar tampak dan berfluoresensi jingga terang di UV 366 nm.",
  },
  {
    id: "andrographidis",
    name: "Herba Sambiloto (Andrographidis Herba)",
    latinPart: "Andrographis paniculata (Burm.f.) Nees — Herba",
    family: "Acanthaceae",
    organ: "Herba (Seluruh Bagian Atas)",
    biomarker: "Andrografolid",
    metaboliteClass: "Diterpen Lakton",
    polarity: "Semipolar",
    thermalSensitivity: "Cukup stabil hingga 65°C pada pH netral, rentan hidrolisis cincin lakton pada basa kuat.",
    recommendedMethod: "sokletasi",
    recommendedSolvent: "Etanol 70%",
    baseYieldFactor: 0.155,
    standardMoistureMaxPct: 10,
    standardRf: 0.48,
    optimalEluentRatioHexEtOAc: 50,
    specificReagent: "H2SO4 10%",
    uv366Color: "Pemadaman kuat UV 254 nm; ungu kemerahan pasca semprot H2SO4 10% + pemanasan",
    reagentResultDesc: "Pereaksi H2SO4 10% yang dipanaskan memunculkan warna ungu kecokelatan khas terpenoid/lakton.",
  },
];

export const PHYTO_STAGES: PhytoStageDetail[] = [
  {
    id: 0,
    shortTitle: "1. Pemilihan Tanaman",
    fullTitle: "Tahap 1: Pemilihan Tanaman, Bagian Simplisia & Determinasi Biomarker",
    phase: "Preparasi Simplisia",
    objective: "Memastikan kebenaran identitas botani tanaman obat, bagian yang berkhasiat, dan profil senyawa biomarker sebelum diproses.",
    scientificPrinciple:
      "Kadar metabolit sekunder sangat dipengaruhi spesies, organ tanaman (daun, rimpang, herba), dan umur panen. Determinasi awal mencegah kesalahan bahan baku serta menjadi dasar pemilihan pelarut & metode ekstraksi.",
    criticalParams: [
      "Kesesuaian nama binomial Latin dan familia tumbuhan.",
      "Penentuan organ tanaman spesifik (Folium vs Rhizoma vs Herba).",
      "Karakter polaritas & stabilitas termal senyawa penanda (biomarker).",
    ],
    commonMistakes: [
      "Tertukarnya rimpang Temulawak (Curcuma xanthorrhiza) dengan Kunyit (Curcuma longa) saat pengumpulan bahan segar.",
      "Menggunakan suhu panas langsung tanpa mengecek kestabilan termal flavonoid/kurkuminoid.",
    ],
    simulationTask: "Pilih simplisia target lalu verifikasi organ tanaman dan biomarker utamanya pada panel simulasi.",
  },
  {
    id: 1,
    shortTitle: "2. Sortasi & Pencucian",
    fullTitle: "Tahap 2: Sortasi Basah, Pencucian Air Mengalir & Penirisan",
    phase: "Preparasi Simplisia",
    objective: "Memisahkan benda asing (tanah, kerikil, gulma, bagian busuk) dan menurunkan beban mikroba permukaan bahan segar.",
    scientificPrinciple:
      "Pengotor anorganik menaikkan kadar abu total tidak larut asam, sedangkan bahan organik membusuk memicu kontaminasi kapang-khamir. Pencucian dilakukan cepat dengan air bersih mengalir agar zat aktif larut air tidak ikut tercuci.",
    criticalParams: [
      "Kebersihan bahan asing ≤ batas persyaratan Farmakope Herbal Indonesia.",
      "Pencucian dilakukan singkat (tidak direndam berlama-lama) lalu langsung ditiriskan.",
      "Penimbangan susut bobot kotor → bobot bersih untuk kalkulasi rendemen.",
    ],
    commonMistakes: [
      "Merendam daun atau rimpang yang sudah diiris terlalu lama dalam air diam sehingga metabolit polar larut terbuang.",
      "Tidak membuang bagian berjamur/berulat sebelum masuk oven pengering.",
    ],
    simulationTask: "Bersihkan seluruh pengotor dari nampan sortasi basah dan lakukan pencucian untuk mendapatkan bobot simplisia bersih.",
  },
  {
    id: 2,
    shortTitle: "3. Pengeringan (40–50°C)",
    fullTitle: "Tahap 3: Pengeringan Terkendali & Uji Kadar Air (Susut Pengeringan)",
    phase: "Preparasi Simplisia",
    objective: "Menurunkan kadar air hingga ≤ 10% guna menghentikan aktivitas enzim hidrolitik dan mencegah pertumbuhan jamur selama penyimpanan.",
    scientificPrinciple:
      "Air bebas di atas 10% memicu enzim glikosidase/polifenol oksidase mendegradasi senyawa aktif. Pengeringan lemari pengering (oven blower) pada 40–50°C menjaga keseimbangan laju penguapan air tanpa merusak metabolit termolabil.",
    criticalParams: [
      "Suhu ideal oven: 40–50°C (maksimal 55°C untuk bahan tahan panas).",
      "Target kadar air akhir simplisia: ≤ 10% sesuai standar FHI.",
      "Perajangan seragam (tebal ± 3–5 mm pada rimpang) agar kering merata.",
    ],
    commonMistakes: [
      "Menyetel suhu oven 70–80°C agar cepat kering → menyebabkan reaksi Maillard, gosong, dan rusaknya kuersetin/kurkuminoid.",
      "Pengeringan terlalu singkat sehingga kadar air masih > 12% dan simplisia berjamur saat disimpan.",
    ],
    simulationTask: "Atur suhu oven dan durasi pengeringan hingga Kadar Air ≤ 10% sekaligus menjaga Integritas Biomarker tetap tinggi.",
  },
  {
    id: 3,
    shortTitle: "4. Penyerbukan (Mesh 40)",
    fullTitle: "Tahap 4: Penyerbukan Simplisia Kering & Pengayakan Bertingkat (Mesh 40)",
    phase: "Preparasi Simplisia",
    objective: "Memperkecil ukuran partikel untuk memperluas bidang kontak simplisia dengan pelarut pengekstraksi tanpa menyumbat proses penyaringan.",
    scientificPrinciple:
      "Menurut Hukum Difusi Fick, laju ekstraksi berbanding lurus dengan luas permukaan kontak partikel. Namun ukuran terlalu halus (Mesh ≥ 80) membentuk bubur lengket saat dibasahi pelarut sehingga menyumbat kertas saring dan sulit diserkai.",
    criticalParams: [
      "Derajat kehalusan standar Farmakope untuk ekstraksi umumnya serbuk agak kasar–halus (Mesh 40, ~425 µm).",
      "Penimbangan serbuk kering hasil ayakan dicatat sebagai bobot dasar perhitungan % rendemen ekstrak.",
    ],
    commonMistakes: [
      "Menggiling terlalu halus (Mesh 80–100) sehingga terjadi penyumbatan filter (clogging) dan pelarut tidak dapat menembus unggun serbuk.",
      "Serbuk terlalu kasar (Mesh 10) sehingga inti sel tidak pecah dan hasil rendemen rendah.",
    ],
    simulationTask: "Bandingkan hasil penyerbukan antara ayakan Mesh 10, Mesh 40, dan Mesh 80 terhadap efisiensi difusi vs penyumbatan filtrasi.",
  },
  {
    id: 4,
    shortTitle: "5. Ekstraksi",
    fullTitle: "Tahap 5: Proses Ekstraksi (Maserasi / Sokletasi / Refluks)",
    phase: "Ekstraksi & Pemekatan",
    objective: "Menarik metabolit sekunder target keluar dari jaringan sel simplisia menggunakan pelarut dan metode dengan selektivitas polaritas optimal.",
    scientificPrinciple:
      "Berdasarkan prinsip 'like dissolves like', Etanol 70% mampu menembus dinding sel lebih baik dan melarutkan senyawa polar–semipolar (flavonoid glikosida, fenolik, kurkuminoid, lakton). Maserasi cocok untuk bahan termolabil; Sokletasi mengekstraksi kontinu dengan pelarut selalu baru tetapi memakai panas.",
    criticalParams: [
      "Rasio simplisia terhadap pelarut umumnya 1:5 hingga 1:10 (b/v).",
      "Kesesuaian kestabilan suhu metode terhadap sifat termal biomarker.",
      "Pengadukan berkala pada maserasi untuk mencegah kejenuhan lokal di sekitar partikel.",
    ],
    commonMistakes: [
      "Memilih pelarut n-heksana untuk mengekstrak kuersetin/tanin polar sehingga zat aktif gagal tertarik.",
      "Menggunakan sokletasi terus-menerus pada senyawa mudah teroksidasi tanpa perlindungan cahaya/suhu.",
    ],
    simulationTask: "Konfigurasikan metode ekstraksi, pelarut, bobot serbuk, dan rasio pelarut sambil mengamati skema alat yang beroperasi.",
  },
  {
    id: 5,
    shortTitle: "6. Filtrasi Maserat",
    fullTitle: "Tahap 6: Penyaringan Maserat & Remaserasi Ampas",
    phase: "Ekstraksi & Pemekatan",
    objective: "Memisahkan ekstrak cair (maserat) yang jernih dari residu padat (ampas/marc) dan memaksimalkan perolehan zat aktif yang masih terperangkap.",
    scientificPrinciple:
      "Sebagian pelarut kaya zat terlarut selalu tertinggal terserap oleh ampas selulosa. Penyaringan vakum melalui corong Buchner dengan kertas saring Whatman No. 1 mempercepat pemisahan, dan pembilasan/remaserasi ampas (2–3 kali) meminimalkan kehilangan rendemen.",
    criticalParams: [
      "Kejernihan filtrat bebas partikel halus agar tidak menyumbat kolom/alat rotavapor.",
      "Pembilasan ampas dengan pelarut segar secukupnya (remaserasi 2–3×).",
    ],
    commonMistakes: [
      "Hanya menyaring 1 kali memakai kain kasa kasar sehingga ampas membawa pergi 20–30% zat aktif dan filtrat tetap keruh.",
    ],
    simulationTask: "Atur media saring, vakum Buchner, dan siklus remaserasi untuk mengoptimalkan volume maserat & kejernihan.",
  },
  {
    id: 6,
    shortTitle: "7. Pemisahan Pelarut",
    fullTitle: "Tahap 7: Pemulihan Awal & Pemisahan Pelarut Organik (Distilasi Sederhana)",
    phase: "Ekstraksi & Pemekatan",
    objective: "Mengurangi volume pelarut maserat dalam jumlah besar sekaligus memulihkan kembali pelarut bersih (solvent recovery) untuk efisiensi & keselamatan limbah.",
    scientificPrinciple:
      "Pelarut pengekstraksi menguap pada titik didih atmosferiknya (n-Heksana ~69°C, Etil Asetat ~77°C, Etanol 96% ~78°C) sementara metabolit sekunder non-volatil tertinggal di labu distilasi. Pendinginan air kondensor yang lancar mutlak diperlukan untuk mencegah uap pelarut mudah terbakar lolos ke udara ruangan.",
    criticalParams: [
      "Air pendingin kondensor wajib mengalir sebelum pemanas dinyalakan.",
      "Kendali suhu tepat di sekitar titik didih pelarut (+5°C), hindari pemanasan berlebih.",
      "Operasi wajib di dalam lemari asam (fume hood) bila memakai pelarut organik volatil.",
    ],
    commonMistakes: [
      "Lupa menyalakan sirkulasi air kondensor sehingga uap etanol/etil asetat tidak mengembun dan berisiko kebakaran.",
      "Menguapkan sampai kering total pada pemanas terbuka sehingga ekstrak gosong/kerak.",
    ],
    simulationTask: "Aktifkan pendingin kondensor dan setel suhu pemanas di dekat titik didih pelarut untuk memulihkan pelarut.",
  },
  {
    id: 7,
    shortTitle: "8. Pemekatan Rotavapor",
    fullTitle: "Tahap 8: Pemekatan Vakum Menggunakan Rotary Evaporator & Kalkulasi Rendemen",
    phase: "Ekstraksi & Pemekatan",
    objective: "Menguapkan sisa pelarut pada suhu rendah (40–50°C) hingga diperoleh ekstrak kental bebas pelarut serta menghitung % rendemen ekstrak.",
    scientificPrinciple:
      "Berdasarkan persamaan Clausius–Clapeyron, penurunan tekanan vakum (mis. ke 150–250 mbar) menurunkan titik didih pelarut secara drastis sehingga penguapan terjadi cepat pada suhu waterbath 45°C. Rotasi labu membentuk lapisan tipis di dinding kaca sehingga luas penguapan berlipat ganda tanpa bumping.",
    criticalParams: [
      "Suhu waterbath dijaga 40–50°C sesuai kestabilan senyawa.",
      "Tekanan vakum disesuaikan bertahap (150–250 mbar untuk etanol/air) agar tidak terjadi bumping mendadak.",
      "Rumus Rendemen (%) = (Bobot Ekstrak Kental / Bobot Serbuk Simplisia Kering) × 100%.",
    ],
    commonMistakes: [
      "Menurunkan tekanan vakum terlalu mendadak ke < 100 mbar saat waterbath panas → menyebabkan bumping (ekstrak tersedot ke labu kondensor).",
    ],
    simulationTask: "Atur suhu waterbath, tekanan vakum, dan kecepatan rotasi rotavapor lalu amati bobot ekstrak kental & % rendemen.",
  },
  {
    id: 8,
    shortTitle: "9. Fraksinasi Cair-Cair",
    fullTitle: "Tahap 9: Fraksinasi Ekstrak Cair–Cair (Corong Pisah Gradien Polaritas)",
    phase: "Fraksinasi & Isolasi",
    objective: "Menyederhanakan matriks ekstrak kasar menjadi fraksi nonpolar (n-heksana), semipolar (etil asetat), dan polar (air) berdasarkan koefisien partisi & massa jenis.",
    scientificPrinciple:
      "Ekstrak kental disuspensikan dalam air lalu dikocok dalam corong pisah berturut-turut dengan n-heksana (ρ = 0,66 g/mL) dan etil asetat (ρ = 0,90 g/mL). Karena keduanya lebih ringan dari air (ρ = 1,00 g/mL), fase organik berada di LAPISAN ATAS sedangkan fase air di LAPISAN BAWAH dan dikeluarkan lewat keran bawah terlebih dulu.",
    criticalParams: [
      "Melepaskan tekanan uap pelarut (venting keran ke atas) setiap beberapa kali pengocokan agar tutup corong pisah tidak terlempar.",
      "Mengidentifikasi dengan benar lapisan atas vs bawah berdasarkan bobot jenis (ρ) sebelum menampung fraksi.",
    ],
    commonMistakes: [
      "Tertukar membuang/menampung lapisan karena salah menduga pelarut organik selalu di bawah (catatan: hanya pelarut terhalogenasi seperti kloroform ρ=1,49 g/mL yang berada di bawah air!).",
      "Lupa membuka tutup corong pisah bagian atas saat menguras keran bawah sehingga cairan tidak mau turun.",
    ],
    simulationTask: "Pilih pasangan pelarut partisi, kocok & lepaskan gas pada corong pisah virtual, lalu buka keran untuk menampung fase air.",
  },
  {
    id: 9,
    shortTitle: "10. Isolasi KLT/Kolom",
    fullTitle: "Tahap 10: Pemurnian Isolat via Kromatografi Kolom Silika Gel / KLT Preparatif",
    phase: "Fraksinasi & Isolasi",
    objective: "Memisahkan sub-fraksi kaya biomarker menjadi pita komponen murni menggunakan fase diam polar (Silika Gel 60) dan optimasi eluen gradien.",
    scientificPrinciple:
      "Senyawa dengan polaritas lebih tinggi berikatan lebih kuat melalui ikatan hidrogen/dipol pada gugus silanol Silika Gel sehingga tertahan lebih lama, sementara komponen nonpolar terelusi cepat. Mengatur rasio eluen n-Heksana : Etil Asetat menghasilkan pemisahan pita warna yang tajam tanpa bertumpuk.",
    criticalParams: [
      "Penentuan rasio fase gerak optimal hasil skrining KLT pendahuluan (Rf target ~0,3–0,6).",
      "Kolom silika tidak boleh mengering/retak sepanjang proses elusi dan penampungan vial fraksi kecil (F1–F4).",
    ],
    commonMistakes: [
      "Eluen terlalu polar sejak awal (mis. 100% Etil Asetat) sehingga seluruh senyawa turun bersamaan sebagai satu pita tercampur.",
      "Eluen terlalu nonpolar (100% n-Heksana) sehingga biomarker semipolar tetap tertahan di puncak kolom.",
    ],
    simulationTask: "Geser rasio fase gerak n-Heksana : Etil Asetat pada simulator kolom kromatografi untuk memisahkan 3 pita senyawa dengan resolusi bersih.",
  },
  {
    id: 10,
    shortTitle: "11. Identifikasi Senyawa",
    fullTitle: "Tahap 11: Identifikasi Kemurnian Bercak KLT (UV 254/366 nm & Penampak Bercak)",
    phase: "Identifikasi Akhir",
    objective: "Memastikan kemurnian isolat (bercak tunggal), menghitung nilai Retardation factor (Rf), dan mengonfirmasi golongan senyawa dengan pereaksi semprot spesifik.",
    scientificPrinciple:
      "Pada plat Silika Gel 60 F254, senyawa berikatan rangkap terkonjugasi menyerap sinar UV 254 nm (tampak bercak gelap memadamkan fluoresensi hijau plat), sedangkan pada UV 366 nm senyawa tertentu berpendar sesuai spektrumnya. Penyemprotan pereaksi kimia spesifik (mis. AlCl3 5% untuk flavonoid, H2SO4 10% untuk kurkuminoid/terpenoid, FeCl3 untuk fenolat) memberikan konfirmasi kualitatif final.",
    criticalParams: [
      "Nilai Rf optimal untuk identifikasi: 0,20 – 0,80 (ideal sekitar 0,40 – 0,65).",
      "Uji bercak tunggal (single spot) dengan minimal 3 sistem eluen berbeda polaritas untuk klaim isolat murni secara KLT.",
    ],
    commonMistakes: [
      "Membiarkan batas eluen melewati ujung atas plat KLT sehingga jarak fase gerak tidak terukur akurat.",
      "Menyimpulkan identitas hanya dari 1 warna tanpa pembanding standar Rf dan pereaksi semprot spesifik.",
    ],
    simulationTask: "Amati perbandingan Ekstrak Kasar vs Isolat di bawah UV 254/366 nm dan pereaksi semprot kimia, lalu hitung nilai Rf final dan simpan ke Canvas.",
  },
];
