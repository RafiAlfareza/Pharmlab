export type AnimalSpeciesModel = "rat" | "mouse";
export type AnimalViewAngle = "lateral" | "anterior" | "posterior" | "closeup";
export type RouteId =
  | "po"
  | "gavage"
  | "iv"
  | "ip"
  | "im"
  | "sc"
  | "id"
  | "topical"
  | "inhalation";

export type TissueLayerId =
  | "external"
  | "skin_cross_section"
  | "subcutaneous"
  | "skeletal_muscle"
  | "blood_vessels"
  | "peritoneal_cavity"
  | "gi_tract";

export interface RouteAnimationStage {
  stageNumber: number;
  stageCategory:
    | "Persiapan"
    | "Identifikasi Anatomis"
    | "Konsep Administrasi"
    | "Observasi Pasca-Administrasi"
    | "Dokumentasi";
  title: string;
  anatomicalRegionId: string;
  anatomicalLabel: string;
  shortDescription: string;
  scientificExplanation: string;
  safetyConsideration: string;
  progressPercent: number;
}

export interface RouteQuizQuestion {
  id: string;
  category:
    | "Identifikasi Rute"
    | "Struktur Anatomis"
    | "Lapisan Jaringan"
    | "Peralatan"
    | "Farmakokinetik"
    | "Kesejahteraan Hewan"
    | "Kesalahan Prosedural";
  question: string;
  options: { key: string; text: string; isCorrect: boolean }[];
  explanation: string;
}

export interface AnimalRouteSpec {
  id: RouteId;
  shortCode: string;
  name: string;
  indonesianName: string;
  targetCompartment: string;
  targetLayer: TissueLayerId;
  recommendedView: AnimalViewAngle;
  hotspotPos: {
    lateral: { x: number; y: number };
    anterior: { x: number; y: number };
    posterior: { x: number; y: number };
    closeup: { x: number; y: number };
  };
  equipmentConcept: string;
  maxRefVolumeRat: string;
  maxRefVolumeMouse: string;
  pkProfile: {
    ka: number;
    f: number;
    onsetSummary: string;
    bioavailabilityRange: string;
    firstPass: string;
    effectScope: string;
  };
  learningObjectives: string[];
  // 8-Section Learning Panel (A-H)
  learningPanel: {
    definition: string;
    anatomicalLocation: string;
    purpose: string;
    pharmacologicalImplications: {
      absorption: string;
      bioavailability: string;
      onset: string;
      distribution: string;
      firstPassMetabolism: string;
      localVsSystemic: string;
    };
    advantages: string[];
    limitations: string[];
    potentialComplications: string[];
    animalWelfare: string;
    references: string[];
  };
  // 5-stage sequential animation
  animationStages: RouteAnimationStage[];
  // Guided 7-step learning sequence highlights
  guidedSteps: {
    step: number;
    title: string;
    summary: string;
  }[];
  // Error detection case
  commonErrorCase: {
    scenario: string;
    errorDescription: string;
    whyHarmful: string;
    correctPrinciple: string;
  };
  // Route-specific quiz questions
  quizQuestions: RouteQuizQuestion[];
}

export const TISSUE_LAYERS: {
  id: TissueLayerId;
  label: string;
  color: string;
  description: string;
  routesTargeting: RouteId[];
}[] = [
  {
    id: "external",
    label: "Tampilan Anatomi Eksternal",
    color: "#E8EFEA",
    description:
      "Orientasi permukaan tubuh Rattus norvegicus dan Mus musculus serta penanda eksternal untuk identifikasi lokasi administrasi.",
    routesTargeting: ["topical", "po"],
  },
  {
    id: "skin_cross_section",
    label: "Penampang Kulit (Epidermis & Dermis)",
    color: "#F3D9C6",
    description:
      "Lapisan terluar (stratum korneum & epidermis) sebagai sawar rute Topikal/Transdermal, dan lapisan dermis padat kapiler sebagai target rute Intradermal (ID).",
    routesTargeting: ["id", "topical"],
  },
  {
    id: "subcutaneous",
    label: "Jaringan Subkutan (Hipodermis)",
    color: "#FBE9B7",
    description:
      "Jaringan ikat longgar dan lemak di bawah dermis (terutama pada lipatan kulit tengkuk/punggung) dengan vaskularisasi sedang untuk absorpsi bertahap rute Subkutan (SC).",
    routesTargeting: ["sc"],
  },
  {
    id: "skeletal_muscle",
    label: "Otot Rangka (Skeletal Muscle)",
    color: "#E8B4B4",
    description:
      "Massa otot paha belakang (biceps femoris, gluteus, semitendinosus) yang memiliki perfusi darah tinggi sebagai kompartemen rute Intramuskular (IM).",
    routesTargeting: ["im"],
  },
  {
    id: "blood_vessels",
    label: "Pembuluh Darah (Kompartemen Vaskular)",
    color: "#C5D8F0",
    description:
      "Vena lateralis ekor (lateral tail vein) pada tikus/mencit yang mengantarkan senyawa langsung ke sirkulasi sistemik tanpa fase absorpsi (rute IV).",
    routesTargeting: ["iv"],
  },
  {
    id: "peritoneal_cavity",
    label: "Rongga Peritoneum (Peritoneal Cavity)",
    color: "#DCECE2",
    description:
      "Rongga serosa abdomen di antara peritoneum parietal dan viseral dengan luas permukaan kapiler mesenterika besar (target rute IP di kuadran kanan bawah).",
    routesTargeting: ["ip"],
  },
  {
    id: "gi_tract",
    label: "Saluran Pencernaan & Saluran Napas",
    color: "#F2E2CC",
    description:
      "Rongga mulut, esofagus, dan lambung/usus (target rute PO dan Intragastrik/Gavage), serta trakea–alveoli paru untuk rute Inhalasi.",
    routesTargeting: ["po", "gavage", "inhalation"],
  },
];

