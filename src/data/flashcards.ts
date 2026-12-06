import { FlashcardItem } from "@/lib/types";

export const INITIAL_FLASHCARDS: FlashcardItem[] = [
  // Analisis Farmasi Dasar
  {
    id: "fc-afd-1",
    courseId: "course-afd",
    moduleId: "mod-afd-1",
    category: "Analisis Farmasi Dasar",
    frontTitle: "Meniskus Bawah vs Meniskus Atas",
    frontSubtitle: "Pembacaan Skala Labu Ukur & Buret",
    backContent:
      "Untuk larutan jernih tak berwarna (seperti NaOH, HCl, akuades), pembacaan tepat dilakukan pada bagian bawah lengkungan cekung (meniskus bawah) sejajar mata. Untuk larutan berwarna gelap pekat (seperti KMnO4 atau I2 0,1 N), digunakan pembacaan meniskus atas.",
    diagnosticNotes: "Kesalahan paralaks terjadi jika mata tidak sejajar dengan garis tanda batas.",
    tags: ["AFD", "Alat Gelas", "Volumetri"],
  },
  {
    id: "fc-afd-2",
    courseId: "course-afd",
    moduleId: "mod-afd-1",
    category: "Analisis Farmasi Dasar",
    frontTitle: "Penimbangan Saksama (FI VI)",
    frontSubtitle: "Ketentuan Umum Farmakope Indonesia",
    backContent:
      "Pernyataan 'timbang saksama' berarti deviasi penimbangan tidak boleh lebih dari 0,1% dari jumlah yang ditimbang. Misalnya, menimbang saksama 50 mg zat mensyaratkan ketelitian hingga 0,05 mg.",
    diagnosticNotes: "Gunakan neraca analitik 4 desimal (0,1 mg) atau mikrobalans sesuai bobot target.",
    tags: ["AFD", "Neraca Analitik", "FI VI"],
  },
  {
    id: "fc-afd-3",
    courseId: "course-afd",
    moduleId: "mod-afd-1",
    category: "Analisis Farmasi Dasar",
    frontTitle: "Baku Primer vs Baku Sekunder",
    frontSubtitle: "Pembakuan Larutan Volumetri",
    backContent:
      "Baku primer memiliki kemurnian sangat tinggi (≥99,9%), stabil, tidak higroskopis, dan BM besar (mis. Kalium Biftalat, Na2CO3 anhidrat, Asam Oksalat). Baku sekunder (mis. NaOH, HCl) bersifat higroskopis/mudah menguap sehingga harus dibakukan terhadap baku primer.",
    diagnosticNotes: "NaOH menyerap CO2 dan H2O dari udara sehingga konsentrasinya tidak tetap.",
    tags: ["AFD", "ABBF", "Titrasi"],
  },
  // Farmakognosi
  {
    id: "fc-fkg-1",
    courseId: "course-farkog",
    moduleId: "mod-farkog-1",
    category: "Farmakognosi — Simplisia & Fragmen",
    frontTitle: "Psidii Folium (Daun Jambu Biji)",
    frontSubtitle: "Psidium guajava L. — Suku Myrtaceae",
    backContent:
      "Fragmen pengenal mikroskopik utama: (1) Rambut penutup (trikoma) uniseluler berdinding tebal berbentuk panjang/runcing, (2) Stomata tipe anomositik pada epidermis bawah, (3) Kristal kalsium oksalat bentuk roset & prisma, (4) Kelenjar minyak lisigen besar.",
    diagnosticNotes: "Pemerian serbuk: warna hijau keabu-abuan, bau khas aromatik, rasa kelat (tanin).",
    tags: ["Farmakognosi", "Folium", "Mikroskopik"],
  },
  {
    id: "fc-fkg-2",
    courseId: "course-farkog",
    moduleId: "mod-farkog-1",
    category: "Farmakognosi — Simplisia & Fragmen",
    frontTitle: "Curcumae Xanthorrhizae Rhizoma",
    frontSubtitle: "Temulawak — Suku Zingiberaceae",
    backContent:
      "Fragmen diagnostik: (1) Butir amilum khas berbentuk oval/lonjong dengan hilus eksentrik di ujung sempit dan lamela konsentris jelas, (2) Rambut penutup bersel tunggal agak bengkok, (3) Sel parenkim berisi kurkuminoid kuning jingga dan sel minyak.",
    diagnosticNotes: "Serbuk berwarna kuning kecokelatan dengan aroma khas kurkumin dan minyak atsiri.",
    tags: ["Farmakognosi", "Rhizoma", "Amilum"],
  },
  {
    id: "fc-fkg-3",
    courseId: "course-farkog",
    moduleId: "mod-farkog-1",
    category: "Farmakognosi — Simplisia & Fragmen",
    frontTitle: "Cinnamomi Cortex (Kulit Kayu Manis)",
    frontSubtitle: "Cinnamomum burmannii / zeylanicum — Lauraceae",
    backContent:
      "Fragmen pengenal khas: (1) Sel batu (sklereida) berkelompok dengan penebalan dinding berbentuk U (tapal kuda), (2) Serabut sklerenkim berdinding tebal dan lumen sempit, (3) Sel minyak/lendir, dan (4) Kristal kalsium oksalat bentuk jarum halus (rafida).",
    diagnosticNotes: "Penebalan huruf U pada sel batu membedakannya dari simplisia korteks lain.",
    tags: ["Farmakognosi", "Cortex", "Sel Batu"],
  },
  {
    id: "fc-fkg-4",
    courseId: "course-farkog",
    moduleId: "mod-farkog-1",
    category: "Farmakognosi — Simplisia & Fragmen",
    frontTitle: "Amylum Manihot (Pati Singkong)",
    frontSubtitle: "Manihot utilissima Pohl — Euphorbiaceae",
    backContent:
      "Butiran tunggal atau berkelompok (diadelph/triadelph), berbentuk bulat agak terpotong di satu sisi (seperti topi/helm/ketel), ukuran 5–35 µm, hilus di tengah berbentuk titik atau celah bercabang (Y/bintang), dan bereaksi biru-ungu dengan larutan Iodin.",
    diagnosticNotes: "Bandingkan dengan Amylum Solani (kentang) yang besar lonjong dengan hilus di ujung.",
    tags: ["Farmakognosi", "Amylum", "Iodin"],
  },
  // Anfiskim
  {
    id: "fc-afk-1",
    courseId: "course-anfiskim",
    moduleId: "mod-anfiskim-hplc",
    category: "Analisis Fisikokimia",
    frontTitle: "Resolusi Kromatografi (Rs)",
    frontSubtitle: "Kesesuaian Sistem KCKT & GC",
    backContent:
      "Resolusi mengukur derajat pemisahan dua puncak berdekatan: Rs = 2·(tR2 − tR1) / (W1 + W2) atau menggunakan lebar setengah tinggi: Rs = 1,18·(tR2 − tR1) / (W0,5(1) + W0,5(2)). Syarat penerimaan umum kompendial: Rs ≥ 1,5 (pemisahan baseline sempurna).",
    diagnosticNotes: "Jika Rs < 1,5, ubah komposisi fase gerak (mis. kurangi porsi pelarut organik) atau laju alir.",
    tags: ["Anfiskim", "KCKT", "Kromatogram"],
  },
  {
    id: "fc-afk-2",
    courseId: "course-anfiskim",
    moduleId: "mod-anfiskim-uvvis",
    category: "Analisis Fisikokimia",
    frontTitle: "Bilangan Gelombang Khas FTIR",
    frontSubtitle: "Identifikasi Gugus Fungsi",
    backContent:
      "• O–H alkohol/fenol (lebar): 3200–3600 cm⁻¹\n• C–H alifatik: 2850–2960 cm⁻¹\n• C=O karbonil (tajam kuat): 1680–1750 cm⁻¹\n• C=C aromatik: 1450–1600 cm⁻¹\n• Daerah sidik jari (fingerprint): 400–1500 cm⁻¹.",
    diagnosticNotes: "Parasetamol memiliki puncak O–H fenol (~3320 cm⁻¹), N–H amida, dan C=O amida (~1650 cm⁻¹).",
    tags: ["Anfiskim", "FTIR", "Spektroskopi"],
  },
  // Farmasetika 1 & 2
  {
    id: "fc-frs-1",
    courseId: "course-farset1",
    moduleId: "mod-farset1-1",
    category: "Farmasetika & Resep",
    frontTitle: "d.t.d. (da tales doses) dalam Resep",
    frontSubtitle: "Perhitungan Penimbangan Serbuk Bagi",
    backContent:
      "Jika resep mencantumkan 'm.f. pulv. d.t.d. No. X', maka jumlah bahan yang tertulis adalah takaran UNTUK SETIAP BUNGKUS, sehingga penimbangan total dikalikan 10. Tanpa 'd.t.d.', jumlah tertulis sudah untuk 10 bungkus sekaligus.",
    diagnosticNotes: "Kesalahan membaca d.t.d. berakibat overdosis atau sub-terapi 10× lipat.",
    tags: ["Farmasetika 1", "Resep", "Peracikan"],
  },
  {
    id: "fc-frs-2",
    courseId: "course-farset2",
    moduleId: "mod-farset2-1",
    category: "Farmasetika & Resep",
    frontTitle: "Three Prime Questions (PIO)",
    frontSubtitle: "Konseling Pasien di Apotek",
    backContent:
      "1. Apa yang dijelaskan dokter tentang obat Anda?\n2. Bagaimana penjelasan dokter tentang cara pakai obat ini?\n3. Apa yang diharapkan dokter setelah Anda meminum obat ini?\nMetode ini menggali pemahaman awal pasien sebelum apoteker mengisi kesenjangan informasi.",
    diagnosticNotes: "Gunakan bahasa awam yang empatik, cek kepatuhan, dan jelaskan cara penyimpanan.",
    tags: ["Farmasetika 2", "PIO", "Konseling"],
  },
  // Steril
  {
    id: "fc-str-1",
    courseId: "course-steril",
    moduleId: "mod-steril-1",
    category: "Teknologi Sediaan Steril",
    frontTitle: "Kelas Ruang Bersih CPOB (A, B, C, D)",
    frontSubtitle: "Klasifikasi Kebersihan Fasilitas Steril",
    backContent:
      "• Kelas A: Zona kritis (LAF 0,36–0,54 m/s), maks 3.520 partikel ≥0,5 µm/m³ (operasional & non-operasional).\n• Kelas B: Latar belakang Kelas A untuk pengisian aseptis.\n• Kelas C: Pembuatan larutan sebelum filtrasi/sterilisasi.\n• Kelas D: Pencucian komponen & persiapan awal.",
    diagnosticNotes: "Sterilisasi akhir umumnya disiapkan di Kelas C (atau D dengan penilaian risiko), pengisian aseptis di Kelas A berlatar Kelas B.",
    tags: ["Sediaan Steril", "CPOB", "Cleanroom"],
  },
];
