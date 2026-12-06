# PHARMLAB – Virtual Pharmacy Laboratory

**Learn. Simulate. Experiment.**

PHARMLAB adalah platform laboratorium farmasi virtual interaktif berbahasa Indonesia yang dirancang untuk mahasiswa farmasi di seluruh Indonesia.

## Fitur Utama

1. **Sistem Autentikasi & Role-Based Access Control (RBAC)**
   - Mendukung **Supabase Auth + PostgreSQL + RLS** serta **Mode Demo Lokal** otomatis apabila `.env.local` belum diisi.
   - Tiga peran terpisah: **Mahasiswa**, **Dosen**, dan **Administrator**.
   - Mahasiswa memiliki **My Personal Lab Canvas** privat yang terisolasi berdasarkan ID pengguna dan tidak dapat mengakses halaman Admin CMS.

2. **15 Mata Kuliah Praktikum Farmasi & Simulator Khusus**
   - **Analisis Farmasi Dasar**: Neraca analitik virtual, pengenceran labu ukur, flashcards, & kuis.
   - **Analisis Fisikokimia**: Simulator KCKT (HPLC) interaktif dengan puncak kromatogram yang dapat diklik (`tR`, tinggi, luas area, `Rs`), Spektrofotometer UV-Vis, FTIR, dan GC.
   - **Farmasetika 1**: Pembacaan resep bahasa Latin, dekoder singkatan, verifikasi `d.t.d.`, dan peracikan.
   - **Farmakognosi**: Simulator mikroskop virtual (`4x`–`100x`, fokus, iluminasi, geser meja) + identifikasi fragmen *Psidii Folium*, *Curcumae Rhizoma*, dan *Cinnamomi Cortex*.
   - **Analisis Bahan Baku Farmasi (ABBF)**: Simulator titrasi buret & Erlenmeyer real-time (Alkalimetri, Iodimetri, Asidimetri, Titrasi Bebas Air).
   - **Farmasi Fisika**: Simulator Uji Disolusi (USP II), Rheologi, Tegangan Permukaan (CMC), dan Mikromeritik (Indeks Carr & Rasio Hausner).
   - **Mikrobiologi Farmasi**: Pewarnaan Gram 4 tahap, pemilihan media kultur, dan uji KHM / zona hambat ilustratif.
   - **Teknologi Sediaan Padat**: Kalkulator formulasi tablet batch, tahap manufaktur, evaluasi, dan desainer mockup kemasan depan-belakang.
   - **Farmakologi**: Kalkulator konversi dosis hewan–manusia berbasis BSA (`FDA 2005 / Reagan-Shaw Km`) + simulator 8 rute pemberian obat.
   - **Farmakokinetika**: Alur preparasi bioanalisis & simulator kurva ADME 1-kompartemen (`Cmax`, `Tmax`, `AUC`, `t1/2`, `Cl`).
   - **Teknologi Sediaan Semi Solid & Cair**: Formulasi gel/emulsi, perhitungan %, dan mockup kemasan.
   - **Fitokimia**: Alur 11 tahap ekstraksi hingga isolasi, perhitungan % rendemen, dan plat KLT UV 254/366 nm (`Rf`).
   - **Farmasetika 2**: Skrining resep lanjutan, deteksi interaksi obat, dan simulasi role-play PIO.
   - **Teknologi Sediaan Steril**: Zona ruang bersih CPOB Kelas A–D, formulasi parenteral/ophthalmic, dan desain label steril.
   - **Analisis Sediaan Farmasi (ASF)**: Penetapan kadar (assay) sediaan jadi termasuk titrasi kembali tablet Asetosal & Vitamin C.

3. **Universal Quiz Engine & Flashcards**
   - Mendukung soal pilihan ganda, benar/salah, identifikasi gambar/instrumen, soal hitungan numerik, interpretasi kromatogram, pengurutan prosedur, dan kasus klinis dengan 3 level kesulitan (`Basic`, `Intermediate`, `Advanced`).

4. **Pharmaceutical Calculator Center (12 Kalkulator)**
   - Pengenceran, Molaritas, Normalitas, Persen Kadar, Dosis Anak, Konversi Hewan–Manusia, Titrasi, Batch Formulasi, Rendemen Ekstraksi, ADME `Cmax/Tmax`, `t1/2`, dan Klirens.

5. **My Personal Lab Canvas & Ekspor PDF**
   - **My Experiments**, **My Laboratory Notes**, **My Calculations**, **My Reports (Ekspor PDF via jsPDF)**, **My Progress & Badges**, dan **Bookmarks**.

6. **Integrasi Google Drive & Admin CMS**
   - Tautan folder dan berkas PDF dari repositori **Database Prak FFUI** terhubung langsung ke tiap mata kuliah, dilengkapi pratinjau sematan dan pengelola tautan di Admin CMS.

## Menjalankan Aplikasi

```bash
# 1. Salin konfigurasi env (opsional, otomatis Mode Demo Lokal jika kosong)
cp .env.example .env.local

# 2. Jalankan SQL schema di Supabase SQL Editor (jika memakai Supabase)
# File: supabase/schema.sql

# 3. Jalankan server pengembangan
npm run dev
```

Buka `http://localhost:3000`.
