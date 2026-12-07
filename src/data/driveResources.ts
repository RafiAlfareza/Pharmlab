import { DriveResource } from "@/lib/types";
import { buildDriveEmbedUrl } from "@/lib/utils";

function makeResource(
  id: string,
  courseId: string,
  moduleId: string | undefined,
  title: string,
  resourceType: DriveResource["resourceType"],
  driveId: string,
  description: string,
  isDemo = false
): DriveResource {
  const driveUrl =
    resourceType === "folder"
      ? `https://drive.google.com/drive/folders/${driveId}`
      : `https://drive.google.com/file/d/${driveId}/view`;
  return {
    id,
    courseId,
    moduleId,
    title,
    resourceType,
    description,
    driveUrl,
    driveFileId: driveId,
    embedUrl: buildDriveEmbedUrl(driveUrl, resourceType),
    accessNote:
      "Berkas berasal dari repositori Google Drive Database Prak FFUI. Jika pratinjau terblokir oleh izin akun, klik 'Buka di Google Drive'.",
    isPublicEmbed: true,
    isDemo,
  };
}

export const INITIAL_DRIVE_RESOURCES: DriveResource[] = [
  // Root folder
  makeResource(
    "drv-root",
    "course-afd",
    undefined,
    "Database Prak FFUI (Folder Induk 15 Mata Kuliah)",
    "folder",
    "1sU2jzRZgC1I3I-gsx52wvk-b71Ps0lnX",
    "Direktori induk seluruh materi praktikum, laporan referensi, dan bank soal 15 mata kuliah farmasi.",
    false
  ),
  // 1. AFD
  makeResource(
    "drv-afd-folder",
    "course-afd",
    "mod-afd-1",
    "Folder Praktikum AFD (Analisis Farmasi Dasar)",
    "folder",
    "1T7DQAUD7iU1YtXPwkueGVGg2CraM4oiZ",
    "Kumpulan 6 modul PDF praktikum Analisis Farmasi Dasar.",
    false
  ),
  makeResource(
    "drv-afd-skd",
    "course-afd",
    "mod-afd-1",
    "B_SKD_8.pdf — Sifat Kimia Dasar (Kelarutan & pH)",
    "pdf",
    "1oFUlz8OeZC9qopre7RE06WyJjucux4Me",
    "Laporan praktikum Sifat Kimia Dasar: kelarutan polaritas like dissolves like & derajat keasaman pH vs pKa.",
    false
  ),
  makeResource(
    "drv-afd-1",
    "course-afd",
    "mod-afd-1",
    "B_AUG_8.pdf — Analisis Unsur & Gugus Fungsional",
    "pdf",
    "1mv0_Htej-vQ-JG57hAJZdJo61Dum5xbj",
    "Laporan praktikum Analisis Unsur (N, S, Ca, Halogen) dan Gugus Fungsional (FeCl₃, 2,4-DNP, Fehling, Schiff).",
    false
  ),
  makeResource(
    "drv-afd-pan",
    "course-afd",
    "mod-afd-1",
    "B_PAN_8.pdf — Pemisahan Analitik I & II",
    "pdf",
    "11UP3OymvadM7Rme5HTSxLDtu8fDy14Gq",
    "Laporan praktikum Ekstraksi cair–cair CHCl₃/I₂, rekristalisasi asam benzoat, sentrifugasi, dan filtrasi.",
    false
  ),
  makeResource(
    "drv-afd-des",
    "course-afd",
    "mod-afd-1",
    "B_DES_8.pdf — Destilasi Sederhana & Uji Iodoform",
    "pdf",
    "1cqpkw-xe55_LT-Ml9f_Se3V6XW0VqTV_",
    "Laporan praktikum Destilasi campuran etanol–air, penetapan bobot jenis piknometer, dan konfirmasi iodoform.",
    false
  ),
  makeResource(
    "drv-afd-tfk",
    "course-afd",
    "mod-afd-1",
    "B_TFK_8.pdf — Penetapan Tetapan Fisika",
    "pdf",
    "12kQ0ZjxTZOQHvmy69VlXTP_OjyibGduL",
    "Laporan praktikum Susut Pengeringan, Rotasi Optik 589 nm, Indeks Bias, Suhu Lebur kapiler, dan Bobot Jenis.",
    false
  ),
  makeResource(
    "drv-afd-2",
    "course-afd",
    "mod-afd-1",
    "B_KRO_8.pdf — Kromatografi Kolom & KLT",
    "pdf",
    "1UUf3hFYsGmjfqZos_gffyaC-ewcjQp0V",
    "Laporan praktikum Kromatografi Kolom zat warna (Metil Jingga & Fenolftalein) serta KLT Sulfonamida.",
    false
  ),
  // 2. Anfiskim
  makeResource(
    "drv-anfis-folder",
    "course-anfiskim",
    "mod-anfiskim-hplc",
    "Folder Praktikum Anfiskim (36 Berkas)",
    "folder",
    "1WOzs803RzDcsx6ulwov2cvF3bhNd9e2t",
    "Berisi modul KCKT, UV-Vis, FTIR, GC, KLT Densitometri, Potensiometri, dan kompilasi pre/post-test.",
    false
  ),
  makeResource(
    "drv-anfis-1",
    "course-anfiskim",
    "mod-anfiskim-hplc",
    "C1_KCKT Kuantitatif_Faiza Khairun Nisa.pdf",
    "pdf",
    "1yph3Nted6T0qJp_uEk4xqiIu9pz3KiU4",
    "Laporan dan data kromatogram praktikum KCKT kuantitatif.",
    false
  ),
  makeResource(
    "drv-anfis-2",
    "course-anfiskim",
    "mod-anfiskim-hplc",
    "KCKT Kafein & Parasetamol (21 Feb).pdf",
    "pdf",
    "1Rg0Hcz_Bw7k_aG-niXCU_B9QQuEsEZAB",
    "Data kromatogram KCKT standar Kafein dan Parasetamol.",
    false
  ),
  makeResource(
    "drv-anfis-3",
    "course-anfiskim",
    "mod-anfiskim-uvvis",
    "D2-Spektrofotometri UV-Vis.pdf",
    "pdf",
    "1j9Hq9NqRYHPKme6MuNTVogbTef395KxH",
    "Laporan praktikum Spektrofotometri UV-Vis & kurva kalibrasi.",
    false
  ),
  makeResource(
    "drv-anfis-4",
    "course-anfiskim",
    "mod-anfiskim-uvvis",
    "D2-Spektrofotometri IR (FTIR).pdf",
    "pdf",
    "1j9OILCvOZugk3gAVWJeqixWt9_J5opR4",
    "Materi dan interpretasi spektrum Spektrofotometri Inframerah.",
    false
  ),
  makeResource(
    "drv-anfis-5",
    "course-anfiskim",
    "mod-anfiskim-uvvis",
    "D2-Kromatografi Gas (GC).pdf",
    "pdf",
    "11JaRXxtkx1m4fvdMDP7PKo7qjappXWPq",
    "Referensi praktikum pemisahan menggunakan Kromatografi Gas.",
    false
  ),
  // 3. Farmasetika 1
  makeResource(
    "drv-farset1-folder",
    "course-farset1",
    "mod-farset1-1",
    "Folder Praktikum Farmasetika 1",
    "folder",
    "1ZnuT_nccDdNQjbteIlbxmI8_S9dcnadz",
    "Jurnal kotor praktikum peracikan resep dasar Farmasetika 1.",
    false
  ),
  makeResource(
    "drv-farset1-1",
    "course-farset1",
    "mod-farset1-1",
    "Jurnal Kotor 1 Praktikum Farmasetika 1.pdf",
    "pdf",
    "1ozM6y8x-EIsgLS_NfA5J-cioefYVWW_3",
    "Catatan resep, perhitungan bahan, dan penimbangan peracikan awal.",
    false
  ),
  // 4. Farmakognosi
  makeResource(
    "drv-farkog-folder",
    "course-farkog",
    "mod-farkog-1",
    "Folder Praktikum Farmakognosi (31 Berkas)",
    "folder",
    "14cJJOfC7OveYzcX6QnsYzvN7V73z-WDJ",
    "Berisi Ringkasan Mikroskopik, Materi Mikroskopis 2022, Psidii Folium, Herbarium/Serbuk, dan Quiz.",
    false
  ),
  makeResource(
    "drv-farkog-1",
    "course-farkog",
    "mod-farkog-1",
    "RINGKASAN MIKROSKOPIK.pdf",
    "pdf",
    "1kzPbqumT_SQm8aRospmW4F9Txl5vqUvX",
    "Ringkasan fragmen pengenal mikroskopik serbuk simplisia.",
    false
  ),
  makeResource(
    "drv-farkog-2",
    "course-farkog",
    "mod-farkog-1",
    "Praktikum Farkog_ Psidii Folium A.pdf",
    "pdf",
    "1mbyhzxgwcBO8fsujOlGN3QcCdMsPCszI",
    "Laporan identifikasi makroskopik & mikroskopik Psidii Folium.",
    false
  ),
  makeResource(
    "drv-farkog-3",
    "course-farkog",
    "mod-farkog-1",
    "Materi Mikroskopis Praktikum Farmakognosi 2022.pdf",
    "pdf",
    "1IrdyjZVxs1gMOXrcKQoevmmPKBK_RIGR",
    "Atlas gambar fragmen mikroskopik praktikum Farmakognosi.",
    false
  ),
  // 5. ABBF
  makeResource(
    "drv-abbf-folder",
    "course-abbf",
    "mod-abbf-1",
    "Folder Praktikum ABBF (30 Berkas)",
    "folder",
    "1e0mGD5yuC3s12Aers4TYFXOTZTD469w8",
    "Perhitungan reagen TAB, TBA, Kompleksometri, Argentometri, Redoks, serta laporan sampel ZnO, Asam Sitrat, Klorokuin Fosfat.",
    false
  ),
  makeResource(
    "drv-abbf-1",
    "course-abbf",
    "mod-abbf-1",
    "Titrasi Bebas Air (Klorokuin Fosfat).pdf",
    "pdf",
    "1jASU6syAblfbM_jvqDFC57VKAoLs9pzr",
    "Prosedur dan perhitungan Titrasi Bebas Air sampel Klorokuin Fosfat.",
    false
  ),
  makeResource(
    "drv-abbf-2",
    "course-abbf",
    "mod-abbf-1",
    "Perhitungan Reagen TAB & Redoks ABBF.pdf",
    "pdf",
    "1QsZUOs2JYeumtFG6ByTk0H1zvf6Fid40",
    "Panduan preparasi dan pembakuan larutan baku titrasi redoks & asam-basa.",
    false
  ),
  // 6. Farmasi Fisika
  makeResource(
    "drv-farfis-folder",
    "course-farfis",
    "mod-farfis-1",
    "Folder Praktikum Farmasi Fisika (7 Subfolder Topik)",
    "folder",
    "19naz3w6QFAaJ2T2xWQNIK0cCz52QOKiY",
    "Subfolder Emulsifikasi, Kelarutan, Mikromeritik, Rheologi, Stabilitas & Kinetika Reaksi, Tegangan Permukaan, Uji Disolusi.",
    false
  ),
  makeResource(
    "drv-farfis-1",
    "course-farfis",
    "mod-farfis-1",
    "Prak Farfis.pdf — Buku Penuntun & Modul",
    "pdf",
    "1CxWMVMwWfe9O7wHMJjpBUH6ZWCgzIr3L",
    "Modul terpadu praktikum Farmasi Fisika.",
    false
  ),
  // 7. Mikrobiologi
  makeResource(
    "drv-mikrob-folder",
    "course-mikrob",
    "mod-mikrob-1",
    "Folder Praktikum Mikrobiologi Farmasi (10 PDF)",
    "folder",
    "1BX6D9ZVvOlfWu5IcLf0Q8TJfzC-3GKcP",
    "Modul Sterilisasi, Pewarnaan Gram, Cemaran Mikroba, KHM, Potensi Antibiotik FI VI, Uji Batas Mikroba, Koefisien Fenol, Uji Sterilitas.",
    false
  ),
  makeResource(
    "drv-mikrob-1",
    "course-mikrob",
    "mod-mikrob-1",
    "10_Pewarnaan Gram.pdf",
    "pdf",
    "17ntbKIOtMZhlHBeYAJk0jlyw2OXRSYlp",
    "Panduan praktikum identifikasi bakteri melalui Pewarnaan Gram.",
    false
  ),
  makeResource(
    "drv-mikrob-2",
    "course-mikrob",
    "mod-mikrob-1",
    "10_Penentuan Kadar Hambat Minimal (KHM).pdf",
    "pdf",
    "1N-skbHReCEBuyqbsALKYCuVHK8UDUgU5",
    "Prosedur penentuan KHM antimikroba metode dilusi.",
    false
  ),
  makeResource(
    "drv-mikrob-3",
    "course-mikrob",
    "mod-mikrob-1",
    "10_Uji Sterilitas Sediaan Farmasi dan Alat Kesehatan.pdf",
    "pdf",
    "1n_OB_5fWlkXozCs-z8cnEL4yWDDm09oi",
    "Metode pengujian sterilitas sediaan parenteral sesuai FI VI.",
    false
  ),
  // 8. Teknologi Sediaan Padat
  makeResource(
    "drv-teksol-folder",
    "course-teksol",
    "mod-teksol-1",
    "Folder Praktikum Teknologi Sediaan Padat",
    "folder",
    "1GFkYXSllws5g1PFO_J6sNhbwMnqa26XE",
    "Berisi Formulasi Tablet Metampiron 500 mg dan Uji Disolusi Tablet Loratadine 10 mg.",
    false
  ),
  makeResource(
    "drv-teksol-1",
    "course-teksol",
    "mod-teksol-1",
    "Formulasi & Evaluasi Tablet Metampiron 500 mg.pdf",
    "pdf",
    "1CAOcKacystRjhWBhOwab-MwQGI3-b4gp",
    "Studi formulasi granulasi dan evaluasi tablet Metampiron 500 mg.",
    false
  ),
  makeResource(
    "drv-teksol-2",
    "course-teksol",
    "mod-teksol-1",
    "Laporan Disolusi Tablet Loratadine 10 mg.pdf",
    "pdf",
    "1OrGzGsYD74axDWDZbqdt40McLXOIU9NM",
    "Data uji disolusi tablet Loratadine 10 mg praktikum Teksol.",
    false
  ),
  // 9. Farmakologi
  makeResource(
    "drv-farkol-folder",
    "course-farkol",
    "mod-farkol-1",
    "Folder Praktikum Farmakologi",
    "folder",
    "1jZWp_dLdiKzNzwgCXjcSWfsVNN90QxJ7",
    "Laporan Praktikum Farmakologi (Praktikum 2, 3, dan 6).",
    false
  ),
  makeResource(
    "drv-farkol-1",
    "course-farkol",
    "mod-farkol-1",
    "Praktikum Farmakologi 2.pdf",
    "pdf",
    "16kr1YDnsXbI37JQvL1MesuGuIGj1asSe",
    "Referensi praktikum dosis dan rute pemberian obat Farmakologi.",
    false
  ),
  // 10. Farmakokinetika
  makeResource(
    "drv-farkin-folder",
    "course-farkin",
    "mod-farkin-1",
    "Folder Praktikum Farmakokinetika",
    "folder",
    "1Nd2lP8blY7Ssw1CN5Q2232CvK5WnoxDt",
    "Penuntun Praktikum Farmakokinetika 2024 dan laporan percobaan 1–2.",
    false
  ),
  makeResource(
    "drv-farkin-1",
    "course-farkin",
    "mod-farkin-1",
    "2024_Penuntun praktikum Farmakokinetika.pdf",
    "pdf",
    "13v6YB4LC2ZBT7k1_-0kJcGiZpuFudUHn",
    "Penuntun resmi praktikum Farmakokinetika.",
    false
  ),
  // 11. Semisolid & Cair
  makeResource(
    "drv-semsol-folder",
    "course-semsol",
    "mod-semsol-1",
    "Folder Praktikum Teknologi Semisolid",
    "folder",
    "1_Z1AE_4Ukr00eiPsINRihFNRM_X3_Dhn",
    "Laporan hasil pembuatan Gel dan Emulsi Pencahar.",
    false
  ),
  makeResource(
    "drv-semsol-1",
    "course-semsol",
    "mod-semsol-1",
    "Hasil Gel Kelompok 6_Prak Semsol C.pdf",
    "pdf",
    "1ScXy85Ft8g0EsuOidUG3PMs0oZpeBBY0",
    "Data formulasi dan evaluasi sediaan gel.",
    false
  ),
  makeResource(
    "drv-semsol-2",
    "course-semsol",
    "mod-semsol-1",
    "Emulsi Pencahar_Prak Semsol C.pdf",
    "pdf",
    "15jlN9oVE0fmmhduC0Vw8_TpQXR19iCap",
    "Formulasi dan uji stabilitas fisik sediaan emulsi cair.",
    false
  ),
  // 12. Fitokimia
  makeResource(
    "drv-fitokimia-folder",
    "course-fitokimia",
    "mod-fitokimia-1",
    "Folder Praktikum Fitokimia",
    "folder",
    "1REHzRVL5iwOTwOosxs0c7d-eZTdhEtqk",
    "Laporan praktikum ekstraksi, fraksinasi, dan identifikasi senyawa fitokimia.",
    false
  ),
  makeResource(
    "drv-fitokimia-1",
    "course-fitokimia",
    "mod-fitokimia-1",
    "Laporan Praktikum Fitokimia Lengkap.pdf",
    "pdf",
    "1IatUqqMKvDNod-JhbfosXtSotMlg9v2Z",
    "Referensi alur ekstraksi simplisia hingga uji KLT.",
    false
  ),
  // 13. Farmasetika 2
  makeResource(
    "drv-farset2-folder",
    "course-farset2",
    "mod-farset2-1",
    "Folder Praktikum Farmasetika 2",
    "folder",
    "1ufHQURHDdV8s5b2RjLXDfmRRkAiQww0d",
    "Kumpulan kasus Resep 1–7 dan dokumen Klarifikasi Resep 1–8.",
    false
  ),
  makeResource(
    "drv-farset2-1",
    "course-farset2",
    "mod-farset2-1",
    "Prak Farset 2A_Resep 1-4.pdf",
    "pdf",
    "1qpSNOhBMTYz8We0-fPtNMjFhwKbaB4Ap",
    "Studi kasus resep 1–4 Farmasetika 2 beserta skrining resep.",
    false
  ),
  makeResource(
    "drv-farset2-2",
    "course-farset2",
    "mod-farset2-1",
    "Klarifikasi Resep 1-4 Kelas B.pdf",
    "pdf",
    "1ClLNk0bdSgkxOewfsZJ52mqrooCGECcn",
    "Contoh lembar klarifikasi permasalahan resep dan penyesuaian dosis.",
    false
  ),
  // 14. Teknologi Sediaan Steril
  makeResource(
    "drv-steril-folder",
    "course-steril",
    "mod-steril-1",
    "Folder Praktikum Teknologi Sediaan Steril",
    "folder",
    "1hA9pE7jOOd3At0UFiwjU0heAbb2w05CP",
    "Praformulasi sediaan steril, jurnal kotor, laporan praktikum steril, dan panduan OSCE.",
    false
  ),
  makeResource(
    "drv-steril-1",
    "course-steril",
    "mod-steril-1",
    "Kel 4_Prak Steril D_Praformulasi.pdf",
    "pdf",
    "1-N2n07eNVbd5MY-RHB45OK_B7w8Aj_ZB",
    "Kajian praformulasi zat aktif, stabilitas, isotonisitas, dan metode sterilisasi.",
    false
  ),
  makeResource(
    "drv-steril-2",
    "course-steril",
    "mod-steril-1",
    "Praktikum Steril D.pdf",
    "pdf",
    "1B7kVha5ykDF3v6Z3tYgDTu4vuFU0fsX3",
    "Dokumen panduan & laporan praktikum sediaan steril.",
    false
  ),
  // 15. ASF
  makeResource(
    "drv-asf-folder",
    "course-asf",
    "mod-asf-1",
    "Folder Praktikum ASF (Analisis Sediaan Farmasi)",
    "folder",
    "1zrz_AzytgVhY7dJB1gfQA-AcAbNqWv15",
    "Repositori utama Analisis Sediaan Farmasi.",
    false
  ),
  makeResource(
    "drv-asf-1",
    "course-asf",
    "mod-asf-1",
    "Laporan Praktikum ASF-A 2025 (Subfolder)",
    "folder",
    "1J7Z6PqNp2Tc6wIuZBsRbgTDHaMrIbwsA",
    "Kumpulan laporan penetapan kadar sediaan farmasi jadi.",
    false
  ),
];
