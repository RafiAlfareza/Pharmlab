export type FarfisPracticumId =
  | "kelarutan"
  | "emulsifikasi"
  | "mikromeritik"
  | "rheologi"
  | "stabilitas"
  | "tegangan_permukaan"
  | "disolusi";

export interface FarfisPracticumSpec {
  id: FarfisPracticumId;
  number: number;
  shortLabel: string;
  title: string;
  instrumentName: string;
  objective: string;
  calibrationSteps: string[];
  operatingSteps: string[];
  commonErrors: string[];
}

export const FARFIS_PRACTICUMS: FarfisPracticumSpec[] = [
  {
    id: "kelarutan",
    number: 1,
    shortLabel: "1. Kelarutan",
    title: "Praktikum 1 — Uji Kelarutan & Pengaruh Kosolven (Waterbath Shaker)",
    instrumentName: "Thermostatic Waterbath Orbital Shaker + Buret/Spektrofotometer UV-Vis",
    objective:
      "Menentukan kelarutan jenuh zat sukar larut (Asam Salisilat) dan mengoperasikan pengocok waterbath termostatik untuk mengamati kenaikan kelarutan oleh pelarut campur (kosolven etanol/propilen glikol).",
    calibrationSteps: [
      "Isi bak waterbath dengan aquadest hingga seluruh leher erlenmeyer sampel terendam stabil.",
      "Setel suhu termostat (mis. 25°C atau 37°C) lalu verifikasi kesesuaian suhu air memakai termometer terkalibrasi.",
      "Kunci klem penjepit labu erlenmeyer bertutup rapat di atas baki pengocok (shaker).",
    ],
    operatingSteps: [
      "Timbang zat aktif berlebih (di atas batas jenuhnya) dan masukkan ke seri erlenmeyer berisi rasio kosolven 0%–50%.",
      "Nyalakan shaker waterbath pada kecepatan 120–150 rpm hingga tercapai kesetimbangan jenuh (endapan sisa tetap terlihat).",
      "Matikan shaker dan diamkan 15 menit agar partikel berlebih mengendap sempurna di suhu konstan.",
      "Pipet beningan melalui kapas/kertas saring berujung pipet, buang beberapa tetes filtrat pertama, lalu tentukan kadar terlarut dengan titrasi NaOH atau spektrofotometer.",
    ],
    commonErrors: [
      "Menyaring sampel pada suhu ruangan saat percobaan dilakukan di 40°C → terjadi rekristalisasi di kertas saring sehingga hasil kelarutan palsu lebih rendah.",
      "Memasukkan zat kurang dari jumlah jenuhnya sehingga sistem masih tak jenuh.",
    ],
  },
  {
    id: "emulsifikasi",
    number: 2,
    shortLabel: "2. Emulsifikasi",
    title: "Praktikum 2 — Pembuatan Emulsi, HLB & Uji Tipe Emulsi (Homogenizer)",
    instrumentName: "Rotor-Stator Homogenizer (Ultra-Turrax) & Konduktometer Uji Tipe Emulsi",
    objective:
      "Mengoperasikan homogenizer kecepatan tinggi untuk mendispersikan fase minyak–air menggunakan kombinasi surfaktan Tween 80/Span 80 sesuai nilai HLB butuh, serta menentukan tipe emulsi (M/A vs A/M).",
    calibrationSteps: [
      "Pastikan kepala rotor-stator terpasang erat pada poros motor dan direndam setidaknya 2/3 bagian ke dalam cairan untuk mencegah percikan udara/buih.",
      "Hitung komposisi % Tween 80 (HLB 15,0) dan % Span 80 (HLB 4,3) agar sesuai HLB butuh fase minyak.",
      "Kalibrasi elektroda konduktometer dengan larutan standar KCl sebelum mengukur hantaran listrik emulsi.",
    ],
    operatingSteps: [
      "Panaskan fase minyak (+ Span 80) dan fase air (+ Tween 80) terpisah pada suhu ±70°C di penangas air.",
      "Tuang perlahan fase internal ke fase eksternal di bawah pengadukan awal lalu jalankan Homogenizer bertahap (3.000 → 7.000 rpm).",
      "Amati ukuran tetesan terdispersi serta pemisahan tinggi lapisan (Indeks Creaming) di gelas ukur selama penyimpanan.",
      "Lakukan uji penentuan tipe emulsi dengan mencelupkan elektroda Konduktometer dan meneteskan pewarna Metilen Biru (larut air).",
    ],
    commonErrors: [
      "Mengangkat ujung rotor-stator terlalu dekat permukaan cairan sehingga terbentuk busa masif dan oksidasi fase minyak.",
      "Nilai HLB campuran surfaktan jauh meleset dari HLB butuh minyak → memicu creaming cepat, koalesens, atau breaking.",
    ],
  },
  {
    id: "mikromeritik",
    number: 3,
    shortLabel: "3. Mikromeritik",
    title: "Praktikum 3 — Uji Ukuran Partikel & Sifat Alir Serbuk (Sieve Shaker & Tapped Density)",
    instrumentName: "Tapped Density Tester (Jolting Volumeter), Corong Sudut Diam & Sieve Shaker",
    objective:
      "Mengoperasikan rangkaian alat uji mikromeritik: pengayakan bertingkat untuk distribusi ukuran partikel, corong uji sudut diam, serta alat ketuk mekanis untuk menentukan Indeks Kompresibilitas Carr & Rasio Hausner.",
    calibrationSteps: [
      "Susun ayakan bertingkat bersih secara berurutan dari atas (Mesh kecil/kasar) ke bawah (Mesh besar/halus) hingga pan penampung.",
      "Letakkan kertas grafik milimeter tepat di bawah lubang corong uji sudut diam pada ketinggian ujung corong standar (2–4 cm).",
      "Bersihkan gelas ukur 100 mL pada dudukan Tapped Density Tester dan atur jumlah ketukan standar (mis. 100× atau 500×).",
    ],
    operatingSteps: [
      "Timbang saksama massa serbuk/granul, tuang perlahan ke gelas ukur tanpa diketuk untuk membaca Volume Ruah (V0).",
      "Pasang gelas ukur ke penjepit Tapped Density Tester lalu jalankan motor pengetuk mekanis hingga volume konstan (Vt).",
      "Untuk Sudut Diam (α): tutup lubang bawah corong dengan pelat datar, isi serbuk rata, lalu buka katup dan ukur tinggi kerucut (h) serta diameter sebaran (d).",
      "Untuk Sieve Shaker: getarkan tumpukan ayakan selama 10 menit pada amplitudo tetap, lalu timbang fraksi serbuk tertahan di tiap mesh.",
    ],
    commonErrors: [
      "Mengetuk-ngetukkan gelas ukur saat menuang sampel awal sehingga nilai Bulk Density (V0) bias terlalu tinggi.",
      "Mengukur puncak kerucut sudut diam sambil menekan ujung penggaris ke serbuk sehingga nilai h terukur lebih rendah.",
    ],
  },
  {
    id: "rheologi",
    number: 4,
    shortLabel: "4. Rheologi",
    title: "Praktikum 4 — Pengukuran Viskositas Multi-Titik (Viskometer Brookfield)",
    instrumentName: "Viskometer Rotasi Brookfield Multi-Speed (Spindel S61–S64)",
    objective:
      "Mengoperasikan Viskometer Brookfield secara bertahap pada berbagai kecepatan rotasi (rpm naik dan turun) guna mengklasifikasikan sifat aliran Newtonian, Pseudoplastik/Tiksotropik, atau Dilatan.",
    calibrationSteps: [
      "Atur keempat kaki pengatur ketinggian alat hingga gelembung waterpass di bagian atas kepala Brookfield tepat di tengah lingkaran.",
      "Lakukan auto-zero tanpa spindel terpasang sebelum mencelupkan spindel ke sampel.",
      "Pilih nomor spindel sesuai perkiraan kekentalan cairan (S61 besar untuk encer; S64 kecil untuk gel/pasta kental) agar % torsi terbaca di rentang 10%–100%.",
    ],
    operatingSteps: [
      "Pasang pelindung spindel (guard leg), miringkan sedikit saat memasukkan spindel agar tidak menjebak gelembung udara di bawah piringan spindel, lalu pasang ke poros ulir kiri.",
      "Turunkan tiang penyangga hingga permukaan sampel tepat menyentuh garis batas rendaman (immersion groove) di batang spindel.",
      "Nyalakan motor mulai dari rpm terendah ke tertinggi (6 → 12 → 30 → 60 rpm) dan catat % torsi serta Viskositas (cP) saat pembacaan stabil.",
      "Lakukan pembacaan berurutan turun (60 → 30 → 12 → 6 rpm) untuk mendeteksi adanya lup histeresis aliran tiksotropik.",
    ],
    commonErrors: [
      "Mencatat nilai viskositas ketika angka % torsi di bawah 10% (ketelitian instrumen sangat buruk) atau > 100% (overload).",
      "Memutar ulir spindel ke arah yang salah (ulir kiri) sehingga merusak pegas torsi halus di dalam kepala Brookfield.",
    ],
  },
  {
    id: "stabilitas",
    number: 5,
    shortLabel: "5. Stabilitas & Kinetika",
    title: "Praktikum 5 — Uji Stabilitas Dipercepat & Kinetika Reaksi (Climatic/Waterbath Chamber)",
    instrumentName: "Climatic Chamber / Multi-Temperature Waterbath + Kuvet Spektrofotometer",
    objective:
      "Menggunakan waterbath penguji suhu dipercepat (40°C, 50°C, 60°C) untuk memantau laju penguraian sediaan (mis. hidrolisis asetosal), menentukan orde reaksi (Orde 0 vs Orde 1), serta memprediksi umur simpan (t90) pada 25°C lewat plot Arrhenius.",
    calibrationSteps: [
      "Kalibrasi tiap unit waterbath/climatic chamber pada 3 suhu uji berbeda (40°C, 50°C, 60°C) minimal 30 menit sebelum memasukkan botol sampel.",
      "Siapkan wadah kaca tertutup rapat serta bak es pendingin (ice bath) untuk menghentikan reaksi hidrolisis segera saat cuplikan diambil.",
    ],
    operatingSteps: [
      "Ambil sampel pada t = 0 sebagai konsentrasi awal (C0), lalu inkubasi seri vial sampel pada suhu uji.",
      "Pada interval waktu terjadwal (15, 30, 60, 90, 120 menit), ambil alikuot lalu dinginkan cepat ke ice bath sebelum mengukur kadar zat tersisa.",
      "Bandingkan linearitas R² grafik konsentrasi vs waktu (Orde 0) dan ln C vs waktu (Orde 1) untuk memilih orde reaksi terbaik.",
      "Gunakan konstanta laju k pada 3 suhu tersebut untuk mengekstrapolasi nilai k25°C (Persamaan Arrhenius) dan menghitung umur simpan t90 = 0,105 / k25.",
    ],
    commonErrors: [
      "Tidak langsung mendinginkan sampel pasca-sampling sehingga degradasi tetap berjalan sebelum dianalisis.",
      "Menentukan umur simpan t90 memakai asumsi Orde 0 ketika kurva hidrolisis jelas mengikuti Orde 1 (R² Orde 1 lebih mendekati 1,0).",
    ],
  },
  {
    id: "tegangan_permukaan",
    number: 6,
    shortLabel: "6. Tegangan Permukaan",
    title: "Praktikum 6 — Pengukuran Tegangan Permukaan & CMC (Tensiometer Cincin Du Noüy)",
    instrumentName: "Tensiometer Cincin Du Noüy (Cincin Platinum-Iridium Pt-Ir)",
    objective:
      "Mengoperasikan Tensiometer Du Noüy secara presisi — membersihkan cincin Pt-Ir, menyetel nol neraca torsi, memutar dial torsi hingga film cairan putus — serta menentukan titik Critical Micelle Concentration (CMC) surfaktan Tween 80.",
    calibrationSteps: [
      "Bersihkan cincin Platinum-Iridium (Pt-Ir) dengan membilas aseton/etanol lalu memijarkannya sebentar di api bunsen/spiritus guna menghilangkan seluruh residu lemak/surfaktan.",
      "Letakkan wadah sampel bersih di panggung, atur jarum penunjuk lengan neraca agar tepat sejajar garis indeks nol sebelum pembacaan.",
      "Lakukan pembacaan kontrol aquadest murni terlebih dulu (harus mendekati 72,8 dyne/cm pada 20–25°C) untuk memverifikasi faktor koreksi cincin.",
    ],
    operatingSteps: [
      "Tuang larutan seri konsentrasi surfaktan (mulai dari terencer 0,00% hingga 0,20%) ke cawan ukur yang bersih bebas kontaminan.",
      "Naikkan panggung sampel perlahan hingga cincin Pt-Ir tercelup rata tepat 2–3 mm di bawah meniskus permukaan cairan.",
      "Putar tombol skala dial torsi secara perlahan searah kenaikan angka sambil menurunkan sedikit panggung agar lengan tetap horizontal hingga film cairan TEPAT PUTUS.",
      "Catat angka dyne/cm (setara mN/m) saat film putus, plot terhadap konsentrasi surfaktan, dan tandai titik belok sebagai konsentrasi CMC.",
    ],
    commonErrors: [
      "Mengukur dari konsentrasi pekat ke encer tanpa membakar/membersihkan cincin Pt-Ir → sisa surfaktan menempel di cincin membuat pembacaan air berikutnya turun drastis.",
      "Menyentuh cincin dengan jari tangan (kontaminasi minyak kulit) atau membengkokkan lingkaran cincin Pt-Ir.",
    ],
  },
  {
    id: "disolusi",
    number: 7,
    shortLabel: "7. Uji Disolusi",
    title: "Praktikum 7 — Uji Laju Disolusi Sediaan Padat (Dissolution Tester USP I / II)",
    instrumentName: "Dissolution Tester 6-Vessel (USP Tipe I Basket & Tipe II Paddle) + Spuit Filter 0,45 µm",
    objective:
      "Mengoperasikan alat uji disolusi Farmakope Indonesia/USP secara lengkap: verifikasi jarak dayung/keranjang, pengendalian suhu media 37 ± 0,5°C, kecepatan pengadukan, teknik sampling alikuot + penggantian media, serta verifikasi kriteria penerimaan Q+5%.",
    calibrationSteps: [
      "Isi 6 bejana disolusi dengan 900 mL media (mis. HCl 0,1 N atau Dapar Fosfat pH 6,8) yang telah diawaudarakan (degassing).",
      "Nyalakan heater waterbath hingga termometer pada bejana membaca stabil 37,0 ± 0,5°C.",
      "Periksa posisi batang pengaduk tepat di sumbu vertikal (goyangan/wobble ≤ 1 mm) dan atur jarak dasar dayung/keranjang tepat 25 ± 2 mm dari dasar labu.",
    ],
    operatingSteps: [
      "Masukkan 1 tablet/kapsul ke tiap bejana (untuk Tipe II pastikan tablet langsung tenggelam di dasar; untuk Tipe I masukkan ke keranjang kering).",
      "Turunkan penggerak ke posisi kerja, atur kecepatan sesuai monografi (50–100 rpm), dan mulai stopwatch bersamaan.",
      "Pada tiap titik waktu (5, 10, 15, 30, 45, 60 menit), ambil alikuot memakai spuit pada zona tengah (antara permukaan media & atas daun dayung, ≥ 1 cm dari dinding) lewat filter 0,45 µm.",
      "Segera ganti volume media yang terambil dengan media baru bersuhu 37°C agar volume total (900 mL) tetap konstan, lalu ukur % terdisolusi.",
    ],
    commonErrors: [
      "Media tidak di-degassing sebelumnya → gelembung gas menempel di permukaan tablet atau daun dayung sehingga memperlambat disolusi.",
      "Lupa mengganti volume media 37°C setiap kali sampling atau tidak memasang filter membran 0,45 µm saat menyaring cuplikan.",
    ],
  },
];
