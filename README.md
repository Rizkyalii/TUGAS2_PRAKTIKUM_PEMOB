# Jadwal Kuliah — Tugas Praktikum Pemrograman Mobile

Aplikasi React Native (Expo) untuk menampilkan jadwal kuliah menggunakan tiga teknik rendering list: `.map()`, `FlatList`, dan `SectionList`, dengan data statis (hardcode).

## Struktur proyek

```
JadwalKuliah/
├── App.js                        # Navigasi bottom tab ke 3 halaman
├── app.json
├── package.json
├── data/
│   └── jadwalData.js             # Semua data statis (array hardcode)
└── screens/
    ├── RingkasanMatkulScreen.js  # Halaman A - menggunakan .map()
    ├── DaftarPertemuanScreen.js  # Halaman B - menggunakan FlatList
    └── JadwalMingguanScreen.js   # Halaman C - menggunakan SectionList
```

## Cara menjalankan

1. Install dependencies:
   ```bash
   npm install
   ```
2. Jalankan Expo:
   ```bash
   npx expo start
   ```
3. Scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `w` untuk membuka di web browser, `a` untuk emulator Android, `i` untuk simulator iOS.

## Penjelasan implementasi

### Halaman 1 — Ringkasan Mata Kuliah (`.map()`)
Menampilkan seluruh mata kuliah semester ini dari array `mataKuliahList` menggunakan `.map()` di dalam `ScrollView`. Setiap kartu memiliki `key` unik dari `matkul.id` dan menampilkan nama, kode, SKS, dan dosen pengampu.

### Halaman 2 — Daftar Pertemuan (`FlatList`)
Menampilkan 12 item pertemuan dari `pertemuanList` (memenuhi syarat minimal 10 item) menggunakan `FlatList` dengan keempat props wajib:
- **`keyExtractor`** — mengambil `item.id` sebagai key unik.
- **`ItemSeparatorComponent`** — garis pemisah tipis antar item.
- **`ListHeaderComponent`** — judul "Daftar Pertemuan" beserta total pertemuan di atas daftar.
- **`ListEmptyComponent`** — pesan "Belum ada data pertemuan." jika array kosong (bisa dicoba dengan mengubah `data` menjadi `[]` di kode).

### Halaman 3 — Jadwal per Hari (`SectionList`)
Data `jadwalMingguan` sudah berbentuk `[{ title, data }]` sesuai kebutuhan `SectionList`, dikelompokkan per hari (Senin, Selasa, Rabu). `renderSectionHeader` diberi gaya berbeda (background biru muda, huruf kapital, bold) agar jelas terpisah dari item jadwal biasa.

## Menambah data

Semua data ada di `data/jadwalData.js` — cukup tambahkan objek baru ke array yang sesuai (`mataKuliahList`, `pertemuanList`, atau `jadwalMingguan`) untuk menambah konten, tanpa perlu mengubah kode di halaman manapun.