export const ANIMAL_ROUTES: AnimalRouteSpec[] = [
  {
    id: "po",
    shortCode: "PO",
    name: "Oral Administration (PO)",
    indonesianName: "Pemberian Oral Bebas (Per Oral)",
    targetCompartment: "Rongga Mulut → Saluran Pencernaan (GI)",
    targetLayer: "gi_tract",
    recommendedView: "lateral",
    hotspotPos: {
      lateral: { x: 138, y: 128 },
      anterior: { x: 160, y: 105 },
      posterior: { x: 160, y: 80 },
      closeup: { x: 145, y: 120 },
    },
    equipmentConcept: "Pemberian sukarela melalui pakan/air minum, pipet tetes oral tumpul, atau gel palatable.",
    maxRefVolumeRat: "≤ 5,0 mL/200 g (referensi umum; pakan sukarela non-invasif)",
    maxRefVolumeMouse: "≤ 1,0 mL/20–30 g (referensi umum)",
    pkProfile: {
      ka: 1.0,
      f: 0.65,
      onsetSummary: "Lambat hingga sedang (15–60 menit; bergantung pengosongan lambung)",
      bioavailabilityRange: "5% – <100% (dipengaruhi pH lambung, enzim GI, & first-pass hati)",
      firstPass: "Mengalami metabolisme lintas pertama (First-Pass Metabolism) melalui vena porta hepatika.",
      effectScope: "Sistemik setelah absorpsi mukosa usus halus (atau lokal di lumen GI).",
    },
    learningObjectives: [
      "Membedakan pemberian oral sukarela/bukal-oral dengan gavage intragastrik.",
      "Memahami lintasan anatomi rongga mulut → faring → esofagus → lambung → usus halus.",
      "Menjelaskan pengaruh metabolisme lintas pertama dan isi lambung terhadap bioavailabilitas PO.",
    ],
    learningPanel: {
      definition:
        "Administrasi Per Oral (PO) adalah penghantaran zat uji melalui rongga mulut untuk ditelan secara alami menuju saluran gastrointestinal (lambung dan usus halus). Dalam prinsip 3Rs (Refinement), pemberian oral sukarela lewat air minum, pakan, atau pasta palatable lebih diutamakan apabila dosis tidak menuntut ketepatan detik-ke-detik.",
      anatomicalLocation:
        "Zat masuk melalui rongga mulut (cavum oris), melewati orofaring di belakang lidah (menghindari pembukaan trakea/laring oleh epiglotis), turun sepanjang esofagus menuju lambung dan diserap terutama di epitel vili usus halus.",
      purpose:
        "Memodelkan rute obat oral klinis manusia secara realistis, terutama untuk studi farmakologi kronis, toksikologi jangka panjang, dan uji formulasi sediaan oral.",
      pharmacologicalImplications: {
        absorption: "Berlangsung bertahap di saluran cerna, terutama di duodenum/jejunum yang memiliki luas permukaan mikrovili besar.",
        bioavailability: "Bervariasi (5% hingga <100%) karena kelarutan, stabilitas asam lambung, degradasi enzim, dan efflux transporter (P-gp).",
        onset: "Relatif lebih lambat dibanding rute parenteral (pada uji praktis diazepam mencit/tikus FFUI tercatat ~10–63 menit).",
        distribution: "Setelah menembus enterosit, obat masuk sirkulasi porta menuju hati sebelum terdistribusi sistemik.",
        firstPassMetabolism: "Tinggi untuk obat yang dimetabolisme ekstensif oleh CYP450 hati maupun dinding usus.",
        localVsSystemic: "Umumnya sistemik; namun dapat bekerja lokal di lumen GI untuk antasida atau antelmintik.",
      },
      advantages: [
        "Non-invasif atau minimal stres jika diberikan lewat pakan/minum sukarela (mendukung Refinement 3Rs).",
        "Sesuai dengan rute penggunaan mayoritas sediaan obat manusia.",
        "Tidak memerlukan sterilitas tingkat parenteral.",
      ],
      limitations: [
        "Ketepatan waktu dan jumlah dosis sulit dikontrol pada pemberian melalui air minum/pakan ad libitum.",
        "Onset lambat dan variabilitas antarindividu tinggi akibat perbedaan isi lambung.",
      ],
      potentialComplications: [
        "Aspirasi cairan ke saluran napas bila cairan diberikan terlalu cepat ke rongga mulut.",
        "Penolakan pakan/minum bila rasa zat uji pahit (palatabilitas buruk).",
      ],
      animalWelfare:
        "Terapkan prinsip Refinement dengan melatih hewan mengonsumsi pembawa manis/gel atau menggunakan pipet tumpul secara perlahan tanpa memaksa refleks menelan. Catat konsumsi harian dan tanda dehidrasi.",
      references: [
        "Turner PV et al. (2011). Administration of Substances to Laboratory Animals. J Am Assoc Lab Anim Sci, 50(5): 600–613.",
        "Canadian Council on Animal Care (CCAC). Guidelines on Rats (2022).",
        "Penuntun & Laporan Praktikum Farmakologi Fakultas Farmasi UI (2025).",
      ],
    },
    animationStages: [
      {
        stageNumber: 1,
        stageCategory: "Persiapan",
        title: "Persiapan & Verifikasi Dosis Homogen",
        anatomicalRegionId: "oral_prep",
        anatomicalLabel: "Persiapan Pembawa & Penimbangan Hewan",
        shortDescription: "Timbang bobot badan hewan uji dan pastikan sediaan cair/suspensi tercampur homogen sebelum pengukuran volume sesuai SOP institusi.",
        scientificExplanation: "Ketidakseragaman suspensi menyebabkan variasi kadar zat aktif antarhewan, sebagaimana teramati pada anomali respon uji praklinik.",
        safetyConsideration: "Volume maksimal PO tidak boleh melampaui batas protokol IACUC/SOP institusi yang berlaku.",
        progressPercent: 20,
      },
      {
        stageNumber: 2,
        stageCategory: "Identifikasi Anatomis",
        title: "Identifikasi Rongga Mulut & Refleks Menelan",
        anatomicalRegionId: "oral_cavity",
        anatomicalLabel: "Cavum Oris & Orofaring",
        shortDescription: "Sorot area diastema (celah antara gigi seri dan geraham) dan rongga mulut tempat pembawa diberikan perlahan.",
        scientificExplanation: "Rodensia tidak memiliki refleks muntah (emesis); penghantaran ke bagian samping/belakang lidah memicu refleks menelan alami sambil menutup epiglotis.",
        safetyConsideration: "Jangan memaksa cairan saat hewan bersuara atau berontak untuk mencegah aspirasi.",
        progressPercent: 40,
      },
      {
        stageNumber: 3,
        stageCategory: "Konsep Administrasi",
        title: "Penelanan Alami Menuju Esofagus & Lambung",
        anatomicalRegionId: "esophagus_stomach",
        anatomicalLabel: "Esofagus → Lambung → Usus Halus",
        shortDescription: "Animasi memperlihatkan larutan obat ditelan secara fisiologis melalui esofagus menuju lumen lambung tanpa kanulasi dalam.",
        scientificExplanation: "Obat selanjutnya mengalami disolusi/pengosongan lambung ke usus halus lalu memasuki vena porta hepatika.",
        safetyConsideration: "Kecepatan pemberian harus mengikuti ritme menelan hewan.",
        progressPercent: 65,
      },
      {
        stageNumber: 4,
        stageCategory: "Observasi Pasca-Administrasi",
        title: "Pemantauan Onset & Perilaku",
        anatomicalRegionId: "observation",
        anatomicalLabel: "Kandang Pengamatan",
        shortDescription: "Amati hewan dalam kandang khusus untuk menilai aktivitas motorik, respons taktil, dan tanda ketidaknyamanan.",
        scientificExplanation: "Pengamatan terpisah mencegah bias akibat stres penangkapan saat mengukur waktu onset farmakologis.",
        safetyConsideration: "Segera evaluasi bila tampak dispnea, tersedak, atau cairan keluar dari lubang hidung.",
        progressPercent: 85,
      },
      {
        stageNumber: 5,
        stageCategory: "Dokumentasi",
        title: "Pencatatan Waktu Pemberian & Dosis",
        anatomicalRegionId: "documentation",
        anatomicalLabel: "Log Eksperimen",
        shortDescription: "Catat bobot hewan, volume aktual, waktu pemberian (t=0), dan waktu timbulnya efek pertama.",
        scientificExplanation: "Rekam jejak yang lengkap menjamin reproduksibilitas data dan kepatuhan etik penelitian.",
        safetyConsideration: "Dokumentasikan setiap penyimpangan atau dugaan dosis tidak tertelan penuh.",
        progressPercent: 100,
      },
    ],
    guidedSteps: [
      { step: 1, title: "Pendahuluan", summary: "Memahami definisi administrasi PO sukarela/oral non-gavage dan kapan rute ini dipilih." },
      { step: 2, title: "Pengenalan Anatomi", summary: "Mengidentifikasi rongga mulut, diastema, epiglotis, esofagus, dan lambung pada tikus/mencit." },
      { step: 3, title: "Pengenalan Peralatan", summary: "Mengenal pipet oral tumpul dan pembawa pakan/gel palatable." },
      { step: 4, title: "Penanganan & Kesejahteraan", summary: "Menjaga ketenangan hewan dan menerapkan Refinement untuk meminimalkan stres." },
      { step: 5, title: "Demonstrasi Animasi", summary: "Menjalankan 5 tahap alur animasi dari persiapan hingga dokumentasi." },
      { step: 6, title: "Interpretasi PK", summary: "Menganalisis onset lambat dan dampak First-Pass Metabolism pada kurva plasma." },
      { step: 7, title: "Evaluasi Pemahaman", summary: "Menyelesaikan kuis rute PO dan menyimpan progres ke Personal Lab Canvas." },
    ],
    commonErrorCase: {
      scenario: "Penetesan cairan dalam volume besar sekaligus ke tengah rongga mulut saat kepala hewan menengadah paksa.",
      errorDescription: "Menyebabkan cairan masuk ke laring/trakea (aspirasi pulmoner).",
      whyHarmful: "Dapat memicu batuk, sesak napas akut, pneumonia aspirasi, hingga kematian hewan.",
      correctPrinciple: "Berikan secara perlahan dengan volume kecil atau gunakan pembawa palatable bila tidak memakai metode gavage terlatih.",
    },
    quizQuestions: [
      {
        id: "q-po-1",
        category: "Farmakokinetik",
        question: "Mengapa onset efek diazepam per oral umumnya lebih lambat dibandingkan rute IV maupun IP pada hewan uji?",
        options: [
          { key: "A", text: "Karena obat PO harus melewati pengosongan lambung, absorpsi epitel usus, dan metabolisme lintas pertama di hati.", isCorrect: true },
          { key: "B", text: "Karena obat PO langsung masuk ke pembuluh vena porta tanpa melewati membran biologis.", isCorrect: false },
          { key: "C", text: "Karena tikus tidak memiliki pembuluh darah di saluran cerna.", isCorrect: false },
        ],
        explanation: "Rute enteral oral memerlukan fase disolusi, transit lambung–usus, permeasi enterosit, dan melewati hati (first-pass) sebelum masuk ke sirkulasi sistemik.",
      },
      {
        id: "q-po-2",
        category: "Kesejahteraan Hewan",
        question: "Prinsip 3Rs manakah yang paling sesuai ketika peneliti mengganti pemberian oral paksa dengan konsumsi sukarela melalui gel/pakan untuk uji kronis?",
        options: [
          { key: "A", text: "Refinement (Penyempurnaan untuk mengurangi stres & ketidaknyamanan hewan)", isCorrect: true },
          { key: "B", text: "Replacement absolut", isCorrect: false },
          { key: "C", text: "Eskalasi dosis toksik", isCorrect: false },
        ],
        explanation: "Refinement berupaya memodifikasi prosedur untuk meminimalkan nyeri, stres, dan distres pada hewan penelitian.",
      },
    ],
  },
  {
    id: "gavage",
    shortCode: "GAV",
    name: "Intragastric Administration (Oral Gavage)",
    indonesianName: "Administrasi Intragastrik (Sonde Oral / Gavage)",
    targetCompartment: "Lumen Lambung (Direct Intragastric)",
    targetLayer: "gi_tract",
    recommendedView: "lateral",
    hotspotPos: {
      lateral: { x: 205, y: 152 },
      anterior: { x: 160, y: 145 },
      posterior: { x: 160, y: 120 },
      closeup: { x: 190, y: 148 },
    },
    equipmentConcept: "Spuit dengan jarum/kanula berujung tumpul berbentuk bola (sonde oral / ball-tipped gavage needle).",
    maxRefVolumeRat: "Mengikuti SOP/IACUC institusi (referensi FFUI: ≤ 5,0 mL pada tikus 200 g; volume lebih kecil lebih aman)",
    maxRefVolumeMouse: "Mengikuti SOP/IACUC institusi (referensi FFUI: ≤ 1,0 mL pada mencit 20–30 g)",
    pkProfile: {
      ka: 1.35,
      f: 0.72,
      onsetSummary: "Lebih seragam dibanding PO pakan karena seluruh dosis langsung ke lambung",
      bioavailabilityRange: "5% – <100% (tetap mengalami First-Pass Metabolism hati)",
      firstPass: "Mengalami metabolisme lintas pertama di usus dan hati.",
      effectScope: "Sistemik terukur dengan ketepatan waktu t=0 yang presisi.",
    },
    learningObjectives: [
      "Membedakan administrasi PO bebas (di rongga mulut) dengan penghantaran intragastrik langsung via sonde.",
      "Mengenali anatomi esofagus (dorsal terhadap trakea) dan lambung untuk mencegah misplacement trakeal.",
      "Memahami pentingnya personel terlatih dan SOP terverifikasi sebelum praktik gavage nyata.",
    ],
    learningPanel: {
      definition:
        "Administrasi Intragastrik (Oral Gavage) adalah teknik penghantaran larutan/suspensi obat langsung ke dalam lambung menggunakan kanula/sonde berujung bola tumpul. Berbeda dari PO pasif di rongga mulut, gavage menjamin seluruh dosis masuk secara akurat pada waktu yang ditentukan.",
      anatomicalLocation:
        "Kanula tumpul diarahkan melalui tepi langit-langit belakang (diastema), melewati faring masuk ke esofagus (saluran lunak di sisi dorsal trakea), dan berhenti di lumen lambung tanpa menekan dinding lambung.",
      purpose:
        "Dipilih ketika penelitian memerlukan dosis pasti (mg/kg BB) dan waktu pemberian seragam (studi PK, bioavailabilitas oral, atau uji skrining dosis-respon seperti metode geliat FFUI).",
      pharmacologicalImplications: {
        absorption: "Dimulai setelah pengosongan lambung menuju usus halus tanpa tertahan di rongga mulut.",
        bioavailability: "Lebih konsisten daripada PO ad libitum, namun tetap dipengaruhi kelarutan GI dan first-pass metabolism.",
        onset: "Sedang (~10–30 menit pada model sedatif/analgetik rodentia); lebih terprediksi daripada pemberian lewat pakan.",
        distribution: "Melalui vena porta hepatika sebelum mencapai sirkulasi sistemik.",
        firstPassMetabolism: "Tetap mengalami metabolisme lintas pertama secara penuh.",
        localVsSystemic: "Utamanya sistemik; dapat juga mengantarkan zat uji langsung ke mukosa lambung.",
      },
      advantages: [
        "Akurasi dosis tinggi dan waktu pemberian (t=0) sangat presisi.",
        "Cocok untuk senyawa berasa pahit yang ditolak hewan lewat minum.",
      ],
      limitations: [
        "Membutuhkan keterampilan operator terlatih untuk menghindari trauma esofagus atau intubasi trakea.",
        "Frekuensi gavage berulang dapat menimbulkan stres mekanis.",
      ],
      potentialComplications: [
        "Masuknya sonde ke trakea (intubasi saluran napas) yang berakibat fatal bila cairan disuntikkan ke paru.",
        "Perforasi esofagus atau lambung jika ada tahanan namun tetap didorong paksa.",
        "Aspirasi refluks cairan bila volume melebihi kapasitas lambung.",
      ],
      animalWelfare:
        "Hanya boleh dilakukan oleh personel terlatih di bawah protokol etik/IACUC. Gunakan sonde berujung tumpul (atau kanula fleksibel sebagai Refinement), jangan pernah memaksa saat ada hambatan, dan pantau pernapasan pasca-prosedur.",
      references: [
        "Turner PV et al. (2011). Administration of Substances to Laboratory Animals. JAALAS, 50(5): 600–613.",
        "NC3Rs — Procedures with Care: Oral Gavage in the Rat/Mouse.",
        "CCAC Guidelines on Rats (2022) & Penuntun Praktikum Farmakologi FFUI.",
      ],
    },
    animationStages: [
      {
        stageNumber: 1,
        stageCategory: "Persiapan",
        title: "Persiapan Sonde Ujung Tumpul & Verifikasi SOP",
        anatomicalRegionId: "gavage_prep",
        anatomicalLabel: "Kanula Ball-Tipped & Spuit Terkalibrasi",
        shortDescription: "Pastikan ujung sonde berbentuk bola halus dan ukuran panjang sesuai jarak anatomis protokol institusi yang disetujui.",
        scientificExplanation: "Ujung membulat dirancang untuk meluncur di mukosa tanpa melukai faring atau dinding esofagus.",
        safetyConsideration: "Panjang penanda dan ukuran kanula wajib mengikuti SOP resmi fasilitas hewan coba — jangan menebak ukuran.",
        progressPercent: 20,
      },
      {
        stageNumber: 2,
        stageCategory: "Identifikasi Anatomis",
        title: "Perbedaan Jalur Esofagus vs Trakea",
        anatomicalRegionId: "pharynx_esophagus",
        anatomicalLabel: "Faring → Esofagus (Dorsal) vs Trakea (Ventral)",
        shortDescription: "Visualisasi penampang leher memperlihatkan posisi esofagus di belakang trakea yang bercincin tulang rawan.",
        scientificExplanation: "Penyelarasan kepala–leher secara anatomis membantu kanula mengikuti refleks menelan menuju esofagus dan menjauhi glotis/trakea.",
        safetyConsideration: "Jika terasa tahanan atau hewan terengah/meronta hebat, segera hentikan prosedur.",
        progressPercent: 40,
      },
      {
        stageNumber: 3,
        stageCategory: "Konsep Administrasi",
        title: "Penghantaran Langsung ke Lumen Lambung",
        anatomicalRegionId: "stomach_lumen",
        anatomicalLabel: "Lumen Lambung (Intragastrik)",
        shortDescription: "Animasi memperlihatkan perbedaan PO (berhenti di rongga mulut) vs Gavage (cairan dilepaskan langsung di lambung).",
        scientificExplanation: "Seluruh dosis tiba serentak di lambung tanpa kehilangan di mulut, siap ditransitkan menuju usus halus.",
        safetyConsideration: "Prosedur gavage nyata hanya boleh dilaksanakan oleh praktikan/peneliti yang telah lulus pelatihan dan supervisi.",
        progressPercent: 65,
      },
      {
        stageNumber: 4,
        stageCategory: "Observasi Pasca-Administrasi",
        title: "Pemantauan Respirasi & Kondisi Umum",
        anatomicalRegionId: "post_gavage",
        anatomicalLabel: "Observasi Saluran Napas",
        shortDescription: "Kembalikan hewan perlahan ke kandang dan amati pola napas selama beberapa menit pertama.",
        scientificExplanation: "Pernapasan teratur tanpa suara mengi menandakan tidak ada aspirasi cairan ke saluran napas.",
        safetyConsideration: "Tanda distres pernapasan memerlukan evaluasi dokter hewan/supervisor lab segera.",
        progressPercent: 85,
      },
      {
        stageNumber: 5,
        stageCategory: "Dokumentasi",
        title: "Dokumentasi Volume, Waktu & Respon",
        anatomicalRegionId: "doc",
        anatomicalLabel: "Catatan Praktikum",
        shortDescription: "Catat waktu penghantaran intragastrik, berat badan, serta observasi awal perilaku.",
        scientificExplanation: "Memastikan ketertelusuran antara dosis terhitung dan respon farmakologis.",
        safetyConsideration: "Laporkan setiap kejadian regurgitasi atau kesulitan penelanan.",
        progressPercent: 100,
      },
    ],
    guidedSteps: [
      { step: 1, title: "Pendahuluan", summary: "Memahami perbedaan mendasar antara PO bebas dan gavage intragastrik." },
      { step: 2, title: "Pengenalan Anatomi", summary: "Mengenali hubungan anatomis mulut, faring, trakea, esofagus, dan lambung." },
      { step: 3, title: "Pengenalan Peralatan", summary: "Memeriksa fungsi sonde berujung tumpul berbentuk bola (ball-tipped)." },
      { step: 4, title: "Penanganan & Kesejahteraan", summary: "Memahami mengapa latihan supervisi & SOP institusi wajib dipenuhi." },
      { step: 5, title: "Demonstrasi Animasi", summary: "Mengamati lintasan konseptual intragastrik secara bertahap." },
      { step: 6, title: "Interpretasi PK", summary: "Membandingkan konsistensi dosis gavage dengan PO bebas." },
      { step: 7, title: "Evaluasi Pemahaman", summary: "Menyelesaikan kuis identifikasi kesalahan dan keselamatan gavage." },
    ],
    commonErrorCase: {
      scenario: "Peneliti tetap mendorong kanula meskipun terasa tahanan pada area faring/dada.",
      errorDescription: "Risiko kanula masuk ke trakea atau mencederai/melubangi dinding esofagus.",
      whyHarmful: "Menyebabkan perforasi esofagus atau pemberian cairan langsung ke paru-paru yang berakibat fatal.",
      correctPrinciple: "Apabila terdapat tahanan atau tanda sesak, tarik kanula perlahan, tenangkan hewan, dan rujuk pembimbing/SOP resmi.",
    },
    quizQuestions: [
      {
        id: "q-gav-1",
        category: "Peralatan",
        question: "Mengapa gavage intragastrik pada tikus/mencit menggunakan jarum/kanula berujung bola tumpul dan bukan jarum suntik runcing?",
        options: [
          { key: "A", text: "Untuk mencegah laserasi/perforasi jaringan lunak esofagus dan memandu kanula mengikuti lumen pencernaan.", isCorrect: true },
          { key: "B", text: "Untuk menembus kulit abdomen menuju peritoneum.", isCorrect: false },
          { key: "C", text: "Agar obat masuk langsung ke vena ekor.", isCorrect: false },
        ],
        explanation: "Ujung tumpul berbentuk bola meminimalkan risiko trauma mekanik pada mukosa faring, esofagus, dan lambung.",
      },
      {
        id: "q-gav-2",
        category: "Kesalahan Prosedural",
        question: "Apa perbedaan utama animasi rute PO bebas dibandingkan Intragastric Gavage?",
        options: [
          { key: "A", text: "PO diberikan ke rongga mulut/pakan untuk ditelan alami, sedangkan Gavage menghantarkan zat langsung ke lumen lambung via sonde.", isCorrect: true },
          { key: "B", text: "Gavage menghindari First-Pass Metabolism sedangkan PO tidak.", isCorrect: false },
          { key: "C", text: "Gavage ditujukan ke otot paha belakang.", isCorrect: false },
        ],
        explanation: "Kedua rute bermuara ke saluran cerna dan mengalami first-pass metabolism, namun gavage menempatkan dosis langsung di lambung.",
      },
    ],
  },
  {
    id: "iv",
    shortCode: "IV",
    name: "Intravenous Administration (IV)",
    indonesianName: "Administrasi Intravena (Vena Lateralis Ekor)",
    targetCompartment: "Kompartemen Vaskular (Aliran Darah Vena)",
    targetLayer: "blood_vessels",
    recommendedView: "posterior",
    hotspotPos: {
      lateral: { x: 430, y: 215 },
      anterior: { x: 160, y: 230 },
      posterior: { x: 192, y: 270 },
      closeup: { x: 175, y: 145 },
    },
    equipmentConcept: "Restrainer/wadah penahan ekor, kapas hangat untuk vasodilatasi fisiologis, spuit steril sesuai protokol SOP.",
    maxRefVolumeRat: "Mengikuti SOP institusi (referensi FFUI: maks ~1,0 mL/200 g)",
    maxRefVolumeMouse: "Mengikuti SOP institusi (referensi FFUI: maks ~0,5 mL/20–30 g)",
    pkProfile: {
      ka: 15,
      f: 1.0,
      onsetSummary: "Sangat cepat (segera; <1–5 menit pada praktikum diazepam FFUI)",
      bioavailabilityRange: "100% (F = 1,0)",
      firstPass: "Tidak mengalami First-Pass Metabolism sebelum mencapai sirkulasi sistemik.",
      effectScope: "Sistemik menyeluruh secara instan.",
    },
    learningObjectives: [
      "Mengidentifikasi lokasi anatomis vena lateralis ekor (kiri/kanan) pada potongan melintang ekor tikus/mencit.",
      "Memahami konsep penghantaran langsung ke kompartemen vaskular (F = 100%, tanpa fase absorpsi).",
      "Mengidentifikasi risiko emboli udara, ekstravasasi, dan infeksi bila sterilitas diabaikan.",
    ],
    learningPanel: {
      definition:
        "Administrasi Intravena (IV) adalah penyuntikan sediaan cair steril bebas partikulat dan bebas gelembung udara langsung ke dalam lumen pembuluh darah vena — pada rodentia laboratorium lazimnya melalui vena lateralis ekor (*lateral tail vein*).",
      anatomicalLocation:
        "Pada penampang ekor tikus/mencit terdapat empat pembuluh utama: dua vena lateralis (di sisi kiri dan kanan ekor), satu vena dorsalis, dan satu arteri sentralis/ventralis. Vena lateralis terletak superfisial tepat di bawah kulit ekor.",
      purpose:
        "Digunakan bila dibutuhkan bioavailabilitas 100% (sebagai pembanding absolut studi bioavailabilitas F), onset segera, atau penghantaran senyawa yang rusak oleh saluran cerna/tidak terabsorpsi secara oral.",
      pharmacologicalImplications: {
        absorption: "Tidak ada fase absorpsi; obat langsung berada dalam kompartemen intravaskular.",
        bioavailability: "100% (F = 1,0) karena seluruh dosis memasuki sirkulasi sistemik.",
        onset: "Paling cepat di antara seluruh rute (teramati ~2–7 menit pada uji sedatif mencit/tikus FFUI).",
        distribution: "Segera mengikuti aliran balik vena menuju jantung lalu terdistribusi cepat ke organ berperfusi tinggi (otak, jantung, ginjal).",
        firstPassMetabolism: "Menghindari metabolisme lintas pertama hati saat masuk sirkulasi.",
        localVsSystemic: "Sepenuhnya sistemik.",
      },
      advantages: [
        "Bioavailabilitas 100% dan onset kerja tercepat.",
        "Ideal untuk studi farmakokinetik parameter dasar (Vd, Cl, AUC_IV).",
      ],
      limitations: [
        "Menuntut keahlian tinggi; kegagalan kanulasi vena menyebabkan injeksi perivaskular (ekstravasasi).",
        "Hanya kompatibel dengan larutan sejati steril, isotonis, bebas pirogen, dan bebas gelembung udara.",
      ],
      potentialComplications: [
        "Emboli udara apabila spuit tidak bebas gelembung.",
        "Hematoma, nekrosis jaringan ekor akibat ekstravasasi larutan iritan, dan flebitis.",
        "Toksisitas akut SSP/kardiovaskular bila penyuntikan terlalu cepat.",
      ],
      animalWelfare:
        "Gunakan restrainer berukuran sesuai (hindari penekanan berlebih), penghangatan ringan terkontrol untuk vasodilatasi (hindari luka bakar suhu berlebih), dan penekanan lembut untuk hemostasis pasca-prosedur di bawah supervisi protokol IACUC.",
      references: [
        "Turner PV et al. (2011). JAALAS, 50(5): 600–613.",
        "NC3Rs — Procedures with Care: Intravenous Tail Vein Administration.",
        "CCAC Guidelines on Rats (2022) & Laporan Praktikum Farmakologi FFUI (2025).",
      ],
    },
    animationStages: [
      {
        stageNumber: 1,
        stageCategory: "Persiapan",
        title: "Persiapan Larutan Steril & Pemeriksaan Bebas Gelembung",
        anatomicalRegionId: "iv_prep",
        anatomicalLabel: "Spuit Steril & Restrainer",
        shortDescription: "Verifikasi larutan jernih bebas partikulat dan bebas gelembung udara serta tempatkan hewan dalam wadah penahan yang nyaman.",
        scientificExplanation: "Gelembung udara dalam kompartemen vena dapat menyumbat kapiler paru/otak (emboli udara).",
        safetyConsideration: "Spesifikasi ukuran jarum dan volume maksimal wajib mengikuti SOP/protokol IACUC institusi.",
        progressPercent: 20,
      },
      {
        stageNumber: 2,
        stageCategory: "Identifikasi Anatomis",
        title: "Identifikasi Vena Lateralis Ekor & Vasodilatasi",
        anatomicalRegionId: "tail_vein",
        anatomicalLabel: "Vena Lateralis Kiri/Kanan Ekor",
        shortDescription: "Penghangatan lembut meningkatkan aliran darah sehingga vena lateralis di sisi kanan/kiri ekor tampak lebih jelas.",
        scientificExplanation: "Suhu hangat terkontrol (referensi praktikum: air/kapas hangat 40–50°C secara hati-hati) merangsang vasodilatasi pembuluh perifer.",
        safetyConsideration: "Jangan menggunakan air terlalu panas untuk mencegah luka bakar termal pada kulit ekor.",
        progressPercent: 40,
      },
      {
        stageNumber: 3,
        stageCategory: "Konsep Administrasi",
        title: "Penghantaran ke Kompartemen Vaskular",
        anatomicalRegionId: "vascular_lumen",
        anatomicalLabel: "Lumen Vena → Sirkulasi Sistemik",
        shortDescription: "Animasi memperlihatkan senyawa masuk langsung ke aliran darah vena tanpa melewati sawar absorpsi jaringan.",
        scientificExplanation: "Obat langsung mengalir melalui vena kava menuju sirkulasi sistemik sehingga menghasilkan bioavailabilitas 100%.",
        safetyConsideration: "Pelaksanaan invasif nyata memerlukan personel terlatih di bawah supervisi resmi; pastikan tidak ada pembengkakan perivaskular.",
        progressPercent: 65,
      },
      {
        stageNumber: 4,
        stageCategory: "Observasi Pasca-Administrasi",
        title: "Hemostasis & Pemantauan Efek Cepat",
        anatomicalRegionId: "hemostasis",
        anatomicalLabel: "Titik Akses Ekor & Kandang Pengamatan",
        shortDescription: "Lakukan penekanan lembut pada titik akses hingga perdarahan berhenti, lalu amati onset cepat pada hewan.",
        scientificExplanation: "Hemostasis mencegah terbentuknya hematoma yang dapat mengganggu integritas ekor.",
        safetyConsideration: "Pantau tanda stres akut atau efek depresan napas karena onset IV terjadi sangat cepat.",
        progressPercent: 85,
      },
      {
        stageNumber: 5,
        stageCategory: "Dokumentasi",
        title: "Dokumentasi Parameter & Respon Vaskular",
        anatomicalRegionId: "doc",
        anatomicalLabel: "Log Farmakologi",
        shortDescription: "Catat waktu injeksi IV, onset efek pertama, dan kondisi lokasi ekor pasca-tindakan.",
        scientificExplanation: "Data waktu-nol IV menjadi acuan standar untuk menghitung bioavailabilitas absolut (F).",
        safetyConsideration: "Catat apabila terjadi kegagalan akses atau perdarahan memanjang.",
        progressPercent: 100,
      },
    ],
    guidedSteps: [
      { step: 1, title: "Pendahuluan", summary: "Memahami karakteristik bioavailabilitas 100% pada rute Intravena." },
      { step: 2, title: "Pengenalan Anatomi", summary: "Mengenali posisi vena lateralis kiri/kanan pada ekor tikus dan mencit." },
      { step: 3, title: "Pengenalan Peralatan", summary: "Mengenal fungsi restrainer, penghangat vasodilatasi, dan spuit bebas gelembung." },
      { step: 4, title: "Penanganan & Kesejahteraan", summary: "Mencegah luka bakar suhu penghangat, stres penahanan, dan hematoma." },
      { step: 5, title: "Demonstrasi Animasi", summary: "Mengamati penghantaran ke kompartemen vaskular pada penampang pembuluh darah." },
      { step: 6, title: "Interpretasi PK", summary: "Mempelajari kurva eksponensial murni tanpa fase absorpsi." },
      { step: 7, title: "Evaluasi Pemahaman", summary: "Menyelesaikan kuis identifikasi pembuluh darah dan keselamatan IV." },
    ],
    commonErrorCase: {
      scenario: "Terdapat gelembung udara di dalam spuit atau cairan masuk di luar pembuluh (jaringan memucat/membengkak).",
      errorDescription: "Risiko emboli udara sistemik atau ekstravasasi perivaskular.",
      whyHarmful: "Emboli udara dapat fatal dan ekstravasasi menyebabkan iritasi lokal serta kegagalan tercapainya dosis sistemik 100%.",
      correctPrinciple: "Keluarkan seluruh gelembung sebelum akses dan hentikan penghantaran jika terjadi resistensi atau pembengkakan lokal.",
    },
    quizQuestions: [
      {
        id: "q-iv-1",
        category: "Struktur Anatomis",
        question: "Pembuluh darah manakah pada ekor tikus/mencit yang menjadi lokasi standar akses Intravena?",
        options: [
          { key: "A", text: "Vena lateralis ekor (sisi kiri atau kanan ekor)", isCorrect: true },
          { key: "B", text: "Vena porta hepatika", isCorrect: false },
          { key: "C", text: "Rongga peritoneum ventral", isCorrect: false },
        ],
        explanation: "Vena lateralis terletak superfisial di sisi lateral kanan dan kiri ekor sehingga paling aman dan mudah diidentifikasi.",
      },
      {
        id: "q-iv-2",
        category: "Lapisan Jaringan",
        question: "Kompartemen anatomis manakah yang menjadi target langsung rute IV?",
        options: [
          { key: "A", text: "Kompartemen vaskular (intravaskular)", isCorrect: true },
          { key: "B", text: "Jaringan adiposa subkutan", isCorrect: false },
          { key: "C", text: "Lapisan dermis kulit", isCorrect: false },
        ],
        explanation: "Injeksi IV menempatkan zat uji langsung di dalam lumen pembuluh darah vena.",
      },
    ],
  },
  {
    id: "ip",
    shortCode: "IP",
    name: "Intraperitoneal Administration (IP)",
    indonesianName: "Administrasi Intraperitoneal (Rongga Peritoneum)",
    targetCompartment: "Rongga Peritoneum (Kuadran Kanan Bawah Abdomen)",
    targetLayer: "peritoneal_cavity",
    recommendedView: "anterior",
    hotspotPos: {
      lateral: { x: 255, y: 175 },
      anterior: { x: 138, y: 185 },
      posterior: { x: 160, y: 150 },
      closeup: { x: 140, y: 175 },
    },
    equipmentConcept: "Posisi penahanan dengan abdomen terekspos + spuit sesuai ketentuan SOP/IACUC institusi.",
    maxRefVolumeRat: "Mengikuti SOP institusi (referensi FFUI: 2,0–5,0 mL pada tikus 200 g)",
    maxRefVolumeMouse: "Mengikuti SOP institusi (referensi FFUI: ≤ 1,0 mL pada mencit 20–30 g)",
    pkProfile: {
      ka: 3.6,
      f: 0.88,
      onsetSummary: "Cepat (~4–9 menit pada uji diazepam FFUI; kedua tercepat setelah IV)",
      bioavailabilityRange: "Tinggi (~75%–95%, bergantung klirens hepatik)",
      firstPass: "Sebagian besar diserap melalui sirkulasi mesenterika menuju vena porta → mengalami First-Pass Metabolism hati.",
      effectScope: "Sistemik cepat (atau lokal pada organ rongga peritoneum).",
    },
    learningObjectives: [
      "Mengidentifikasi kuadran bawah kanan garis tengah abdomen serta zona eksklusi (hati di kranial, kandung kemih di kaudal-tengah, sekum di kiri).",
      "Memahami alasan farmakokinetik mengapa absorpsi IP sangat cepat meski bukan injeksi vaskular langsung.",
      "Memahami risiko tusukan viseral (usus, hati, kandung kemih) dan peritonitis bila salah lokasi.",
    ],
    learningPanel: {
      definition:
        "Administrasi Intraperitoneal (IP) adalah penghantaran larutan obat ke dalam rongga peritoneum (ruang potensial di antara peritoneum parietal dinding perut dan peritoneum viseral yang membungkus organ abdomen). Rute ini sangat umum dalam penelitian farmakologi hewan kecil.",
      anatomicalLocation:
        "Area identifikasi konseptual adalah kuadran abdomen bagian bawah di sebelah kanan garis tengah (linea alba) untuk menjauhi hati (di bagian kranial/atas), kandung kemih (di kaudal garis tengah), serta sekum yang besar pada rodentia (cenderung di sisi kiri).",
      purpose:
        "Alternatif praktis ketika volume pemberian agak besar atau akses vena ekor sulit dilakukan berulang pada mencit/tikus, misalnya pada uji analgetik metode geliat atau anestesi/sedasi praklinik.",
      pharmacologicalImplications: {
        absorption: "Sangat cepat karena membran peritoneum luas dan kaya kapiler mesenterika.",
        bioavailability: "Tinggi, namun dipengaruhi metabolisme hati bila zat memiliki rasio ekstraksi hepatik tinggi.",
        onset: "Cepat (~4–9 menit pada praktikum FFUI), lebih lambat sedikit dari IV tetapi jauh lebih cepat dari PO.",
        distribution: "Kapiler mesenterika bermuara ke vena porta hepatika sebelum masuk ke sirkulasi sistemik.",
        firstPassMetabolism: "Ya, sebagian besar senyawa yang diserap dari peritoneum melewati hati terlebih dahulu.",
        localVsSystemic: "Umumnya untuk efek sistemik; juga dipakai untuk induksi nyeri lokal (mis. asam asetat uji geliat).",
      },
      advantages: [
        "Luas permukaan absorpsi besar menghasilkan onset cepat.",
        "Dapat menampung volume lebih besar dibandingkan rute IM.",
      ],
      limitations: [
        "Jarang digunakan pada pengobatan rutin manusia sehingga relevansi klinis langsung terbatas.",
        "Tingkat kesalahan penempatan ke lumen usus/organ dalam cukup tinggi jika teknik & sudut tidak terstandar.",
      ],
      potentialComplications: [
        "Injeksi tidak sengaja ke lumen usus, lambung, hati, limpa, atau kandung kemih.",
        "Peritonitis kimiawi atau infeksi bila larutan tidak steril atau pH ekstrem.",
        "Nyeri atau gangguan motorik sementara (teramati pada laporan praktikum FFUI bila distribusi/lokasi iritan mengenai saraf/otot).",
      ],
      animalWelfare:
        "Gunakan hanya larutan steril, pH fisiologis, dan non-iritan (kecuali protokol nyeri yang disetujui etik dengan analgesik/batasan durasi ketat). Pastikan prosedur dilakukan oleh personel terlatih sesuai SOP institusi dan pantau tanda nyeri abdomen (meringkuk, piloereksi).",
      references: [
        "Turner PV et al. (2011). JAALAS, 50(5): 600–613.",
        "CCAC Guidelines on Rats (2022) & NC3Rs Procedures with Care.",
        "Laporan Praktikum Farmakologi FFUI (2025): Rute IP pada Tikus & Mencit.",
      ],
    },
    animationStages: [
      {
        stageNumber: 1,
        stageCategory: "Persiapan",
        title: "Pemeriksaan Larutan Steril & Zona Abdomen",
        anatomicalRegionId: "ip_prep",
        anatomicalLabel: "Persiapan Steril & Abdomen Ventral",
        shortDescription: "Pastikan sediaan steril serta pH sesuai protokol untuk mencegah peritonitis kimiawi.",
        scientificExplanation: "Rongga peritoneum sangat sensitif terhadap iritan dan kontaminasi bakteri.",
        safetyConsideration: "Parameter teknik jarum, sudut, dan penahanan kepala lebih rendah wajib merujuk SOP institusi resmi.",
        progressPercent: 20,
      },
      {
        stageNumber: 2,
        stageCategory: "Identifikasi Anatomis",
        title: "Pemetaan Kuadran Kanan Bawah & Zona Eksklusi",
        anatomicalRegionId: "abdomen_quadrants",
        anatomicalLabel: "Kuadran Kanan Bawah (Jauhi Hati, Sekum, & Kandung Kemih)",
        shortDescription: "Sorotan warna menandai zona aman konseptual di kuadran kanan bawah dan zona eksklusi organ vital (merah).",
        scientificExplanation: "Menghindari area kranial (hati), garis tengah kaudal (kandung kemih), dan sisi kiri (sekum besar rodentia) menurunkan risiko cedera viseral.",
        safetyConsideration: "Jangan pernah menyuntik terlalu tinggi ke arah diafragma/hati.",
        progressPercent: 40,
      },
      {
        stageNumber: 3,
        stageCategory: "Konsep Administrasi",
        title: "Penghantaran ke Rongga Peritoneum",
        anatomicalRegionId: "peritoneal_space",
        anatomicalLabel: "Rongga Peritoneum (Di Antara Organ & Dinding Perut)",
        shortDescription: "Animasi cross-section memperlihatkan zat tersebar di rongga peritoneum dan berdifusi ke kapiler mesenterika.",
        scientificExplanation: "Kapiler mesenterika yang padat menyerap obat cepat ke vena porta hepatika.",
        safetyConsideration: "Pelaksanaan praktis hanya oleh personel terlatih di bawah supervisi protokol hewan etik.",
        progressPercent: 65,
      },
      {
        stageNumber: 4,
        stageCategory: "Observasi Pasca-Administrasi",
        title: "Pemantauan Respon & Tanda Nyeri Abdomen",
        anatomicalRegionId: "post_ip",
        anatomicalLabel: "Evaluasi Perilaku & Motorik",
        shortDescription: "Amati onset efek dan pastikan hewan tidak menunjukkan tanda nyeri abdomen akut atau kelemahan ekstremitas unilateral.",
        scientificExplanation: "Respons cepat terjadi dalam beberapa menit karena luasnya membran absorpsi peritoneum.",
        safetyConsideration: "Jika muncul distres berat atau perdarahan dari titik suntik, segera laporkan ke penanggung jawab laboratorium.",
        progressPercent: 85,
      },
      {
        stageNumber: 5,
        stageCategory: "Dokumentasi",
        title: "Pencatatan Parameter & Hasil Observasi",
        anatomicalRegionId: "doc",
        anatomicalLabel: "Log Praktikum IP",
        shortDescription: "Rekam bobot hewan, volume terukur, waktu pemberian, dan onset farmakologis.",
        scientificExplanation: "Dokumentasi lengkap membedakan variasi biologis dari kesalahan teknis administrasi.",
        safetyConsideration: "Catat kondisi abdomen dan aktivitas motorik hewan.",
        progressPercent: 100,
      },
    ],
    guidedSteps: [
      { step: 1, title: "Pendahuluan", summary: "Memahami definisi rongga peritoneum dan kegunaan rute IP pada uji praklinik." },
      { step: 2, title: "Pengenalan Anatomi", summary: "Memetakan kuadran kanan bawah abdomen serta zona eksklusi hati, sekum, dan kandung kemih." },
      { step: 3, title: "Pengenalan Peralatan", summary: "Memahami syarat sterilitas larutan dan peralatan injeksi sesuai SOP." },
      { step: 4, title: "Penanganan & Kesejahteraan", summary: "Mengenali pencegahan cedera viseral dan pemantauan nyeri pasca-IP." },
      { step: 5, title: "Demonstrasi Animasi", summary: "Melihat animasi lapisan kulit → otot perut → rongga peritoneum." },
      { step: 6, title: "Interpretasi PK", summary: "Memahami absorpsi kapiler mesenterika yang cepat namun tetap melewati hati (first-pass)." },
      { step: 7, title: "Evaluasi Pemahaman", summary: "Menjawab kuis pemetaan kuadran IP dan perbandingan rute." },
    ],
    commonErrorCase: {
      scenario: "Lokasi penyuntikan diarahkan ke abdomen bagian atas (kranial) atau tepat di sisi kiri tengah.",
      errorDescription: "Berisiko mengenai lobus hati, lambung, atau sekum tikus/mencit.",
      whyHarmful: "Dapat menyebabkan perdarahan internal organ hati atau penyuntikan gagal ke dalam isi usus sehingga efek obat berubah drastis.",
      correctPrinciple: "Identifikasi kuadran kanan bawah di bawah garis imajiner umbilikus dan ikuti protokol posisi resmi institusi.",
    },
    quizQuestions: [
      {
        id: "q-ip-1",
        category: "Struktur Anatomis",
        question: "Di kuadran abdomen manakah lokasi identifikasi konseptual rute Intraperitoneal (IP) pada tikus untuk menghindari hati dan sekum?",
        options: [
          { key: "A", text: "Kuadran kanan bawah abdomen (lateral garis tengah)", isCorrect: true },
          { key: "B", text: "Kuadran kiri atas di bawah tulang rusuk", isCorrect: false },
          { key: "C", text: "Tepat di atas kandung kemih di garis tengah paling bawah", isCorrect: false },
        ],
        explanation: "Kuadran kanan bawah menjauhi hati (kranial), kandung kemih (kaudal tengah), dan sekum yang dominan di sisi kiri rodentia.",
      },
      {
        id: "q-ip-2",
        category: "Farmakokinetik",
        question: "Apakah rute Intraperitoneal sepenuhnya bebas dari metabolisme lintas pertama (First-Pass Metabolism)?",
        options: [
          { key: "A", text: "Tidak; sebagian besar obat yang diserap kapiler mesenterika masuk ke vena porta menuju hati terlebih dahulu.", isCorrect: true },
          { key: "B", text: "Ya; sama persis dengan rute Intravena.", isCorrect: false },
          { key: "C", text: "Tidak diserap sama sekali ke pembuluh darah.", isCorrect: false },
        ],
        explanation: "Berbeda dengan IV, absorpsi peritoneum sebagian besar bermuara ke sirkulasi portal hepatika sehingga tetap mengalami first-pass metabolism.",
      },
    ],
  },
  {
    id: "im",
    shortCode: "IM",
    name: "Intramuscular Administration (IM)",
    indonesianName: "Administrasi Intramuskular (Otot Rangka Paha)",
    targetCompartment: "Jaringan Otot Rangka (Skeletal Muscle)",
    targetLayer: "skeletal_muscle",
    recommendedView: "lateral",
    hotspotPos: {
      lateral: { x: 298, y: 192 },
      anterior: { x: 198, y: 205 },
      posterior: { x: 196, y: 215 },
      closeup: { x: 210, y: 155 },
    },
    equipmentConcept: "Spuit mikro volume kecil sesuai SOP institusi untuk massa otot paha belakang tikus/mencit.",
    maxRefVolumeRat: "Mengikuti SOP institusi (referensi FFUI: sangat kecil, ≤ 0,1 mL per lokasi pada tikus 200 g)",
    maxRefVolumeMouse: "Mengikuti SOP institusi (referensi FFUI: ≤ 0,05 mL pada mencit 20–30 g)",
    pkProfile: {
      ka: 2.3,
      f: 0.85,
      onsetSummary: "Sedang–cepat (~5–16 menit pada praktikum FFUI; bergantung perfusi otot)",
      bioavailabilityRange: "75% – ≤100%",
      firstPass: "Menghindari First-Pass Metabolism hati saat absorpsi awal.",
      effectScope: "Sistemik cepat atau lepas lambat (preparat depo).",
    },
    learningObjectives: [
      "Mengidentifikasi kelompok otot rangka paha belakang (biceps femoris, semitendinosus, gluteus) serta posisi saraf skiatik yang harus dihindari.",
      "Memahami batas kapasitas volume yang sangat kecil pada otot rodentia (prinsip 3Rs).",
      "Memahami perbedaan profil absorpsi otot rangka vs jaringan subkutan.",
    ],
    learningPanel: {
      definition:
        "Administrasi Intramuskular (IM) adalah penghantaran zat uji ke dalam massa otot rangka. Pada tikus dan mencit, massa otot yang relatif kecil membuat rute ini hanya digunakan untuk volume yang sangat terbatas atau formulasi depo.",
      anatomicalLocation:
        "Kelompok otot paha belakang (*biceps femoris*, *semitendinosus*, atau *gluteus maximus* bagian lateral/kranial) dengan kewaspadaan tinggi terhadap lintasan **nervus ischiadicus (saraf skiatik)** dan pembuluh darah besar di sekitar femur.",
      purpose:
        "Digunakan untuk preparat depo, vaksin/adjuvan tertentu, atau pengujian analgesik/anestesi lokal sesuai rancangan penelitian (seperti pemberian metampiron IM pada praktikum FFUI).",
      pharmacologicalImplications: {
        absorption: "Berlangsung melalui difusi ke kapiler otot rangka yang memiliki vaskularisasi lebih tinggi daripada jaringan subkutan.",
        bioavailability: "Tinggi (75% hingga ≤100%) untuk larutan berair.",
        onset: "Sedang (~5–16 menit pada uji praktikum FFUI), lebih cepat dari PO tetapi lebih lambat dari IV.",
        distribution: "Langsung memasuki vena sistemik otot menuju jantung.",
        firstPassMetabolism: "Tidak mengalami First-Pass Metabolism hepatik sebelum mencapai sirkulasi sistemik.",
        localVsSystemic: "Umumnya efek sistemik (atau aksi lokal sementara pada otot).",
      },
      advantages: [
        "Menghindari degradasi saluran cerna dan first-pass metabolism.",
        "Dapat digunakan untuk formulasi suspensi/minyak pelepasan terkendali (depo).",
      ],
      limitations: [
        "Massa otot tikus dan mencit sangat kecil sehingga batas volume maksimal sangat ketat.",
        "Dapat menimbulkan nyeri lokal dan cedera saraf skiatik (kelumpuhan tungkai).",
      ],
      potentialComplications: [
        "Cedera atau iritasi **saraf skiatik** (*nervus ischiadicus*) yang menyebabkan pincang/paralisis tungkai belakang.",
        "Nekrosis otot akibat volume berlebih atau larutan non-fisiologis.",
        "Masuknya sediaan ke pembuluh darah bila tanpa verifikasi aspirasi sesuai SOP.",
      ],
      animalWelfare:
        "CCAC (2022) dan Turner et al. (2011) menekankan bahwa rute IM pada rodentia sering menimbulkan nyeri karena ruang otot terbatas; bila memungkinkan pilih rute SC atau IP sebagai Refinement kecuali protokol riset secara spesifik mensyaratkan IM.",
      references: [
        "Turner PV et al. (2011). JAALAS, 50(5): 600–613.",
        "CCAC Guidelines on Rats (2022) — Parenteral Routes Refinement.",
        "Laporan Praktikum Farmakologi FFUI (2025).",
      ],
    },
    animationStages: [
      {
        stageNumber: 1,
        stageCategory: "Persiapan",
        title: "Pertimbangan Etik Volume Kecil Otot Rodentia",
        anatomicalRegionId: "im_prep",
        anatomicalLabel: "Massa Otot Paha Belakang",
        shortDescription: "Verifikasi volume sangat kecil sesuai batas spesies (referensi FFUI: ≤0,1 mL tikus; ≤0,05 mL mencit) dan cek apakah alternatif SC lebih sesuai.",
        scientificExplanation: "Otot mencit dan tikus memiliki kapasitas ruang terbatas sehingga kelebihan volume menimbulkan tekanan dan nekrosis serat otot.",
        safetyConsideration: "Wajib memprioritaskan prinsip Refinement; jangan melebihi volume maksimal protokol.",
        progressPercent: 20,
      },
      {
        stageNumber: 2,
        stageCategory: "Identifikasi Anatomis",
        title: "Pemetaan Otot Paha & Jalur Saraf Skiatik",
        anatomicalRegionId: "thigh_muscle",
        anatomicalLabel: "M. Biceps Femoris / Gluteus vs Nervus Ischiadicus",
        shortDescription: "Sorotan anatomis menunjukkan massa otot lateral paha dan jalur saraf skiatik yang wajib dihindari.",
        scientificExplanation: "Mengenali posisi femur dan saraf skiatik di aspek kaudal-medial sangat penting untuk mencegah neuropati atau kelumpuhan tungkai.",
        safetyConsideration: "Jangan melakukan injeksi pada area yang mendekati saraf besar atau tulang femur.",
        progressPercent: 40,
      },
      {
        stageNumber: 3,
        stageCategory: "Konsep Administrasi",
        title: "Penghantaran ke Kompartemen Otot Rangka",
        anatomicalRegionId: "muscle_fibers",
        anatomicalLabel: "Kompartemen Otot Rangka (Skeletal Muscle)",
        shortDescription: "Penampang jaringan memperlihatkan zat menembus lapisan kulit dan subkutan lalu terdispersi di antara serabut otot bervaskularisasi tinggi.",
        scientificExplanation: "Aliran darah kapiler otot menyerap molekul terlarut langsung menuju sirkulasi vena sistemik.",
        safetyConsideration: "Teknik penyuntikan IM aktual hanya boleh dilakukan oleh personel tersertifikasi di bawah supervisi.",
        progressPercent: 65,
      },
      {
        stageNumber: 4,
        stageCategory: "Observasi Pasca-Administrasi",
        title: "Evaluasi Fungsi Motorik Tungkai",
        anatomicalRegionId: "post_im",
        anatomicalLabel: "Gait & Fungsi Tungkai Belakang",
        shortDescription: "Amati cara berjalan hewan setelah kembali ke kandang untuk memastikan tidak ada tanda pincang atau nyeri lokal berat.",
        scientificExplanation: "Fungsi tungkai normal memastikan integritas saraf skiatik tetap terjaga.",
        safetyConsideration: "Jika hewan menyeret kaki atau terus menjilati lokasi injeksi, evaluasi segera sesuai protokol kesejahteraan.",
        progressPercent: 85,
      },
      {
        stageNumber: 5,
        stageCategory: "Dokumentasi",
        title: "Dokumentasi Lokasi Sisi Tungkai & Onset",
        anatomicalRegionId: "doc",
        anatomicalLabel: "Log Eksperimen IM",
        shortDescription: "Catat sisi tungkai (kiri/kanan), volume, waktu injeksi, dan profil efek yang diamati.",
        scientificExplanation: "Rotasi lokasi dan pencatatan sisi mencegah pemberian berulang pada otot yang sama.",
        safetyConsideration: "Pastikan seluruh temuan ketidaknyamanan tercatat.",
        progressPercent: 100,
      },
    ],
    guidedSteps: [
      { step: 1, title: "Pendahuluan", summary: "Memahami definisi IM dan keterbatasan volume pada otot hewan kecil." },
      { step: 2, title: "Pengenalan Anatomi", summary: "Mengidentifikasi otot paha belakang serta lokasi saraf skiatik." },
      { step: 3, title: "Pengenalan Peralatan", summary: "Mengenal spuit mikro presisi untuk dosis volume rendah." },
      { step: 4, title: "Penanganan & Kesejahteraan", summary: "Mempelajari panduan CCAC mengenai pembatasan IM dan opsi Refinement." },
      { step: 5, title: "Demonstrasi Animasi", summary: "Menonton visualisasi kompartemen otot rangka pada penampang jaringan." },
      { step: 6, title: "Interpretasi PK", summary: "Membandingkan perfusi otot (IM) terhadap jaringan lemak subkutan (SC)." },
      { step: 7, title: "Evaluasi Pemahaman", summary: "Menyelesaikan kuis pencegahan cedera saraf skiatik & kompartemen IM." },
    ],
    commonErrorCase: {
      scenario: "Menyuntikkan volume besar (mis. 0,5 mL) ke otot paha mencit atau menusuk terlalu dekat ke aspek posterior-dalam paha.",
      errorDescription: "Menyebabkan distensi otot hebat dan cedera/kompresi saraf skiatik.",
      whyHarmful: "Menimbulkan rasa sakit berat, nekrosis otot lokal, dan paralisis kaki belakang.",
      correctPrinciple: "Patuhi batas volume mikro per spesies (atau beralih ke rute SC bila volume lebih besar) sesuai protokol etik yang disetujui.",
    },
    quizQuestions: [
      {
        id: "q-im-1",
        category: "Kesalahan Prosedural",
        question: "Risiko anatomis paling khas apabila penyuntikan Intramuskular pada paha tikus dilakukan terlalu dalam atau keliru posisi adalah cedera pada:",
        options: [
          { key: "A", text: "Nervus ischiadicus (saraf skiatik)", isCorrect: true },
          { key: "B", text: "Vena lateralis ekor", isCorrect: false },
          { key: "C", text: "Epiglotis", isCorrect: false },
        ],
        explanation: "Saraf skiatik berjalan di bagian paha belakang; trauma atau iritasi oleh obat dapat mengakibatkan kelemahan atau kelumpuhan tungkai.",
      },
      {
        id: "q-im-2",
        category: "Kesejahteraan Hewan",
        question: "Mengapa batas volume referensi IM pada mencit (0,05 mL) dan tikus (0,1 mL) jauh lebih kecil dibanding IP atau SC?",
        options: [
          { key: "A", text: "Karena massa dan ruang jaringan otot rangka pada rodentia sangat kecil sehingga kelebihan volume memicu nyeri dan kerusakan jaringan.", isCorrect: true },
          { key: "B", text: "Karena otot tidak memiliki pembuluh darah sama sekali.", isCorrect: false },
          { key: "C", text: "Karena obat IM selalu diberikan secara oral.", isCorrect: false },
        ],
        explanation: "Kapasitas ruang otot paha mencit/tikus sangat terbatas dibanding rongga peritoneum atau ruang subkutan yang longgar.",
      },
    ],
  },
  {
    id: "sc",
    shortCode: "SC",
    name: "Subcutaneous Administration (SC)",
    indonesianName: "Administrasi Subkutan (Lipatan Kulit Tengkuk/Punggung)",
    targetCompartment: "Jaringan Subkutan / Hipodermis",
    targetLayer: "subcutaneous",
    recommendedView: "posterior",
    hotspotPos: {
      lateral: { x: 225, y: 105 },
      anterior: { x: 160, y: 112 },
      posterior: { x: 160, y: 105 },
      closeup: { x: 160, y: 108 },
    },
    equipmentConcept: "Pengangkatan lipatan kulit longgar tengkuk/interscapular + spuit sesuai protokol SOP.",
    maxRefVolumeRat: "Mengikuti SOP institusi (referensi FFUI: 2,0–5,0 mL pada tikus 200 g)",
    maxRefVolumeMouse: "Mengikuti SOP institusi (referensi FFUI: 0,5–1,0 mL pada mencit 20–30 g)",
    pkProfile: {
      ka: 1.5,
      f: 0.85,
      onsetSummary: "Bertahap (~4–27 menit pada uji diazepam FFUI; lebih lambat dari IV/IP)",
      bioavailabilityRange: "75% – 95%",
      firstPass: "Tidak mengalami First-Pass Metabolism hepatik pada fase absorpsi awal.",
      effectScope: "Sistemik berkelanjutan / efek depo bertahap.",
    },
    learningObjectives: [
      "Mengidentifikasi ruang subkutan di bawah kulit tengkuk/punggung (interscapular) dan perbedaannya dengan lapisan dermis (ID) maupun otot (IM).",
      "Memahami teknik konseptual pembentukan ruang lipatan kulit (tenting) secara edukatif.",
      "Menjelaskan mengapa absorpsi SC berlangsung lebih lambat dan bertahap dibandingkan IV dan IP.",
    ],
    learningPanel: {
      definition:
        "Administrasi Subkutan (SC) adalah penghantaran zat uji ke dalam jaringan ikat longgar dan lemak di bawah lapisan dermis kulit (hipodermis). Pada tikus dan mencit, kulit di area tengkuk dan punggung atas sangat longgar sehingga mendukung pemberian volume cukup fleksibel dengan distres minimal.",
      anatomicalLocation:
        "Ruang subkutan di antara lapisan kulit (epidermis + dermis) dan fasia otot punggung di daerah tengkuk (*interscapular/scruff*) atau lipatan panggul (*flank*).",
      purpose:
        "Rute parenteral yang paling nyaman secara kesejahteraan hewan untuk pemberian cairan rehidrasi, obat kerja bertahap (seperti insulin/peptida), serta uji farmakologi umum.",
      pharmacologicalImplications: {
        absorption: "Difusi bertahap ke kapiler subkutan dan pembuluh limfe.",
        bioavailability: "Baik hingga tinggi (75%–95%) untuk molekul kecil dan beberapa protein melalui limfatik.",
        onset: "Lebih lambat dibandingkan IV dan IP (tercatat ~6–19 menit pada berbagai kelompok uji FFUI) karena vaskularisasi subkutan lebih sedikit.",
        distribution: "Masuk vena sistemik atau sistem limfatik tanpa melewati sirkulasi portal hati.",
        firstPassMetabolism: "Menghindari First-Pass Metabolism hati.",
        localVsSystemic: "Sistemik bertahap.",
      },
      advantages: [
        "Minimal nyeri bila dilakukan benar karena jaringan subkutan longgar (Refinement baik dibanding IM).",
        "Kapasitas volume jauh lebih besar daripada IM dan ID.",
      ],
      limitations: [
        "Absorpsi dapat terganggu pada hewan syok/hipotermia karena vasokonstriksi perifer.",
        "Tidak cocok untuk larutan iritan atau pH ekstrem (berisiko abses/nekrosis kulit).",
      ],
      potentialComplications: [
        "Penghantaran terlalu dangkal menjadi intradermal (ID) atau terlalu dalam menembus otot/menembus sisi lain lipatan kulit.",
        "Kebocoran larutan keluar melalui titik masuk.",
        "Iritasi lokal atau granuloma pada injeksi berulang di satu titik.",
      ],
      animalWelfare:
        "Rotasikan lokasi antara tengkuk dan sisi panggul bila dilakukan dosis berulang, pastikan suhu larutan mendekati suhu ruang/tubuh, dan pantau integritas kulit pasca-prosedur.",
      references: [
        "Turner PV et al. (2011). JAALAS, 50(5): 600–613.",
        "NC3Rs — Procedures with Care: Subcutaneous Injection in Rats and Mice.",
        "CCAC Guidelines on Rats (2022) & Laporan Praktikum Farmakologi FFUI (2025).",
      ],
    },
    animationStages: [
      {
        stageNumber: 1,
        stageCategory: "Persiapan",
        title: "Persiapan Sediaan Non-Iritan & Area Tengkuk",
        anatomicalRegionId: "sc_prep",
        anatomicalLabel: "Area Tengkuk / Interscapular",
        shortDescription: "Siapkan larutan steril suhu ruang dan identifikasi area kulit longgar di tengkuk atau panggul.",
        scientificExplanation: "Larutan dingin atau iritan memicu vasokonstriksi lokal dan rasa tidak nyaman.",
        safetyConsideration: "Ikuti batas volume dan ukuran peralatan sesuai SOP/protokol IACUC institusi.",
        progressPercent: 20,
      },
      {
        stageNumber: 2,
        stageCategory: "Identifikasi Anatomis",
        title: "Konsep Ruang Lipatan Kulit (Subcutaneous Space)",
        anatomicalRegionId: "skin_tent",
        anatomicalLabel: "Lipatan Kulit (Tenting) di Atas Otot Punggung",
        shortDescription: "Visualisasi memperlihatkan pengangkatan lembut kulit tengkuk yang memisahkan lapisan kulit dari otot di bawahnya.",
        scientificExplanation: "Struktur kulit rodensia yang longgar membentuk kantong segitiga ruang subkutan.",
        safetyConsideration: "Jangan menarik kulit terlalu keras karena membatasi pernapasan atau melukai hewan.",
        progressPercent: 40,
      },
      {
        stageNumber: 3,
        stageCategory: "Konsep Administrasi",
        title: "Penghantaran ke Jaringan Hipodermis",
        anatomicalRegionId: "subcutis_layer",
        anatomicalLabel: "Jaringan Subkutan (Hipodermis)",
        shortDescription: "Animasi cross-section memperlihatkan zat dilepaskan ke ruang subkutan longgar di bawah dermis dan di atas otot rangka.",
        scientificExplanation: "Molekul obat berdifusi perlahan dari depot subkutan menuju kapiler darah dan limfe.",
        safetyConsideration: "Pastikan tidak menembus sisi berlawanan lipatan kulit (through-and-through) pada praktik nyata.",
        progressPercent: 65,
      },
      {
        stageNumber: 4,
        stageCategory: "Observasi Pasca-Administrasi",
        title: "Pemantauan Tonjolan Halus & Tidak Ada Kebocoran",
        anatomicalRegionId: "post_sc",
        anatomicalLabel: "Area Tengkuk Pasca-SC",
        shortDescription: "Setelah kulit dilepaskan, tonjolan cairan di bawah kulit perlahan merata tanpa kebocoran keluar atau pendarahan.",
        scientificExplanation: "Tonjolan lunak subkutan yang berangsur hilang menunjukkan dispersi fisiologis ke jaringan.",
        safetyConsideration: "Amati bila hewan menggaruk berlebih yang menandakan iritasi lokal.",
        progressPercent: 85,
      },
      {
        stageNumber: 5,
        stageCategory: "Dokumentasi",
        title: "Dokumentasi Lokasi Rotasi & Onset",
        anatomicalRegionId: "doc",
        anatomicalLabel: "Log Praktikum SC",
        shortDescription: "Catat lokasi anatomis (tengkuk/flank kiri/kanan), volume, serta waktu timbulnya efek.",
        scientificExplanation: "Membantu rotasi situs pada penelitian multi-dosis.",
        safetyConsideration: "Catat setiap indikasi eritema atau kebocoran larutan.",
        progressPercent: 100,
      },
    ],
    guidedSteps: [
      { step: 1, title: "Pendahuluan", summary: "Mengenal rute Subkutan sebagai rute parenteral bertahap yang ramah kesejahteraan hewan." },
      { step: 2, title: "Pengenalan Anatomi", summary: "Membedakan epidermis/dermis, ruang subkutan (hipodermis), dan fasia otot punggung." },
      { step: 3, title: "Pengenalan Peralatan", summary: "Memahami pemilihan sediaan non-iritan dan peralatan sesuai SOP." },
      { step: 4, title: "Penanganan & Kesejahteraan", summary: "Mempelajari rotasi titik pemberian dan pencegahan penarikan kulit berlebih." },
      { step: 5, title: "Demonstrasi Animasi", summary: "Mengamati visualisasi tenting kulit & penyebaran cairan di lapisan hipodermis." },
      { step: 6, title: "Interpretasi PK", summary: "Memahami mengapa absorpsi SC bertahap dibanding IV dan IP." },
      { step: 7, title: "Evaluasi Pemahaman", summary: "Menyelesaikan kuis lapisan subkutan dan perbandingan rute." },
    ],
    commonErrorCase: {
      scenario: "Cairan terlihat membasahi bulu di sisi lain lipatan kulit tengkuk setelah penyuntikan.",
      errorDescription: "Kesalahan penembusan ganda (menembus lapisan kulit di sisi berlawanan).",
      whyHarmful: "Dosis yang diharapkan tidak masuk ke tubuh hewan sehingga data farmakokinetik tidak valid.",
      correctPrinciple: "Pahami batas anatomi kantong subkutan pada penampang jaringan dan ikuti pelatihan supervisi sebelum praktik nyata.",
    },
    quizQuestions: [
      {
        id: "q-sc-1",
        category: "Lapisan Jaringan",
        question: "Di lapisan jaringan manakah zat obat ditempatkan pada rute Subkutan (SC)?",
        options: [
          { key: "A", text: "Jaringan ikat longgar / hipodermis tepat di bawah dermis dan di atas fasia otot", isCorrect: true },
          { key: "B", text: "Di dalam lumen vena lateralis ekor", isCorrect: false },
          { key: "C", text: "Di dalam lapisan epidermis paling luar saja", isCorrect: false },
        ],
        explanation: "Rute SC menargetkan ruang hipodermis/subkutan di antara dermis dan lapisan otot rangka.",
      },
    ],
  },
  {
    id: "id",
    shortCode: "ID",
    name: "Intradermal Administration (ID)",
    indonesianName: "Administrasi Intradermal (Lapisan Dermis)",
    targetCompartment: "Lapisan Dermis Kulit",
    targetLayer: "skin_cross_section",
    recommendedView: "posterior",
    hotspotPos: {
      lateral: { x: 265, y: 120 },
      anterior: { x: 160, y: 135 },
      posterior: { x: 175, y: 145 },
      closeup: { x: 165, y: 120 },
    },
    equipmentConcept: "Pencukuran bulu area punggung dengan hati-hati + spuit mikro volume sangat kecil sesuai SOP.",
    maxRefVolumeRat: "Sangat kecil sesuai protokol imunologi/SOP institusi (umumnya mikro-volume ~0,05 mL)",
    maxRefVolumeMouse: "Mikro-volume sesuai protokol SOP institusi (~0,02–0,05 mL)",
    pkProfile: {
      ka: 0.75,
      f: 0.6,
      onsetSummary: "Lambat dengan retensi lokal tinggi di dermis",
      bioavailabilityRange: "Bervariasi; fokus utama pada respons imun/lokal kulit",
      firstPass: "Tidak melewati hati pada fase paparan awal.",
      effectScope: "Lokal di kulit / sistem imun kelenjar getah bening regional.",
    },
    learningObjectives: [
      "Membedakan lapisan Dermis (target ID: munculnya wheal/bleb tegas) dengan Hipodermis (target SC).",
      "Memahami tujuan penggunaan rute ID (uji alergi/hipersensitivitas, imunologi, dan evaluasi vaksin).",
      "Memahami keterbatasan volume mikro dan pencegahan ulserasi kulit.",
    ],
    learningPanel: {
      definition:
        "Administrasi Intradermal (ID) adalah penghantaran zat dalam volume sangat kecil tepat ke dalam lapisan **dermis** kulit (di antara epidermis dan jaringan subkutan). Ciri keberhasilan konseptualnya adalah terbentuknya gelembung/peninggian kecil terbatas (*bleb* atau *wheal*) pada kulit.",
      anatomicalLocation:
        "Lapisan dermis pada kulit punggung atau abdomen yang telah dicukur rapi tanpa melukai kulit; dermis jauh lebih tipis daripada jaringan subkutan dan padat akan serabut kolagen serta sel dendritik/imun.",
      purpose:
        "Banyak dipakai dalam studi imunologi, pengujian vaksin, uji sensitivitas/alergi kulit, serta penelitian respons inflamasi lokal.",
      pharmacologicalImplications: {
        absorption: "Lambat karena tekanan jaringan dermis padat dan aliran darah lebih terbatas dibanding otot.",
        bioavailability: "Bervariasi; sering dioptimalkan untuk paparan lokal ke sel penyaji antigen (Langerhans/dendritik) dan drainase limfatik.",
        onset: "Respon lokal muncul bertahap; efek sistemik lambat.",
        distribution: "Tertahan sementara di dermis lalu mengalir perlahan melalui kapiler limfatik.",
        firstPassMetabolism: "Tidak mengalami First-Pass Metabolism awal.",
        localVsSystemic: "Terutama efek lokal atau imunologis regional.",
      },
      advantages: [
        "Ideal untuk pengamatan visual reaksi kulit lokal (eritema, indurasi).",
        "Paparan langsung ke sistem imun kulit dengan dosis antigen kecil.",
      ],
      limitations: [
        "Kapasitas volume sangat kecil; teknik sangat sensitif terhadap ketebalan kulit rodentia.",
        "Mudah meleset masuk ke ruang subkutan jika kedalaman terlalu dalam.",
      ],
      potentialComplications: [
        "Ulserasi, nekrosis kulit, atau abses bila volume terlalu besar atau bahan bersifat kaustik.",
        "Kegagalan pembentukan *bleb* akibat penetrasi ke ruang subkutan.",
      ],
      animalWelfare:
        "Pencukuran rambut harus dilakukan dengan alat cukur halus tanpa menyebabkan luka lecet. Pantau skor iritasi/eritema secara berkala dan tentukan batas endpoint manusiawi pada protokol etik.",
      references: [
        "Turner PV et al. (2011). JAALAS, 50(5): 600–613.",
        "CCAC Guidelines on Rats (2022) & OECD Guidelines for Dermal/Intradermal Studies.",
      ],
    },
    animationStages: [
      {
        stageNumber: 1,
        stageCategory: "Persiapan",
        title: "Persiapan Area Kulit Punggung Tanpa Luka",
        anatomicalRegionId: "id_prep",
        anatomicalLabel: "Kulit Punggung Terbuka",
        shortDescription: "Area pengamatan kulit dipersiapkan dengan pencukuran lembut agar visibilitas dermis jelas tanpa abrasi.",
        scientificExplanation: "Abrasi epidermis mengacaukan pembacaan skor inflamasi/eritema kulit.",
        safetyConsideration: "Volume mikro dan teknik khusus ID wajib mengikuti SOP institusi yang disetujui.",
        progressPercent: 20,
      },
      {
        stageNumber: 2,
        stageCategory: "Identifikasi Anatomis",
        title: "Membedakan Lapisan Dermis vs Subkutan",
        anatomicalRegionId: "dermis_layer",
        anatomicalLabel: "Epidermis → Dermis (Target ID) → Subkutan",
        shortDescription: "Cross-section memperlihatkan ketebalan dermis yang tipis tepat di bawah epidermis dan kaya sel imun.",
        scientificExplanation: "Dermis mengandung jaringan ikat padat yang menahan cairan membentuk elevasi kecil (*bleb*).",
        safetyConsideration: "Bila cairan masuk ke subkutan longgar di bawahnya, *bleb* tidak akan terbentuk.",
        progressPercent: 40,
      },
      {
        stageNumber: 3,
        stageCategory: "Konsep Administrasi",
        title: "Pembentukan Depot Mikro di Lapisan Dermis",
        anatomicalRegionId: "id_bleb",
        anatomicalLabel: "Kompartemen Dermis (Bleb / Wheal)",
        shortDescription: "Animasi memperlihatkan depot mikro tertahan di lapisan dermis sehingga permukaan kulit sedikit terangkat terbatas.",
        scientificExplanation: "Tahanan matriks kolagen dermis membatasi penyebaran cepat dan memfasilitasi interaksi dengan sel imun dermal.",
        safetyConsideration: "Jangan memaksakan volume besar yang dapat merusak mikrosirkulasi kulit dan memicu nekrosis.",
        progressPercent: 65,
      },
      {
        stageNumber: 4,
        stageCategory: "Observasi Pasca-Administrasi",
        title: "Evaluasi Integritas Kulit & Skor Reaksi Lokal",
        anatomicalRegionId: "post_id",
        anatomicalLabel: "Lokasi Paparan Dermis",
        shortDescription: "Amati ukuran elevasi awal dan pantau perkembangan eritema atau edema sesuai jadwal studi.",
        scientificExplanation: "Pengukuran diameter reaksi lokal merupakan luaran utama uji hipersensitivitas/imunologi.",
        safetyConsideration: "Cegah garukan/trauma sekunder dan terapkan endpoint etik bila muncul ulkus.",
        progressPercent: 85,
      },
      {
        stageNumber: 5,
        stageCategory: "Dokumentasi",
        title: "Dokumentasi Diameter & Skor Reaksi",
        anatomicalRegionId: "doc",
        anatomicalLabel: "Log Pengamatan ID",
        shortDescription: "Catat koordinat lokasi punggung, status pembentukan bleb, dan skor reaksi kulit berkala.",
        scientificExplanation: "Menjamin pemetaan akurat saat menguji lebih dari satu titik kontrol/perlakuan.",
        safetyConsideration: "Laporkan setiap reaksi jaringan berlebih ke tim etik/dokter hewan.",
        progressPercent: 100,
      },
    ],
    guidedSteps: [
      { step: 1, title: "Pendahuluan", summary: "Mengenal rute Intradermal untuk kajian imunologi, vaksin, dan sensitivitas kulit." },
      { step: 2, title: "Pengenalan Anatomi", summary: "Mempelajari lapisan epidermis, dermis, dan perbedaannya dengan ruang subkutan." },
      { step: 3, title: "Pengenalan Peralatan", summary: "Memahami kebutuhan volume mikro dan penyiapan kulit non-traumatik." },
      { step: 4, title: "Penanganan & Kesejahteraan", summary: "Memantau eritema/ulserasi kulit sesuai batasan etik penelitian." },
      { step: 5, title: "Demonstrasi Animasi", summary: "Mengamati visualisasi penampang kulit dan retensi depot mikro di dermis." },
      { step: 6, title: "Interpretasi PK", summary: "Memahami retensi lokal dermis vs absorpsi sistemik." },
      { step: 7, title: "Evaluasi Pemahaman", summary: "Menyelesaikan kuis perbedaan lapisan ID vs SC." },
    ],
    commonErrorCase: {
      scenario: "Tidak terbentuk peninggian kulit terbatas (*bleb*) saat administrasi ID dan cairan menyebar cepat di bawah kulit.",
      errorDescription: "Penghantaran melampaui dermis masuk ke kompartemen subkutan (SC).",
      whyHarmful: "Mengakibatkan paparan antigen/zat uji tidak tertahan di sel imun dermis sehingga hasil uji lokal tidak valid.",
      correctPrinciple: "Bedakan struktur kedalaman dermis vs hipodermis melalui simulasi anatomi dan lakukan latihan praktis hanya di bawah supervisi terlatih.",
    },
    quizQuestions: [
      {
        id: "q-id-1",
        category: "Lapisan Jaringan",
        question: "Ciri visual konseptual yang membedakan penempatan tepat di lapisan Dermis (ID) dibanding Subkutan (SC) adalah:",
        options: [
          { key: "A", text: "Terbentuknya peninggian kecil terbatas (bleb/wheal) di permukaan kulit karena matriks dermis padat.", isCorrect: true },
          { key: "B", text: "Cairan langsung mengalir ke rongga perut.", isCorrect: false },
          { key: "C", text: "Terjadinya vasodilatasi ekor.", isCorrect: false },
        ],
        explanation: "Jaringan kolagen dermis yang padat menahan volume mikro sementara sehingga membentuk bleb terbatas.",
      },
    ],
  },
  {
    id: "topical",
    shortCode: "TOP",
    name: "Topical / Transdermal Administration",
    indonesianName: "Administrasi Topikal / Transdermal",
    targetCompartment: "Permukaan Kulit (Epidermis / Stratum Korneum) atau Mukosa",
    targetLayer: "skin_cross_section",
    recommendedView: "posterior",
    hotspotPos: {
      lateral: { x: 270, y: 112 },
      anterior: { x: 160, y: 120 },
      posterior: { x: 148, y: 135 },
      closeup: { x: 160, y: 112 },
    },
    equipmentConcept: "Sediaan krim, gel, salep, larutan oles, atau patch transdermal pada kulit punggung yang dicukur.",
    maxRefVolumeRat: "Aplikasi tipis terukur pada luas area kulit tetap (sesuai formulasi/SOP)",
    maxRefVolumeMouse: "Aplikasi tipis terukur dengan pencegahan hewan menjilat lokasi aplikasi",
    pkProfile: {
      ka: 0.45,
      f: 0.4,
      onsetSummary: "Lambat (30–120 menit; dibatasi difusi menembus stratum korneum)",
      bioavailabilityRange: "Rendah (efek lokal) hingga 85%–≤100% (sistemik via patch transdermal terformulasi)",
      firstPass: "Menghindari First-Pass Metabolism hepatik.",
      effectScope: "Lokal pada kulit/mukosa atau sistemik pelepasan lambat (transdermal).",
    },
    learningObjectives: [
      "Memahami peran stratum korneum sebagai sawar utama permeasi kulit.",
      "Membedakan efek topikal lokal (krim/gel) dan penghantaran sistemik lambat (patch transdermal).",
      "Memahami pencegahan konsumsi oral tidak disengaja (grooming/menjilat) pada hewan uji.",
    ],
    learningPanel: {
      definition:
        "Administrasi Topikal adalah pengolesan atau penempelan sediaan farmasi (krim, gel, salep, patch) pada permukaan kulit atau membran mukosa (mata/hidung) untuk bekerja secara lokal maupun terabsorpsi perlahan ke sirkulasi sistemik (transdermal).",
      anatomicalLocation:
        "Permukaan epidermis (stratum korneum) pada punggung atas/tengkuk (area yang sulit dijangkau mulut hewan saat *grooming*), atau permukaan okular/mukosa sesuai indikasi studi.",
      purpose:
        "Mengevaluasi formulasi semisolid (efektivitas antiinflamasi lokal, penyembuhan luka, iritasi dermal) maupun kinetika pelepasan lambat sistem transdermal.",
      pharmacologicalImplications: {
        absorption: "Mengikuti hukum difusi Fick menembus stratum korneum yang bersifat lipofilik.",
        bioavailability: "Sangat bervariasi; rendah untuk efek lokal kulit, namun dapat mencapai 85%–≤100% pada patch transdermal tertentu (laporan FFUI).",
        onset: "Paling lambat untuk efek sistemik, tetapi memiliki durasi kerja yang panjang.",
        distribution: "Bila menembus dermis, masuk ke kapiler dermal menuju sirkulasi sistemik.",
        firstPassMetabolism: "Tidak mengalami First-Pass Metabolism hati.",
        localVsSystemic: "Dapat dirancang untuk efek lokal saja maupun sistemik berkelanjutan.",
      },
      advantages: [
        "Non-invasif, bebas nyeri suntikan, dan menghindari first-pass metabolism.",
        "Durasi kerja panjang dan mudah dihentikan dengan membersihkan permukaan kulit.",
      ],
      limitations: [
        "Permeasi dibatasi oleh ketebalan stratum korneum dan sifat fisikokimia obat (log P, BM).",
        "Hewan pengerat cenderung menjilati sediaan (*grooming*) sehingga berisiko berubah menjadi paparan oral.",
      ],
      potentialComplications: [
        "Dermatitis kontak, iritasi kulit, atau eritema akibat eksipien/enhancer permeasi.",
        "Paparan oral sekunder apabila hewan menjilat area aplikasi yang tidak terlindungi.",
      ],
      animalWelfare:
        "Pilih lokasi aplikasi di area punggung atas yang sulit dijangkau lidah, kandangkan terpisah sementara bila perlu, atau gunakan penutup oklusif aman tanpa menghambat gerak serta pernapasan.",
      references: [
        "Turner PV et al. (2011). JAALAS, 50(5): 600–613.",
        "Laporan Praktikum Farmakologi FFUI (2025): Transdermal & Topikal.",
        "OECD Test Guideline 404 / 428 (Dermal Absorption & Irritation).",
      ],
    },
    animationStages: [
      {
        stageNumber: 1,
        stageCategory: "Persiapan",
        title: "Penyiapan Area Punggung Atas Non-Grooming",
        anatomicalRegionId: "top_prep",
        anatomicalLabel: "Kulit Punggung Atas",
        shortDescription: "Siapkan area kulit utuh di punggung bagian atas untuk mengurangi risiko hewan menjilat sediaan.",
        scientificExplanation: "Kulit yang tergores saat pencukuran akan meningkatkan absorpsi secara artifisial.",
        safetyConsideration: "Periksa keutuhan kulit sebelum mengoleskan sediaan topikal.",
        progressPercent: 20,
      },
      {
        stageNumber: 2,
        stageCategory: "Identifikasi Anatomis",
        title: "Struktur Sawar Stratum Korneum",
        anatomicalRegionId: "stratum_corneum",
        anatomicalLabel: "Stratum Korneum → Epidermis → Dermis",
        shortDescription: "Penampang kulit menunjukkan lapisan tanduk (stratum korneum) sebagai pengatur laju difusi pasif.",
        scientificExplanation: "Susunan lipid interseluler stratum korneum membatasi molekul hidrofilik besar.",
        safetyConsideration: "Hindari penggunaan pelarut organik keras yang merusak sawar kulit.",
        progressPercent: 40,
      },
      {
        stageNumber: 3,
        stageCategory: "Konsep Administrasi",
        title: "Aplikasi Merata & Difusi Lapisan Kulit",
        anatomicalRegionId: "dermal_diffusion",
        anatomicalLabel: "Difusi Topikal / Transdermal",
        shortDescription: "Animasi menampilkan lapisan gel/patch di permukaan epidermis dan pergerakan molekul secara bertahap ke kapiler dermis.",
        scientificExplanation: "Penghantaran transdermal memintas hati dan menghasilkan profil kadar plasma yang landai namun tahan lama.",
        safetyConsideration: "Gunakan sarung tangan pelindung agar peneliti tidak ikut terpapar zat aktif.",
        progressPercent: 65,
      },
      {
        stageNumber: 4,
        stageCategory: "Observasi Pasca-Administrasi",
        title: "Pemantauan Iritasi Kulit & Perilaku Grooming",
        anatomicalRegionId: "post_top",
        anatomicalLabel: "Observasi Permukaan Kulit",
        shortDescription: "Amati adanya kemerahan (eritema), pembengkakan (edema), serta pastikan hewan tidak menjilati area oles.",
        scientificExplanation: "Pencegahan *grooming* menjaga validitas rute agar tidak tercampur absorpsi oral.",
        safetyConsideration: "Bersihkan sediaan segera bila terjadi reaksi iritasi akut sesuai protokol.",
        progressPercent: 85,
      },
      {
        stageNumber: 5,
        stageCategory: "Dokumentasi",
        title: "Dokumentasi Luas Area, Dosis & Waktu Paparan",
        anatomicalRegionId: "doc",
        anatomicalLabel: "Log Formulasi Topikal",
        shortDescription: "Catat luas permukaan aplikasi (cm²), konsentrasi sediaan, lama kontak, dan skor kondisi kulit.",
        scientificExplanation: "Fluks permeasi berbanding lurus dengan luas area dan gradien konsentrasi.",
        safetyConsideration: "Catat waktu pelepasan atau pembersihan sisa sediaan.",
        progressPercent: 100,
      },
    ],
    guidedSteps: [
      { step: 1, title: "Pendahuluan", summary: "Membedakan tujuan topikal lokal vs sistemik transdermal." },
      { step: 2, title: "Pengenalan Anatomi", summary: "Memahami stratum korneum, epidermis, dan kapiler dermis pada kulit tikus/mencit." },
      { step: 3, title: "Pengenalan Peralatan", summary: "Mengenal sediaan krim, gel, salep, dan patch transdermal terukur." },
      { step: 4, title: "Penanganan & Kesejahteraan", summary: "Mencegah iritasi dermal dan perilaku menjilat (grooming) sediaan." },
      { step: 5, title: "Demonstrasi Animasi", summary: "Menjalankan animasi difusi pasif dari permukaan kulit ke dermis." },
      { step: 6, title: "Interpretasi PK", summary: "Menganalisis onset lambat dengan durasi panjang tanpa first-pass metabolism." },
      { step: 7, title: "Evaluasi Pemahaman", summary: "Menyelesaikan kuis permeasi kulit & keselamatan topikal." },
    ],
    commonErrorCase: {
      scenario: "Mengoleskan krim uji di perut atau kaki tanpa perlindungan sehingga langsung dijilat habis oleh mencit.",
      errorDescription: "Kontaminasi rute menjadi paparan oral tidak terkontrol (*oral ingestion via grooming*).",
      whyHarmful: "Mengacaukan data farmakokinetik topikal dan berisiko menimbulkan toksisitas oral dari bahan khusus topikal.",
      correctPrinciple: "Aplikasikan pada punggung atas/tengkuk yang tidak terjangkau mulut dan lakukan pemantauan pasca-aplikasi.",
    },
    quizQuestions: [
      {
        id: "q-top-1",
        category: "Farmakokinetik",
        question: "Keuntungan farmakokinetik utama sistem penghantaran patch transdermal dibandingkan rute oral adalah:",
        options: [
          { key: "A", text: "Menghindari First-Pass Metabolism di hati dan memberikan pelepasan obat yang stabil lebih lama.", isCorrect: true },
          { key: "B", text: "Menghasilkan onset <1 menit seperti injeksi intravena.", isCorrect: false },
          { key: "C", text: "Menempatkan obat langsung ke rongga peritoneum.", isCorrect: false },
        ],
        explanation: "Obat yang menembus dermis masuk ke kapiler kulit menuju sirkulasi sistemik tanpa melalui vena porta hepatika.",
      },
    ],
  },
  {
    id: "inhalation",
    shortCode: "INH",
    name: "Inhalation Administration",
    indonesianName: "Administrasi Inhalasi (Saluran Napas & Paru-Paru)",
    targetCompartment: "Bronkiolus & Epitel Alveoli Paru-Paru",
    targetLayer: "gi_tract",
    recommendedView: "lateral",
    hotspotPos: {
      lateral: { x: 185, y: 122 },
      anterior: { x: 160, y: 118 },
      posterior: { x: 160, y: 110 },
      closeup: { x: 175, y: 125 },
    },
    equipmentConcept: "Ruang inhalasi terkontrol (whole-body / nose-only chamber), nebulizer aerosol ukuran mikron.",
    maxRefVolumeRat: "Dosis dihitung berdasarkan konsentrasi aerosol udara ruang (mg/L) & durasi paparan sesuai SOP",
    maxRefVolumeMouse: "Mengikuti kalibrasi aliran udara & konsentrasi chamber protokol IACUC",
    pkProfile: {
      ka: 8.5,
      f: 0.7,
      onsetSummary: "Sangat cepat (hampir setara IV karena luas permukaan alveoli sangat besar)",
      bioavailabilityRange: "5% – <100% (bergantung ukuran droplet/partikel & deposisi paru)",
      firstPass: "Menghindari First-Pass Metabolism hati untuk efek lokal paru maupun sistemik cepat.",
      effectScope: "Lokal pada saluran napas (bronkodilator) atau sistemik sangat cepat (anestesi inhalasi).",
    },
    learningObjectives: [
      "Memahami anatomi saluran napas rodentia (hidung — obligat nasal breather — trakea, bronkus, hingga alveoli).",
      "Menjelaskan pengaruh luas permukaan alveoli yang tipis dan sangat tervaskularisasi terhadap kecepatan absorpsi.",
      "Mengenali bahaya paparan aerosol bagi peneliti dan pentingnya sistem ventilasi/scavenging.",
    ],
    learningPanel: {
      definition:
        "Administrasi Inhalasi adalah penghantaran zat aktif berbentuk gas, uap volatil, atau aerosol mikron melalui sistem pernapasan menuju bronkiolus dan epitel alveoli paru-paru.",
      anatomicalLocation:
        "Rongga hidung (tikus & mencit adalah *obligate nasal breathers* / bernapas wajib melalui hidung) → nasofaring → laring → trakea → bronkus → bronkiolus → alveoli paru yang dikelilingi kapiler pulmoner.",
      purpose:
        "Digunakan untuk anestesi inhalasi (isofluran), uji obat asma/PPOK lokal di paru, atau studi toksikologi inhalasi aerosol.",
      pharmacologicalImplications: {
        absorption: "Sangat cepat melintasi membran alveolar-kapiler yang sangat tipis (~0,5 µm) dengan luas permukaan besar.",
        bioavailability: "5% hingga <100% (laporan FFUI); sebagian partikel besar tertahan di saluran napas atas lalu tertelan.",
        onset: "Sangat cepat, efek sistemik hampir menyamai rute intravena.",
        distribution: "Dari kapiler paru langsung menuju atrium-ventrikel kiri jantung dan beredar ke seluruh tubuh.",
        firstPassMetabolism: "Tidak mengalami First-Pass Metabolism hepatik sebelum mencapai sirkulasi arteri sistemik.",
        localVsSystemic: "Dapat bekerja lokal pada reseptor bronkus atau sistemik cepat.",
      },
      advantages: [
        "Onset sangat cepat tanpa perlu akses vaskular (jarum).",
        "Dosis efek lokal paru tinggi dengan paparan sistemik lebih rendah untuk obat respirasi.",
      ],
      limitations: [
        "Membutuhkan chamber inhalasi, nebulizer terkalibrasi, dan sistem penyaring/scavenging limbah gas.",
        "Ketepatan dosis terserap sulit diprediksi persis karena bergantung laju napas dan ukuran partikel aerosol (1–5 µm).",
      ],
      potentialComplications: [
        "Hipoksia, iritasi mukosa saluran napas, atau bronkospasme.",
        "Paparan gas/aerosol berbahaya kepada peneliti jika chamber bocor.",
      ],
      animalWelfare:
        "Pastikan aliran oksigen/udara memadai dalam chamber, cegah hipoksia atau penumpukan CO2, serta pantau frekuensi napas dan warna mukosa (telinga/kaki merah muda) secara kontinu.",
      references: [
        "Turner PV et al. (2011). JAALAS, 50(5): 600–613.",
        "CCAC Guidelines on Rats (2022) & Laporan Praktikum Farmakologi FFUI (2025).",
      ],
    },
    animationStages: [
      {
        stageNumber: 1,
        stageCategory: "Persiapan",
        title: "Kalibrasi Chamber Inhalasi & Ventilasi Scavenging",
        anatomicalRegionId: "inh_prep",
        anatomicalLabel: "Chamber Aerosol & Aliran Udara",
        shortDescription: "Periksa segel chamber, aliran oksigen/udara pembawa, dan penangkap gas sisa demi keamanan hewan dan peneliti.",
        scientificExplanation: "Aliran udara terkalibrasi mencegah akumulasi CO2 dan menjaga ukuran droplet aerosol tetap stabil.",
        safetyConsideration: "Prosedur inhalasi harus dijalankan di lemari asam atau sistem scavenging tertutup.",
        progressPercent: 20,
      },
      {
        stageNumber: 2,
        stageCategory: "Identifikasi Anatomis",
        title: "Saluran Napas Rodensia (Obligate Nasal Breather)",
        anatomicalRegionId: "airway_path",
        anatomicalLabel: "Rongga Hidung → Trakea → Bronkus → Alveoli",
        shortDescription: "Sorot lintasan respirasi dari rongga hidung turun melalui trakea menuju kedua lobus paru.",
        scientificExplanation: "Tikus dan mencit bernapas hampir eksklusif melalui hidung sehingga penyaringan konka nasal memengaruhi deposisi partikel besar.",
        safetyConsideration: "Jangan menutup lubang hidung hewan selama paparan.",
        progressPercent: 40,
      },
      {
        stageNumber: 3,
        stageCategory: "Konsep Administrasi",
        title: "Deposisi Aerosol & Pertukaran Membran Alveolar-Kapiler",
        anatomicalRegionId: "alveoli",
        anatomicalLabel: "Epitel Alveoli Paru-Paru",
        shortDescription: "Animasi memperlihatkan partikel mikron mencapai alveoli dan berdifusi cepat melewati epitel tipis ke kapiler pulmoner.",
        scientificExplanation: "Luas permukaan alveoli yang masif menghasilkan kecepatan absorpsi mendekati rute IV.",
        safetyConsideration: "Pantau kedalaman anestesi atau tanda iritasi bronkus secara kontinu.",
        progressPercent: 65,
      },
      {
        stageNumber: 4,
        stageCategory: "Observasi Pasca-Administrasi",
        title: "Pemulihan di Udara Segar & Pemantauan Napas",
        anatomicalRegionId: "post_inh",
        anatomicalLabel: "Pemulihan Respirasi",
        shortDescription: "Pindahkan hewan ke udara ruang bersih dan amati frekuensi pernapasan hingga kembali normal stabil.",
        scientificExplanation: "Eliminasi agen volatil melalui paru juga berlangsung cepat setelah paparan dihentikan.",
        safetyConsideration: "Jaga suhu tubuh tetap hangat selama masa pemulihan bila menggunakan agen sedatif/anestetik.",
        progressPercent: 85,
      },
      {
        stageNumber: 5,
        stageCategory: "Dokumentasi",
        title: "Pencatatan Konsentrasi Chamber & Durasi Paparan",
        anatomicalRegionId: "doc",
        anatomicalLabel: "Log Paparan Inhalasi",
        shortDescription: "Catat konsentrasi aerosol/uap, laju alir udara, lama paparan, dan respon fisiologis hewan.",
        scientificExplanation: "Durasi paparan × konsentrasi (C×t) menentukan total dosis inhalasi estimasi.",
        safetyConsideration: "Dokumentasikan setiap tanda batuk, bersin, atau sesak.",
        progressPercent: 100,
      },
    ],
    guidedSteps: [
      { step: 1, title: "Pendahuluan", summary: "Mengenal penghantaran obat melalui saluran napas untuk efek lokal maupun sistemik cepat." },
      { step: 2, title: "Pengenalan Anatomi", summary: "Memahami anatomi hidung, trakea, bronkus, dan alveoli pada tikus/mencit." },
      { step: 3, title: "Pengenalan Peralatan", summary: "Mengenal whole-body/nose-only chamber, nebulizer, dan sistem scavenging." },
      { step: 4, title: "Penanganan & Kesejahteraan", summary: "Mencegah hipoksia, hiperkapnia, dan paparan aerosol pada operator." },
      { step: 5, title: "Demonstrasi Animasi", summary: "Mengamati perjalanan aerosol melewati trakea menuju membran alveoli." },
      { step: 6, title: "Interpretasi PK", summary: "Membandingkan kecepatan onset inhalasi terhadap rute IV dan PO." },
      { step: 7, title: "Evaluasi Pemahaman", summary: "Menjawab kuis fisiologi pernapasan rodentia & keselamatan inhalasi." },
    ],
    commonErrorCase: {
      scenario: "Menempatkan hewan di wadah tertutup rapat tanpa aliran udara segar/oksigen kontinu saat paparan uap/aerosol.",
      errorDescription: "Menyebabkan penumpukan CO2 (hiperkapnia) dan kekurangan oksigen (hipoksia).",
      whyHarmful: "Menimbulkan asfiksia berat dan memalsukan hasil farmakologi akibat stres hipoksik.",
      correctPrinciple: "Gunakan selalu chamber inhalasi terventilasi dengan suplai udara/oksigen terkalibrasi dan sistem pembuangan aman.",
    },
    quizQuestions: [
      {
        id: "q-inh-1",
        category: "Farmakokinetik",
        question: "Mengapa onset kerja obat melalui rute Inhalasi hampir secepat rute Intravena?",
        options: [
          { key: "A", text: "Karena alveoli paru memiliki luas permukaan absorpsi sangat besar, dinding sangat tipis, dan kaya kapiler darah.", isCorrect: true },
          { key: "B", text: "Karena partikel aerosol melewati lambung dan hati terlebih dahulu.", isCorrect: false },
          { key: "C", text: "Karena ukuran partikel >100 µm langsung menembus kulit punggung.", isCorrect: false },
        ],
        explanation: "Membran alveolar-kapiler yang sangat tipis dan tervaskularisasi tinggi memungkinkan difusi instan ke darah arteri.",
      },
    ],
  },
];

