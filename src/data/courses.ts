import { PharmacyCourse } from "@/lib/types";

export const INITIAL_COURSES: PharmacyCourse[] = [
  {
    id: "course-afd",
    code: "AFD-101",
    slug: "analisis-farmasi-dasar",
    name: "Analisis Farmasi Dasar",
    shortName: "AFD",
    category: "Kimia Analisis Farmasi",
    semesterRecommended: 2,
    description:
      "6 praktikum inti Analisis Farmasi Dasar sesuai folder Drive FFUI: Sifat Kimia Dasar (SKD), Analisis Unsur & Gugus Fungsional (AUG), Pemisahan Analitik (PAN), Destilasi (DES), Tetapan Fisika (TFK), dan Kromatografi (KRO) beserta neraca analitik 0,1 mg.",
    iconName: "Scale",
    driveFolderId: "1T7DQAUD7iU1YtXPwkueGVGg2CraM4oiZ",
    driveFolderUrl: "https://drive.google.com/drive/folders/1T7DQAUD7iU1YtXPwkueGVGg2CraM4oiZ",
    isPublished: true,
    modules: [
      {
        id: "mod-afd-1",
        courseId: "course-afd",
        slug: "penimbangan-analitik-pengenceran",
        title: "Simulasi 6 Praktikum AFD (SKD, AUG, PAN, DES, TFK, KRO) & Neraca Dasar",
        description:
          "Operasikan simulasi visual keenam praktikum AFD sesuai Google Drive (Kelarutan & pH, Reaksi Unsur & Gugus Fungsi, Ekstraksi Kloroform & Rekristalisasi, Destilasi Etanol & Uji Iodoform, 5 Tetapan Fisika, dan Kromatografi Kolom/KLT) beserta penimbangan neraca 0,1 mg.",
        difficulty: "basic",
        estimatedMinutes: 50,
        simulationType: "basic_analysis",
        simulationPreset: "analytical-weighing",
        learningObjectives: [
          "Menguji kelarutan polar–nonpolar (I₂ dalam n-heksana vs air) dan membandingkan pH terhadap pKa molekul (SKD).",
          "Mengidentifikasi unsur (Ca, Halogen) serta gugus fungsional (Fenol, Karbonil, Aldehida Fehling/Schiff) lewat reaksi visual (AUG).",
          "Melakukan ekstraksi cair–cair CHCl₃–air, rekristalisasi asam benzoat, destilasi etanol + piknometer + iodoform, 5 tetapan fisika, dan kromatografi kolom/KLT (PAN, DES, TFK, KRO)."
        ],
        materialsEquipment: [
          "Rak Tabung Reaksi, Strip Indikator pH Universal, & Waterbath (SKD/AUG)",
          "Corong Pisah, Labu Rekristalisasi, Corong Buchner & Sintered Glass (PAN)",
          "Aparatus Destilasi Sederhana + Kondensor Liebig + Piknometer (DES)",
          "Oven 105°C, Polarimeter 589 nm, Refraktometer Abbe, Melting Point (TFK)",
          "Kolom Kromatografi & Plat KLT Silika Gel 60 F254 UV 254 nm (KRO)",
          "Neraca analitik (ketelitian 0,1 mg) & Labu ukur Kelas A"
        ],
        procedureSteps: [
          "Pilih salah satu dari 6 praktikum AFD sesuai Google Drive (atau tab Teknik Dasar Neraca & Pengenceran).",
          "Tinjau prinsip percobaan dan poin pengamatan kunci dari modul PDF Drive terkait.",
          "Jalankan simulasi interaktif & visualisasi reaksi/alat pada praktikum terpilih.",
          "Catat hasil pengukuran (pH, berat jenis, rotasi jenis [α], atau nilai Rf KLT) dan simpan ke Personal Lab Canvas."
        ],
        safetyNotes:
          "Simulasi edukasi. Di laboratorium nyata wajib menggunakan jas lab, sarung tangan nitril, dan kacamata pelindung serta merujuk SOP resmi institusi.",
        referenceSource: "Farmakope Indonesia VI (Ketentuan Umum Penimbangan Saksama) & Modul AFD FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1T7DQAUD7iU1YtXPwkueGVGg2CraM4oiZ",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-anfiskim",
    code: "AFK-201",
    slug: "analisis-fisikokimia",
    name: "Analisis Fisikokimia",
    shortName: "Anfiskim",
    category: "Kimia Analisis Farmasi",
    semesterRecommended: 4,
    description:
      "Analisis instrumental sediaan farmasi menggunakan Spektrofotometri UV-Vis, FTIR, KCKT (HPLC), Kromatografi Gas (GC), KLT-Densitometri, dan Potensiometri.",
    iconName: "Activity",
    driveFolderId: "1WOzs803RzDcsx6ulwov2cvF3bhNd9e2t",
    driveFolderUrl: "https://drive.google.com/drive/folders/1WOzs803RzDcsx6ulwov2cvF3bhNd9e2t",
    isPublished: true,
    modules: [
      {
        id: "mod-anfiskim-hplc",
        courseId: "course-anfiskim",
        slug: "kromatografi-cair-kinerja-tinggi",
        title: "Simulasi KCKT (HPLC) & Interpretasi Kromatogram",
        description:
          "Operasi virtual instrumen KCKT fase terbalik (C18) untuk pemisahan Parasetamol dan Kafein, lengkap dengan pembacaan waktu retensi, luas puncak, dan resolusi.",
        difficulty: "intermediate",
        estimatedMinutes: 45,
        simulationType: "instrument",
        simulationPreset: "hplc",
        learningObjectives: [
          "Mengidentifikasi komponen utama KCKT: reservoir fase gerak, pompa, injektor, kolom, detektor UV, dan pengolah data.",
          "Mengatur laju alir, panjang gelombang detektor, dan komposisi fase gerak (asetonitril:air).",
          "Menghitung parameter kesesuaian sistem: waktu retensi (tR), lebar puncak (W0.5), dan resolusi (Rs ≥ 1,5)."
        ],
        materialsEquipment: [
          "Seperangkat KCKT dengan detektor UV-Vis / PDA",
          "Kolom C18 (250 mm × 4,6 mm, 5 µm)",
          "Fase gerak Asetonitril : Air / Dapar Fosfat (grade HPLC, disaring 0,45 µm & degassing)",
          "Larutan baku Parasetamol & Kafein",
          "Syringe filter 0,45 µm & vial KCKT"
        ],
        procedureSteps: [
          "Pilih instrumen KCKT dan siapkan sampel uji (filtrasi membran 0,45 µm & degassing ultrasonik).",
          "Atur komposisi fase gerak, laju alir (0,8–1,2 mL/menit), dan panjang gelombang detektor (mis. 254 nm / 273 nm).",
          "Lakukan conditioning baseline hingga stabil, lalu injeksikan sampel campuran.",
          "Amati kemunculan puncak kromatogram secara real-time, klik tiap puncak untuk mengukur tR, tinggi, dan luas area.",
          "Evaluasi nilai resolusi (Rs) dan tentukan kelayakan pemisahan."
        ],
        safetyNotes:
          "Pelarut organik grade HPLC bersifat mudah terbakar dan volatil; degassing serta pembuangan limbah harus sesuai protokol K3 laboratorium.",
        referenceSource: "Farmakope Indonesia VI & Materi Praktikum Anfiskim FFUI (KCKT Kafein/PCT)",
        driveFolderUrl: "https://drive.google.com/drive/folders/1WOzs803RzDcsx6ulwov2cvF3bhNd9e2t",
        isDemoContent: false,
        isPublished: true
      },
      {
        id: "mod-anfiskim-uvvis",
        courseId: "course-anfiskim",
        slug: "spektrofotometri-uv-vis-ftir-gc",
        title: "Spektrofotometri UV-Vis, FTIR & Kromatografi Gas (GC)",
        description:
          "Laboratorium multi-instrumen: penetapan panjang gelombang maksimum & kurva kalibrasi UV-Vis, identifikasi gugus fungsi FTIR, dan pemisahan senyawa volatil dengan GC.",
        difficulty: "intermediate",
        estimatedMinutes: 40,
        simulationType: "instrument",
        simulationPreset: "uvvis",
        learningObjectives: [
          "Memahami hukum Lambert-Beer (A = ε·b·c) dan penentuan panjang gelombang maksimum (λ maks).",
          "Menginterpretasi spektrum FTIR berdasarkan bilangan gelombang gugus fungsi khas (O–H, C=O, N–H, C–O).",
          "Membandingkan prinsip pemisahan KCKT dan Kromatografi Gas (GC) berdasarkan volatilitas & suhu kolom."
        ],
        materialsEquipment: [
          "Spektrofotometer UV-Vis berkas ganda & kuvet kuarsa 1 cm",
          "Spektrofotometer FTIR (ATR / pelet KBr)",
          "Kromatograf Gas (GC) dengan detektor FID & gas pembawa Nitrogen/Helium"
        ],
        procedureSteps: [
          "Pilih mode instrumen (UV-Vis, FTIR, atau GC) pada panel kendali.",
          "Lakukan pengukuran blanko/background terlebih dahulu sebelum sampel.",
          "Atur parameter operasi (rentang λ, bilangan gelombang, atau program suhu oven GC).",
          "Jalankan akuisisi spektrum/kromatogram dan klik puncak untuk mengidentifikasi senyawa/gugus fungsi."
        ],
        safetyNotes:
          "Kuvet kuarsa tidak boleh dipegang pada sisi optis bening; tabung gas pembawa GC harus diperiksa kebocorannya secara berkala.",
        referenceSource: "Materi Praktikum Anfiskim FFUI (D2-Spektrofotometri UV-Vis, IR, dan GC)",
        driveFolderUrl: "https://drive.google.com/drive/folders/1WOzs803RzDcsx6ulwov2cvF3bhNd9e2t",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-farset1",
    code: "FRS-102",
    slug: "farmasetika-1",
    name: "Farmasetika 1",
    shortName: "Farset 1",
    category: "Teknologi & Formulasi",
    semesterRecommended: 2,
    description:
      "Dasar ilmu meracik obat, pembacaan resep bahasa Latin, singkatan resep, perhitungan dosis dewasa & anak, serta teknik peracikan serbuk bagi, kapsul, dan larutan sederhana.",
    iconName: "FileText",
    driveFolderId: "1ZnuT_nccDdNQjbteIlbxmI8_S9dcnadz",
    driveFolderUrl: "https://drive.google.com/drive/folders/1ZnuT_nccDdNQjbteIlbxmI8_S9dcnadz",
    isPublished: true,
    modules: [
      {
        id: "mod-farset1-1",
        courseId: "course-farset1",
        slug: "pembacaan-resep-peracikan-dasar",
        title: "Simulasi Pembacaan Resep & Peracikan Dasar (Pulveres, Kapsul, Salep)",
        description:
          "Latihan membaca resep dokter (singkatan Latin), menghitung jumlah penimbangan bahan dengan atau tanpa d.t.d., memilih etiket putih/biru, serta menyusun alur peracikan dasar tanpa skenario konseling PIO.",
        difficulty: "basic",
        estimatedMinutes: 35,
        simulationType: "prescription",
        simulationPreset: "farset-1",
        learningObjectives: [
          "Menerjemahkan singkatan resep Latin standar (R/, m.f. pulv. dtd, S.t.d.d., p.c., q.s., ad).",
          "Membedakan perhitungan penimbangan untuk resep dengan dan tanpa 'da tales doses (d.t.d.)'.",
          "Memilih alat peracikan dan kemasan yang sesuai serta mengidentifikasi ketidaklengkapan resep."
        ],
        materialsEquipment: [
          "Mortir & stamper porselen",
          "Timbangan miligram & gram",
          "Sudip mika, kertas perkamen, cangkang kapsul",
          "Etiket putih (obat dalam) & biru (obat luar)"
        ],
        procedureSteps: [
          "Baca resep secara menyeluruh dan lakukan skrining administratif serta farmasetis.",
          "Konfirmasi arti singkatan Latin dan hitung bobot total masing-masing bahan.",
          "Verifikasi dosis sekali pakai dan dosis sehari terhadap dosis maksimum (DM) pasien.",
          "Pilih alat dan urutan pencampuran (mulai dari bahan berjumlah kecil/berwarna dengan metode pengenceran geometris).",
          "Tentukan jenis etiket yang tepat dan hasilkan ringkasan laporan praktikum."
        ],
        safetyNotes:
          "Simulasi edukasi farmasetika. Verifikasi dosis klinis aktual di apotek/rumah sakit wajib mengikuti supervisi apoteker penanggung jawab.",
        referenceSource: "Farmakope Indonesia & Jurnal Praktikum Farmasetika 1 FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1ZnuT_nccDdNQjbteIlbxmI8_S9dcnadz",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-farkog",
    code: "FKG-202",
    slug: "farmakognosi",
    name: "Farmakognosi",
    shortName: "Farmakognosi",
    category: "Biologi & Bahan Alam",
    semesterRecommended: 3,
    description:
      "Identifikasi makroskopik dan mikroskopik serbuk simplisia tanaman obat Indonesia (seperti Psidii Folium, Curcumae Rhizoma, Amylum), herbarium, dan fragmen pengenal diagnostik.",
    iconName: "Microscope",
    driveFolderId: "14cJJOfC7OveYzcX6QnsYzvN7V73z-WDJ",
    driveFolderUrl: "https://drive.google.com/drive/folders/14cJJOfC7OveYzcX6QnsYzvN7V73z-WDJ",
    isPublished: true,
    modules: [
      {
        id: "mod-farkog-1",
        courseId: "course-farkog",
        slug: "mikroskopik-serbuk-simplisia",
        title: "Simulator Mikroskop & Identifikasi Fragmen Simplisia",
        description:
          "Operasikan mikroskop cahaya virtual (lensa objektif 4x–40x, fokus kasar/halus, geser meja preparat, pencahayaan kondensor) untuk mengenali fragmen pengenal simplisia.",
        difficulty: "intermediate",
        estimatedMinutes: 40,
        simulationType: "microscope",
        simulationPreset: "pharmacognosy",
        learningObjectives: [
          "Mengoperasikan mikroskop cahaya dengan urutan perbesaran yang benar (4x → 10x → 40x).",
          "Mengidentifikasi fragmen pengenal khas: rambut penutup (trikoma), stomata anomositik, kristal Ca-oksalat roset/prisma, dan butir amilum.",
          "Menentukan identitas simplisia berdasarkan kombinasi fragmen diagnostik."
        ],
        materialsEquipment: [
          "Mikroskop cahaya binokuler (objektif 4x, 10x, 40x, 100x)",
          "Kaca objek & kaca penutup",
          "Reagen kloralhidrat (penjernih), aquadest, dan larutan iodin (amylum)",
          "Serbuk simplisia: Psidii Folium, Curcumae Rhizoma, Amylum Manihot, Cinnamomi Cortex"
        ],
        procedureSteps: [
          "Pilih preparat serbuk simplisia dan reagen penetes yang sesuai.",
          "Mulai pengamatan pada objektif 4x/10x lalu atur fokus kasar hingga objek terlihat.",
          "Atur pencahayaan kondensor dan perbesar ke objektif 40x, lalu pertajam dengan fokus halus.",
          "Geser meja preparat (X/Y) untuk menelusuri seluruh lapang pandang.",
          "Klik fragmen pengenal yang ditemukan pada bidang pandang untuk mengidentifikasi strukturnya."
        ],
        safetyNotes:
          "Reagen kloralhidrat bersifat iritan dan toksik bila tertelan; gunakan di ruang berventilasi baik dan jangan melebihi perbesaran 40x tanpa minyak imersi.",
        referenceSource: "Materia Medika Indonesia, Farmakope Herbal Indonesia & Modul Mikroskopis Farkog FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/14cJJOfC7OveYzcX6QnsYzvN7V73z-WDJ",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-abbf",
    code: "ABF-203",
    slug: "analisis-bahan-baku-farmasi",
    name: "Analisis Bahan Baku Farmasi",
    shortName: "ABBF",
    category: "Kimia Analisis Farmasi",
    semesterRecommended: 3,
    description:
      "Penetapan kadar bahan baku obat murni sesuai monografi Farmakope Indonesia VI menggunakan titrasi Asam-Basa (TAB), Titrasi Bebas Air (TBA), Redoks/Iodimetri, Kompleksometri, Nitrimetri, dan Argentometri.",
    iconName: "FlaskConical",
    driveFolderId: "1e0mGD5yuC3s12Aers4TYFXOTZTD469w8",
    driveFolderUrl: "https://drive.google.com/drive/folders/1e0mGD5yuC3s12Aers4TYFXOTZTD469w8",
    isPublished: true,
    modules: [
      {
        id: "mod-abbf-1",
        courseId: "course-abbf",
        slug: "laboratorium-titrasi-bahan-baku",
        title: "Laboratorium Virtual Titrasi Bahan Baku Farmasi",
        description:
          "Titrasi interaktif dengan buret presisi dan labu Erlenmeyer: penetapan kadar Asam Salisilat (Alkalimetri), Vitamin C (Iodimetri), NaHCO3 (Asidimetri), Klorokuin Fosfat (TBA), dan ZnO (Kompleksometri).",
        difficulty: "intermediate",
        estimatedMinutes: 45,
        simulationType: "titration",
        simulationPreset: "abbf-raw-material",
        learningObjectives: [
          "Memilih metode titrasi dan indikator yang tepat sesuai sifat kimia bahan baku obat.",
          "Mengendalikan penambahan titran dari buret hingga mencapai titik akhir tanpa melewati (overshoot) titik ekivalen.",
          "Menghitung kadar (%) bahan baku menggunakan stoikiometri reaksi dan kesetaraan Farmakope Indonesia VI."
        ],
        materialsEquipment: [
          "Buret 50 mL skala 0,05 mL & statif-klem",
          "Labu Erlenmeyer 250 mL & pipet volume",
          "Titran standar (NaOH 0,1 N, HCl 0,1 N, I2 0,1 N, HClO4 0,1 N, Na2EDTA 0,05 M)",
          "Indikator (Fenolftalein, Metil Jingga, Amilum, Kristal Violet, EBT)"
        ],
        procedureSteps: [
          "Pilih bahan baku obat yang akan dianalisis dan masukkan bobot penimbangan sampel.",
          "Pilih titran serta indikator yang sesuai dengan metode titrasi monografi.",
          "Tambahkan titran secara bertahap (1 mL, 0,5 mL, lalu tetes demi tetes 0,05 mL menjelang titik akhir).",
          "Amati perubahan warna pada labu Erlenmeyer serta kurva titrasi real-time.",
          "Catat volume titik akhir dan evaluasi persentase kadar terhadap syarat Farmakope Indonesia VI."
        ],
        safetyNotes:
          "Pada Titrasi Bebas Air (TBA), asam asetat glasial dan asam perklorat bersifat korosif dan oksidator kuat; wajib dikerjakan di lemari asam pada praktik nyata.",
        referenceSource: "Farmakope Indonesia VI & Kompilasi Praktikum ABBF FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1e0mGD5yuC3s12Aers4TYFXOTZTD469w8",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-farfis",
    code: "FRF-204",
    slug: "farmasi-fisika",
    name: "Farmasi Fisika",
    shortName: "Farmasi Fisika",
    category: "Teknologi & Formulasi",
    semesterRecommended: 3,
    description:
      "Studi sifat fisikokimia sediaan farmasi meliputi Uji Disolusi, Rheologi & Viskositas, Tegangan Permukaan, Kelarutan, Mikromeritik (sifat alir serbuk), Emulsifikasi, serta Stabilitas & Kinetika Reaksi.",
    iconName: "Gauge",
    driveFolderId: "19naz3w6QFAaJ2T2xWQNIK0cCz52QOKiY",
    driveFolderUrl: "https://drive.google.com/drive/folders/19naz3w6QFAaJ2T2xWQNIK0cCz52QOKiY",
    isPublished: true,
    modules: [
      {
        id: "mod-farfis-1",
        courseId: "course-farfis",
        slug: "simulasi-farmasi-fisika-terpadu",
        title: "Simulasi Penggunaan Alat 7 Praktikum Farmasi Fisika",
        description:
          "Pelajari kalibrasi, SOP penggunaan alat, dan operasikan langsung 7 instrumen Farmasi Fisika: Waterbath Shaker (Kelarutan), Homogenizer & Konduktometer (Emulsifikasi), Tapped Density & Corong Sudut Diam (Mikromeritik), Viskometer Brookfield (Rheologi), Climatic/Waterbath Arrhenius (Stabilitas), Tensiometer Cincin Du Noüy (Tegangan Permukaan), dan Dissolution Tester USP I/II (Disolusi).",
        difficulty: "intermediate",
        estimatedMinutes: 55,
        simulationType: "physical_pharmacy",
        simulationPreset: "all-topics",
        learningObjectives: [
          "Melakukan persiapan, kalibrasi, dan pengoperasian 7 alat utama laboratorium Farmasi Fisika sesuai urutan SOP.",
          "Membaca parameter kritis instrumen (torsi Brookfield 10–100%, pijar cincin Pt-Ir Du Noüy, jarak dayung 25±2 mm pada 37±0,5°C).",
          "Menginterpretasikan kurva kelarutan, creaming/HLB, Indeks Carr & sudut diam, reogram multi-titik, plot Arrhenius Orde 1, CMC, serta profil disolusi USP."
        ],
        materialsEquipment: [
          "Thermostatic Waterbath Orbital Shaker & Buret/Spektrofotometer",
          "Homogenizer Rotor-Stator (Ultra-Turrax) & Konduktometer",
          "Tapped Density Tester, Corong Uji Sudut Diam & Sieve Shaker",
          "Viskometer Rotasi Brookfield Multi-Speed (Spindel S61–S64)",
          "Climatic/Waterbath Multi-Suhu (40°C, 50°C, 60°C) & Ice Bath",
          "Tensiometer Cincin Du Noüy (Cincin Platinum-Iridium)",
          "Dissolution Tester 6-Vessel USP Tipe I/II & Spuit Filter 0,45 µm"
        ],
        procedureSteps: [
          "Pilih topik praktikum (1–7) pada tab instrumen Farmasi Fisika.",
          "Tinjau langkah kalibrasi awal dan centang urutan SOP pengoperasian alat pada panel kiri.",
          "Operasikan instrumen virtual di panel kanan, ubah parameter operasi, dan catat hasil pembacaan kurva maupun angka ukurnya.",
          "Simpan hasil pengukuran instrumen praktikum ke Personal Lab Canvas."
        ],
        safetyNotes:
          "Data disolusi dan rheologi yang ditampilkan merupakan model simulasi edukatif berdasarkan teori Noyes-Whitney, hukum Stokes, dan persamaan Ostwald-de Waele.",
        referenceSource: "Martin's Physical Pharmacy & Penuntun Praktikum Farmasi Fisika FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/19naz3w6QFAaJ2T2xWQNIK0cCz52QOKiY",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-mikrob",
    code: "MKB-205",
    slug: "mikrobiologi-farmasi",
    name: "Mikrobiologi Farmasi",
    shortName: "Mikrobiologi",
    category: "Biologi & Bahan Alam",
    semesterRecommended: 4,
    description:
      "Teknik aseptis, sterilisasi dan pembuatan media, Pewarnaan Gram, identifikasi cemaran mikroba, uji Kadar Hambat Minimal (KHM), potensi antibiotik FI VI, uji koefisien fenol, dan uji sterilitas.",
    iconName: "Dna",
    driveFolderId: "1BX6D9ZVvOlfWu5IcLf0Q8TJfzC-3GKcP",
    driveFolderUrl: "https://drive.google.com/drive/folders/1BX6D9ZVvOlfWu5IcLf0Q8TJfzC-3GKcP",
    isPublished: true,
    modules: [
      {
        id: "mod-mikrob-1",
        courseId: "course-mikrob",
        slug: "teknik-aseptis-pewarnaan-gram-khm",
        title: "Simulasi Teknik Aseptis, Pewarnaan Gram & Uji Potensi/KHM",
        description:
          "Praktik virtual prosedur pewarnaan Gram 4 tahap, pemilihan media selektif/diferensial, pengukuran zona hambat antibiotik, dan pengamatan koloni ilustratif.",
        difficulty: "intermediate",
        estimatedMinutes: 40,
        simulationType: "microbiology",
        simulationPreset: "gram-and-khm",
        learningObjectives: [
          "Menerapkan urutan langkah pewarnaan Gram (Kristal Violet → Lugol → Alkohol 96% → Safranin) dengan durasi tepat.",
          "Memilih media kultur yang sesuai (NA, PDA, TSA, MacConkey, MSA) untuk tujuan pengujian spesifik.",
          "Menginterpretasi hasil zona hambat difusi cakram dan nilai Kadar Hambat Minimal (KHM)."
        ],
        materialsEquipment: [
          "Laminar Air Flow (LAF) / Zona aseptis pembakar Bunsen",
          "Cawan petri, jarum ose, mikropipet & tip steril",
          "Reagen Pewarnaan Gram (Kristal Violet, Iodin Lugol, Etanol 96%, Safranin)",
          "Media Nutrient Agar, TSA, Sabouraud/PDA & cakram antibiotik"
        ],
        procedureSteps: [
          "Pilih topik praktikum (Pewarnaan Gram, Pemilihan Media & Teknik Aseptis, atau Uji KHM / Zona Hambat).",
          "Siapkan area kerja aseptis dan pilih media atau reagen sesuai urutan prosedur.",
          "Lakukan tahapan proses sambil menjaga ketepatan waktu dekolorisasi agar tidak terjadi hasil negatif palsu.",
          "Amati hasil ilustratif (morfologi sel Gram+/Gram- atau diameter zona bening) dan interpretasikan."
        ],
        safetyNotes:
          "PENTING: Simulasi bersifat ilustratif-edukatif dan tidak memuat instruksi kultivasi patogen berisiko tinggi (BSL-2/3). Praktik nyata wajib mematuhi standar biosafety laboratorium.",
        referenceSource: "Farmakope Indonesia VI (Uji Sterilitas & Batas Mikroba) & Modul Mikrobiologi FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1BX6D9ZVvOlfWu5IcLf0Q8TJfzC-3GKcP",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-teksol",
    code: "TSP-301",
    slug: "teknologi-sediaan-padat",
    name: "Teknologi Sediaan Padat",
    shortName: "Sediaan Padat",
    category: "Teknologi & Formulasi",
    semesterRecommended: 5,
    description:
      "Perancangan formula dan proses manufaktur sediaan padat (tablet kempa langsung, granulasi basah, kapsul, serbuk, penyalutan) lengkap dengan kalkulator batch, evaluasi mutu tablet, dan desain kemasan.",
    iconName: "Pill",
    driveFolderId: "1GFkYXSllws5g1PFO_J6sNhbwMnqa26XE",
    driveFolderUrl: "https://drive.google.com/drive/folders/1GFkYXSllws5g1PFO_J6sNhbwMnqa26XE",
    isPublished: true,
    modules: [
      {
        id: "mod-teksol-1",
        courseId: "course-teksol",
        slug: "formulasi-evaluasi-tablet-desain-kemasan",
        title: "Formulasi Tablet, Evaluasi Mutu & Desain Kemasan",
        description:
          "Rancang formula tablet (Metampiron 500 mg), hitung persentase eksipien & bobot batch otomatis, kerjakan simulasi interaktif tiap langkah produksi (penimbangan, granulasi basah/uji kepal, pengeringan oven, lubrikasi & kempa tablet, uji QC fisik), dan desain mockup kemasan.",
        difficulty: "intermediate",
        estimatedMinutes: 45,
        simulationType: "formulation",
        simulationPreset: "solid",
        learningObjectives: [
          "Menentukan fungsi tiap komponen tablet (zat aktif, pengisi, pengikat, penghancur, lubrikan, glidan).",
          "Menghitung komposisi persentase (%) per tablet dan total kebutuhan bahan untuk 1 batch produksi.",
          "Mengevaluasi parameter fisik tablet (keseragaman bobot, kekerasan, kerapuhan ≤ 1%, dan waktu hancur) serta merancang label kemasan."
        ],
        materialsEquipment: [
          "Mesin pencetak tablet single-punch / rotary",
          "Granulator, pengayak mesh 12/16, oven pengering granul",
          "Hardness tester, Friability tester (Roche friabilator), Disintegration tester"
        ],
        procedureSteps: [
          "Pilih template formula (Tablet Metampiron 500 mg / Tablet Loratadine 10 mg / Kapsul) dan sesuaikan jumlah zat aktif serta eksipien.",
          "Verifikasi total bobot per unit dan persentase tiap eksipien agar berada dalam rentang fungsional yang lazim.",
          "Jalankan simulasi tahap manufaktur (penimbangan → granulasi → pengeringan → lubrikasi → pengempaan).",
          "Uji evaluasi fisik tablet (kekerasan, kerapuhan, waktu hancur) dan rancang mockup kemasan depan-belakang."
        ],
        safetyNotes:
          "Formula contoh mengacu pada literatur praktikum pendidikan farmasi; manufaktur obat komersial wajib mengikuti validasi proses dan CPOB.",
        referenceSource: "Handbook of Pharmaceutical Excipients, FI VI & Modul Teksol FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1GFkYXSllws5g1PFO_J6sNhbwMnqa26XE",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-farkol",
    code: "FKL-302",
    slug: "farmakologi",
    name: "Farmakologi",
    shortName: "Farmakologi",
    category: "Farmakologi & Klinis",
    semesterRecommended: 4,
    description:
      "Simulator interaktif pemberian obat pada hewan uji laboratorium (Tikus & Mencit) mencakup 9 rute (PO, Gavage, IV, IP, IM, SC, ID, Topikal, Inhalasi), penampang anatomi jaringan, kesejahteraan hewan (3Rs), serta konversi dosis hewan–manusia BSA Km.",
    iconName: "HeartPulse",
    driveFolderId: "1jZWp_dLdiKzNzwgCXjcSWfsVNN90QxJ7",
    driveFolderUrl: "https://drive.google.com/drive/folders/1jZWp_dLdiKzNzwgCXjcSWfsVNN90QxJ7",
    isPublished: true,
    modules: [
      {
        id: "mod-farkol-1",
        courseId: "course-farkol",
        slug: "konversi-dosis-rute-pemberian-obat",
        title: "Simulator Rute Pemberian Obat Hewan Uji & Konversi Dosis (HED)",
        description:
          "Eksplorasi anatomi Tikus (Rattus norvegicus) dan Mencit (Mus musculus) interaktif dengan animasi bertahap 9 rute pemberian obat, penampang 7 lapisan jaringan, modul pembelajaran 3Rs, serta kalkulator BSA Km.",
        difficulty: "intermediate",
        estimatedMinutes: 35,
        simulationType: "pharmacology",
        simulationPreset: "dose-and-routes",
        learningObjectives: [
          "Menghitung Human Equivalent Dose (HED) dari dosis uji praklinik hewan (mencit, tikus, marmot, kelinci) menggunakan rasio Km.",
          "Membedakan secara tegas antara estimasi HED berbasis BSA dan dosis klinis rekomendasi manusia.",
          "Membandingkan onset, bioavailabilitas, lokasi absorpsi, dan alat yang digunakan pada berbagai rute pemberian obat."
        ],
        materialsEquipment: [
          "Tabel Faktor Konversi Luas Permukaan Tubuh (FDA 2005 / Reagan-Shaw Km)",
          "Alat bantu simulasi: sonde oral (oral gavage), spuit 1 mL & jarum 26G/23G",
          "Diagram anatomis rute pemberian obat"
        ],
        procedureSteps: [
          "Pilih spesies hewan uji, masukkan bobot hewan, bobot manusia acuan, dan dosis eksperimental (mg/kg).",
          "Tinjau faktor Km, langkah perhitungan HED, serta catatan batasan klinis.",
          "Beralih ke tab Rute Pemberian Obat untuk memilih rute (Oral, SL, Bukal, IV, IM, SC, IP, Topikal).",
          "Amati animasi profil absorpsi plasma dan pelajari teknik serta hal yang harus diwaspadai."
        ],
        safetyNotes:
          "PERHATIAN KLINIS: Estimasi Human Equivalent Dose (HED) merupakan konversi alometrik edukatif untuk studi praklinik dan BUKAN dosis klinis yang direkomendasikan untuk pasien.",
        referenceSource: "FDA Guidance (2005), Reagan-Shaw et al. (2008) & Modul Praktikum Farmakologi FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1jZWp_dLdiKzNzwgCXjcSWfsVNN90QxJ7",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-farkin",
    code: "FKN-303",
    slug: "farmakokinetika",
    name: "Farmakokinetika",
    shortName: "Farmakokinetika",
    category: "Farmakologi & Klinis",
    semesterRecommended: 5,
    description:
      "Alur analisis sampel biologis (preparasi plasma, sentrifugasi, ekstraksi, analisis KCKT/UV-Vis) serta pemodelan kurva kadar obat dalam plasma vs waktu dan perhitungan parameter ADME.",
    iconName: "TrendingUp",
    driveFolderId: "1Nd2lP8blY7Ssw1CN5Q2232CvK5WnoxDt",
    driveFolderUrl: "https://drive.google.com/drive/folders/1Nd2lP8blY7Ssw1CN5Q2232CvK5WnoxDt",
    isPublished: true,
    modules: [
      {
        id: "mod-farkin-1",
        courseId: "course-farkin",
        slug: "preparasi-sampel-simulasi-adme",
        title: "Preparasi Sampel Bioanalisis & Simulator Parameter ADME",
        description:
          "Simulasikan alur preparasi sampel biologis hingga analisis, lalu eksplorasi pengaruh Dosis, F, ka, ke, dan Vd terhadap Cmax, Tmax, AUC, t1/2, dan Cl pada grafik Cp vs waktu.",
        difficulty: "advanced",
        estimatedMinutes: 45,
        simulationType: "pharmacokinetics",
        simulationPreset: "one-compartment",
        learningObjectives: [
          "Menyusun urutan preparasi sampel bioanalisis (koleksi → sentrifugasi → ekstraksi/presipitasi protein → filtrasi → injeksi KCKT).",
          "Menghitung parameter farmakokinetik primer (Vd, Cl) dan sekunder (t1/2, ke, Cmax, Tmax, AUC).",
          "Menganalisis pergeseran kurva konsentrasi plasma terhadap rentang jendela terapeutik (MEC–MTC)."
        ],
        materialsEquipment: [
          "Tabung antikoagulan EDTA, mikrosentrifuga, vortex mixer",
          "Pelarut pengendap protein (asetonitril/metanol), syringe filter 0,22 µm",
          "Instrumen KCKT-UV untuk kuantifikasi kadar plasma"
        ],
        procedureSteps: [
          "Ikuti tahapan simulasi preparasi sampel plasma secara berurutan.",
          "Masuk ke kalkulator & kurva ADME, lalu atur nilai Dosis (mg), Bioavailabilitas (F), ka, ke, dan Vd.",
          "Amati kurva konsentrasi plasma (Cp) terhadap waktu beserta garis MEC dan MTC.",
          "Periksa rumus dan hasil perhitungan Cmax, Tmax, AUC, t1/2, dan Cl lalu simpan ke Personal Canvas."
        ],
        safetyNotes:
          "Parameter kurva menggunakan model farmakokinetika 1-kompartemen linier untuk pembelajaran; tidak digunakan untuk penyesuaian dosis pasien secara langsung.",
        referenceSource: "Shargel Applied Biopharmaceutics & Pharmacokinetics & Penuntun Prak Farmakokinetika FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1Nd2lP8blY7Ssw1CN5Q2232CvK5WnoxDt",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-semsol",
    code: "TSS-304",
    slug: "teknologi-sediaan-semi-solid-dan-cair",
    name: "Teknologi Sediaan Semi Solid dan Cair",
    shortName: "Semisolid & Cair",
    category: "Teknologi & Formulasi",
    semesterRecommended: 5,
    description:
      "Formulasi krim, salep, gel, pasta, larutan, suspensi, emulsi, dan sirup lengkap dengan perhitungan persentase basis, simulasi pencampuran fase air-minyak, evaluasi pH/viskositas, dan desain kemasan.",
    iconName: "Droplets",
    driveFolderId: "1_Z1AE_4Ukr00eiPsINRihFNRM_X3_Dhn",
    driveFolderUrl: "https://drive.google.com/drive/folders/1_Z1AE_4Ukr00eiPsINRihFNRM_X3_Dhn",
    isPublished: true,
    modules: [
      {
        id: "mod-semsol-1",
        courseId: "course-semsol",
        slug: "formulasi-semisolid-emulsi-gel",
        title: "Formulasi Gel, Krim & Emulsi Cair + Evaluasi Sediaan",
        description:
          "Susun formula sediaan gel/semisolid-cair, hitung persen basis & batch, kerjakan simulasi interaktif tiap langkah produksi (penimbangan, dispersi stirrer, netralisasi TEA & pH meter, pengisian tube, uji daya sebar & homogenitas), serta buat mockup label.",
        difficulty: "intermediate",
        estimatedMinutes: 40,
        simulationType: "formulation",
        simulationPreset: "semisolid-liquid",
        learningObjectives: [
          "Memilih basis gel (Carbopol/HPMC), emulgator (Tween/Span), dan pembawa cair sesuai tipe sediaan.",
          "Menghitung komposisi persentase (% b/b atau % b/v) dan skala batch dalam gram/mL.",
          "Membandingkan dua formulasi dan mengevaluasi organoleptis, homogenitas, pH, daya sebar, dan viskositas."
        ],
        materialsEquipment: [
          "Homogenizer / Ultra-Turrax & hotplate magnetic stirrer",
          "pH meter, viskometer Brookfield, alat uji daya sebar",
          "Tube aluminium/laminasi & botol kaca gelap"
        ],
        procedureSteps: [
          "Pilih jenis sediaan (Gel / Krim M/A / Emulsi Pencahar / Sirup-Suspensi).",
          "Atur jumlah zat aktif, gelling agent / emulgator, humektan, pengawet, dan pembawa hingga 100%.",
          "Jalankan simulasi pemanasan fase minyak-air (70°C) dan homogenisasi.",
          "Evaluasi mutu fisik sediaan serta rancang kemasan tube/botol."
        ],
        safetyNotes:
          "Pastikan kompatibilitas pH pengawet dan basis gel (mis. netralisasi Carbopol dengan TEA pada pH 5,5–7,0).",
        referenceSource: "Modul Praktikum Teknologi Semisolid FFUI (Gel & Emulsi Pencahar)",
        driveFolderUrl: "https://drive.google.com/drive/folders/1_Z1AE_4Ukr00eiPsINRihFNRM_X3_Dhn",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-fitokimia",
    code: "FTK-305",
    slug: "fitokimia",
    name: "Fitokimia",
    shortName: "Fitokimia",
    category: "Biologi & Bahan Alam",
    semesterRecommended: 5,
    description:
      "Alur lengkap isolasi senyawa bahan alam mulai dari penyiapan simplisia, ekstraksi (maserasi, perkolasi, sokletasi, refluks), pemekatan rotavapor, fraksinasi cair-cair, hingga identifikasi bercak KLT (nilai Rf).",
    iconName: "Leaf",
    driveFolderId: "1REHzRVL5iwOTwOosxs0c7d-eZTdhEtqk",
    driveFolderUrl: "https://drive.google.com/drive/folders/1REHzRVL5iwOTwOosxs0c7d-eZTdhEtqk",
    isPublished: true,
    modules: [
      {
        id: "mod-fitokimia-1",
        courseId: "course-fitokimia",
        slug: "ekstraksi-fraksinasi-klt-fitokimia",
        title: "Simulasi Alur Kerja Fitokimia 11 Tahap (Preparasi, Ekstraksi, Fraksinasi & KLT)",
        description:
          "Pelajari detail ilmiah dan operasikan simulasi interaktif di setiap tahap dari 11 alur kerja fitokimia: determinasi, sortasi, pengeringan, penyerbukan, ekstraksi, filtrasi, pemulihan pelarut, rotavapor, corong pisah, kolom kromatografi, hingga KLT.",
        difficulty: "intermediate",
        estimatedMinutes: 45,
        simulationType: "phytochemistry",
        simulationPreset: "extraction-tlc",
        learningObjectives: [
          "Memilih metode ekstraksi (maserasi, perkolasi, refluks, sokletasi) sesuai stabilitas termal metabolit sekunder.",
          "Memahami prinsip pemisahan fraksinasi berdasarkan gradien polaritas pelarut (n-heksana → etil asetat → air).",
          "Menghitung persentase rendemen ekstrak (%) dan nilai Retardation factor (Rf) pada kromatografi lapis tipis."
        ],
        materialsEquipment: [
          "Bejana maserasi / Alat Soklet / Labu refluks & kondensor",
          "Rotary vacuum evaporator & corong pisah",
          "Plat KLT Silika Gel 60 F254, chamber pengembang, lampu UV 254/366 nm"
        ],
        procedureSteps: [
          "Pilih simplisia tanaman dan atur bobot serbuk simplisia kering serta metode ekstraksi.",
          "Pilih pelarut pengekstraksi, durasi, dan suhu operasi sesuai metode.",
          "Lakukan filtrasi dan pemekatan pada rotavapor untuk memperoleh bobot ekstrak kental serta nilai rendemen.",
          "Lanjutkan ke fraksinasi cair-cair dan elusi plat KLT untuk menghitung nilai Rf bercak di bawah sinar UV."
        ],
        safetyNotes:
          "Pelarut n-heksana dan etil asetat bersifat mudah terbakar; proses evaporasi vakum dan elusi KLT di laboratorium nyata harus dilakukan di dalam lemari asam.",
        referenceSource: "Farmakope Herbal Indonesia & Laporan Praktikum Fitokimia FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1REHzRVL5iwOTwOosxs0c7d-eZTdhEtqk",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-farset2",
    code: "FRS-306",
    slug: "farmasetika-2",
    name: "Farmasetika 2",
    shortName: "Farset 2",
    category: "Farmakologi & Klinis",
    semesterRecommended: 6,
    description:
      "Skrining resep lanjutan, verifikasi dosis kompleks, deteksi interaksi obat & inkompatibilitas farmasetik, simulasi peracikan resep polifarmasi, serta Pelayanan Informasi Obat (PIO) & konseling pasien.",
    iconName: "Stethoscope",
    driveFolderId: "1ufHQURHDdV8s5b2RjLXDfmRRkAiQww0d",
    driveFolderUrl: "https://drive.google.com/drive/folders/1ufHQURHDdV8s5b2RjLXDfmRRkAiQww0d",
    isPublished: true,
    modules: [
      {
        id: "mod-farset2-1",
        courseId: "course-farset2",
        slug: "skrining-resep-lanjut-dan-pio",
        title: "Skrining Resep Lanjut, Interaksi Obat & Simulasi PIO",
        description:
          "Analisis kasus resep polifarmasi (Resep 1–7), temukan potensi DRP/interaksi obat, lakukan klarifikasi resep, dan simulasikan konseling Pelayanan Informasi Obat (PIO) berbasis rubrik.",
        difficulty: "advanced",
        estimatedMinutes: 45,
        simulationType: "prescription",
        simulationPreset: "farset-2-pio",
        learningObjectives: [
          "Melakukan pengkajian resep lengkap (administratif, farmasetis, dan klinis) sesuai standar pelayanan kefarmasian.",
          "Mengidentifikasi potensi interaksi obat dan ketidaksesuaian dosis pada resep kasus.",
          "Melakukan simulasi Pelayanan Informasi Obat (PIO) dengan menggali kebutuhan pasien, memilih referensi valid, dan memberi edukasi terstruktur."
        ],
        materialsEquipment: [
          "Resep kasus Farmasetika 2 & Lembar Klarifikasi Resep",
          "Referensi pustaka obat (PIONAS BPOM, MIMS/ISO, DIH/Lexicomp)",
          "Rubrik penilaian komunikasi & konseling PIO (Three Prime Questions)"
        ],
        procedureSteps: [
          "Tinjau resep kasus Farmasetika 2 dan identifikasi masalah klinis/farmasetis yang tersembunyi.",
          "Tentukan tindakan klarifikasi kepada penulis resep serta hitung penyesuaian dosis yang benar.",
          "Masuk ke skenario role-play PIO: jawab pertanyaan pasien dengan memilih referensi dan poin edukasi paling tepat.",
          "Tinjau skor rubrik PIO dan simpan hasil ke Personal Lab Canvas."
        ],
        safetyNotes:
          "Skenario kasus pasien adalah simulasi pendidikan farmasi dan tidak menggantikan keputusan klinis apoteker maupun dokter dalam praktik pelayanan kesehatan.",
        referenceSource: "PMK Standar Pelayanan Kefarmasian di Apotek & Modul Prak Farset 2 FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1ufHQURHDdV8s5b2RjLXDfmRRkAiQww0d",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-steril",
    code: "TSS-401",
    slug: "teknologi-sediaan-steril",
    name: "Teknologi Sediaan Steril",
    shortName: "Sediaan Steril",
    category: "Teknologi & Formulasi",
    semesterRecommended: 6,
    description:
      "Praformulasi sediaan parenteral & tetes mata, perhitungan tonisitas (ekivalensi NaCl / penurunan titik beku), pengenalan lingkungan ruang bersih CPOB Kelas A–D, sterilisasi akhir vs filtrasi aseptis, serta evaluasi sediaan steril.",
    iconName: "ShieldCheck",
    driveFolderId: "1hA9pE7jOOd3At0UFiwjU0heAbb2w05CP",
    driveFolderUrl: "https://drive.google.com/drive/folders/1hA9pE7jOOd3At0UFiwjU0heAbb2w05CP",
    isPublished: true,
    modules: [
      {
        id: "mod-steril-1",
        courseId: "course-steril",
        slug: "formulasi-steril-ruang-bersih-cpob",
        title: "Formulasi Parenteral/Ophthalmic, Ruang Bersih CPOB & Evaluasi Steril",
        description:
          "Hitung komposisi & tonisitas injeksi isotonis, pantau ruang bersih CPOB (Kelas A–D), kerjakan simulasi tiap tahap steril (tonisitas NaCl, oven depirogenasi 250°C, filtrasi 0,22 µm + bubble point, filling N2 + crimping, uji kejernihan & kebocoran metilen biru), dan desain kemasan steril.",
        difficulty: "advanced",
        estimatedMinutes: 45,
        simulationType: "formulation",
        simulationPreset: "sterile",
        learningObjectives: [
          "Membedakan persyaratan batas partikel dan aktivitas yang diizinkan pada Ruang Bersih CPOB Kelas A, B, C, dan D.",
          "Menghitung komposisi larutan steril termasuk dapar dan pengisotonis (NaCl) secara kuantitatif.",
          "Menentukan metode sterilisasi yang tepat berdasarkan stabilitas termal zat aktif dan melakukan evaluasi fisika sediaan steril."
        ],
        materialsEquipment: [
          "Laminar Air Flow (LAF) Kelas A dengan latar belakang Kelas B",
          "Autoklaf (121°C, 15 menit) & unit filtrasi membran 0,22 µm",
          "Ampul / Vial kaca tipe I / Botol tetes mata steril",
          "Latar belakang hitam-putih untuk uji kejernihan & partikulat"
        ],
        procedureSteps: [
          "Tentukan kelas ruang bersih CPOB dan alur proses (Sterilisasi Akhir vs Pembuatan Aseptis).",
          "Susun komposisi formula injeksi/tetes mata dan periksa tonisitas larutan.",
          "Jalankan simulasi filtrasi, pengisian ke vial/ampul, dan sterilisasi.",
          "Lakukan evaluasi pH, kejernihan, kebocoran ampul, serta buat desain etiket produk steril."
        ],
        safetyNotes:
          "BATAS KEAMANAN EDUKATIF: Simulasi ini mengajarkan konsep ruang bersih dan formulasi steril secara teoretis; produksi sediaan steril untuk penggunaan manusia hanya sah dilakukan di fasilitas berizin CPOB.",
        referenceSource: "Pedoman CPOB BPOM, Farmakope Indonesia VI & Modul Praktikum Steril FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1hA9pE7jOOd3At0UFiwjU0heAbb2w05CP",
        isDemoContent: false,
        isPublished: true
      }
    ]
  },
  {
    id: "course-asf",
    code: "ASF-402",
    slug: "analisis-sediaan-farmasi",
    name: "Analisis Sediaan Farmasi",
    shortName: "ASF",
    category: "Kimia Analisis Farmasi",
    semesterRecommended: 6,
    description:
      "Penetapan kadar (assay) produk sediaan farmasi jadi (tablet, sirup, kapsul) terhadap rentang persyaratan kadar Farmakope Indonesia VI melalui titrasi langsung, titrasi kembali, dan metode kesetaraan sediaan.",
    iconName: "CheckCircle2",
    driveFolderId: "1zrz_AzytgVhY7dJB1gfQA-AcAbNqWv15",
    driveFolderUrl: "https://drive.google.com/drive/folders/1zrz_AzytgVhY7dJB1gfQA-AcAbNqWv15",
    isPublished: true,
    modules: [
      {
        id: "mod-asf-1",
        courseId: "course-asf",
        slug: "assay-titrasi-sediaan-jadi",
        title: "Simulasi Penetapan Kadar (Assay) Sediaan Farmasi Jadi",
        description:
          "Titrasi penetapan kadar sediaan jadi seperti Tablet Asam Asetilsalisilat 500 mg (titrasi kembali), Tablet Vitamin C 500 mg (iodimetri), dan Tablet Antasida/NaHCO3 terhadap bobot rata-rata tablet.",
        difficulty: "advanced",
        estimatedMinutes: 45,
        simulationType: "titration",
        simulationPreset: "asf-finished-product",
        learningObjectives: [
          "Menghitung kesetaraan bobot serbuk tablet terhadap klaim etiket (mg/tablet) berdasarkan bobot rata-rata 20 tablet.",
          "Melakukan simulasi titrasi langsung maupun titrasi kembali (back titration) pada matriks sediaan jadi.",
          "Menyimpulkan apakah sediaan memenuhi syarat kadar Farmakope Indonesia VI (mis. 90,0%–110,0% dari jumlah yang tertera pada etiket)."
        ],
        materialsEquipment: [
          "20 tablet uji (penentuan bobot rata-rata) & mortir-stamper",
          "Buret 50 mL, labu Erlenmeyer 250 mL, pipet volume",
          "Titran standar & indikator sesuai monografi sediaan"
        ],
        procedureSteps: [
          "Pilih produk sediaan farmasi jadi (Tablet Asetosal, Tablet Vitamin C, atau Tablet Natrium Bikarbonat).",
          "Atur bobot serbuk sampel yang ditimbang, konsentrasi titran, dan pelarut/reagen pembantu.",
          "Lakukan titrasi virtual hingga titik akhir tercapai dan catat volume titran terpakai.",
          "Tinjau perhitungan langkah demi langkah dari mg zat terukur → % terhadap klaim etiket dan simpulkan kelulusan."
        ],
        safetyNotes:
          "Perhitungan kadar sediaan jadi memperhitungkan bobot rata-rata tablet dan faktor pengenceran/titrasi kembali; pastikan seluruh satuan konsisten.",
        referenceSource: "Farmakope Indonesia VI & Repository Laporan Praktikum ASF FFUI",
        driveFolderUrl: "https://drive.google.com/drive/folders/1zrz_AzytgVhY7dJB1gfQA-AcAbNqWv15",
        isDemoContent: false,
        isPublished: true
      }
    ]
  }
];