export interface ScenarioQuestion {
  id: string;
  scenario: string;
  bestRoute: RouteId;
  options: { routeId: RouteId; label: string }[];
  explanation: string;
}

export const RESEARCH_SCENARIOS: ScenarioQuestion[] = [
  {
    id: "scn-1",
    scenario:
      "Peneliti ingin menentukan Bioavailabilitas Absolut (F) suatu senyawa obat baru dengan memperoleh nilai AUC referensi 100% langsung di sirkulasi sistemik tanpa fase absorpsi.",
    bestRoute: "iv",
    options: [
      { routeId: "iv", label: "Intravena (IV) — Vena lateralis ekor" },
      { routeId: "po", label: "Per Oral (PO) — Campur pakan" },
      { routeId: "topical", label: "Topikal — Krim punggung" },
    ],
    explanation:
      "Rute IV menghasilkan bioavailabilitas 100% (F = 1,0) sehingga AUC_IV menjadi standar pembanding wajib untuk menghitung F absolut (F = AUC_rute_uji / AUC_IV).",
  },
  {
    id: "scn-2",
    scenario:
      "Dalam studi skrining analgetik metode geliat (writhing test) pada mencit, peneliti perlu menginjeksikan 0,25 mL larutan asam asetat 1% ke rongga perut untuk memicu respons geliat dalam beberapa menit.",
    bestRoute: "ip",
    options: [
      { routeId: "im", label: "Intramuskular (IM) — Otot paha" },
      { routeId: "ip", label: "Intraperitoneal (IP) — Kuadran kanan bawah abdomen" },
      { routeId: "id", label: "Intradermal (ID) — Lapisan dermis" },
    ],
    explanation:
      "Rongga peritoneum mampu menerima volume 0,25 mL pada mencit (batas IM mencit hanya ~0,05 mL) dan tepat untuk uji geliat sesuai Penuntun Praktikum Farmakologi FFUI.",
  },
  {
    id: "scn-3",
    scenario:
      "Tim imunologi ingin menguji respons reaksi hipersensitivitas lokal kulit pada punggung tikus dengan membentuk peninggian kulit terbatas (bleb/wheal) menggunakan volume mikro.",
    bestRoute: "id",
    options: [
      { routeId: "id", label: "Intradermal (ID) — Lapisan dermis" },
      { routeId: "sc", label: "Subkutan (SC) — Jaringan longgar tengkuk" },
      { routeId: "gavage", label: "Intragastrik (Gavage) — Sonde lambung" },
    ],
    explanation:
      "Injeksi Intradermal menargetkan lapisan dermis padat yang kaya sel imun kulit dan membentuk bleb lokal untuk pengamatan reaksi kulit.",
  },
  {
    id: "scn-4",
    scenario:
      "Peneliti ingin menguji obat tablet oral pahit dengan dosis akurat 10 mg/kg BB pada waktu t=0 yang seragam, namun obat harus tetap melewati saluran pencernaan.",
    bestRoute: "gavage",
    options: [
      { routeId: "gavage", label: "Intragastrik (Gavage) dengan sonde tumpul" },
      { routeId: "po", label: "PO lewat botol minum ad libitum" },
      { routeId: "iv", label: "Intravena (IV)" },
    ],
    explanation:
      "Gavage intragastrik memastikan seluruh dosis terukur sampai langsung di lambung pada t=0 yang presisi sambil tetap mempertahankan jalur absorpsi GI.",
  },
];
