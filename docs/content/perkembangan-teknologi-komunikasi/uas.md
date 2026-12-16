# Audit konversi — Perkembangan Teknologi Komunikasi / UAS daring

## 1. Identitas dan cakupan

- Sumber: `perkembangan-teknologi-komunikasi/pdf/UAS PERTEKOM.pdf`, 7 halaman, SHA-256 `44b26fa663c8089ae18049443706d60e8ea6f4935d34e7fe0f13803e03816c98`.
- Tujuan: soal di `docs/google-apps-script/UasData.gs` (privat); tampilan di tab UAS portal.
- Tanggal konversi: 2026-12-13. Status: **dikonversi lengkap (20 PG + 2 esai); belum diuji dengan spreadsheet sungguhan**.

## 2. Pemetaan setiap halaman

| Halaman | Isi | Tujuan | Visual | Status |
| --- | --- | --- | --- | --- |
| 1 | Judul “Soal Ujian Perkembangan Teknologi Komunikasi”, PG 1–3, awal PG 4 | Judul tidak ditampilkan (judul halaman dari `exams.js`); PG 1–4 | Teks saja | Dikonversi |
| 2 | Lanjutan PG 4, PG 5–7, awal PG 8 | PG 4–8 | Teks saja | Dikonversi |
| 3 | Lanjutan PG 8, PG 9–11 | PG 8–11 | Teks saja | Dikonversi |
| 4 | PG 12–15 | PG 12–15 | Teks saja | Dikonversi |
| 5 | PG 16–19 | PG 16–19 | Teks saja | Dikonversi |
| 6 | PG 20, tabel kunci 1–20, “Soal Esai Singkat” esai 1 dan awal esai 2 | PG 20; kunci hanya di `UasData.gs`; esai 1–2 | Teks saja | Dikonversi |
| 7 | Lanjutan kalimat terakhir esai 2 | Esai 2 | Teks saja | Dikonversi |

## 3. Catatan isi

- PG memiliki 5 pilihan (A–E).
- Esai berjudul sesuai sumber.
- Tabel/daftar kunci tidak ditampilkan di halaman mana pun dan tidak ditulis di audit publik ini.

## Alur dan penyimpanan

- Tab UAS (`data/courses/perkembangan-teknologi-komunikasi/exams.js`, `uas.mode: 'online'`) hanya memuat konfigurasi tampilan (40 menit, 20 PG, 2 esai, 200–500 kata; diubah dari 30 menit dan 300–500 kata atas permintaan pemilik 2026-12-16). Isi tab UAS sebelumnya (daftar soal latihan) diganti atas permintaan pemilik (2026-12-13); soal latihan tetap di tab Kuis.
- Soal, kunci, dan tracking code disimpan di `docs/google-apps-script/UasData.gs` (privat, diabaikan Git) dan dikirim ke browser oleh Apps Script setelah tracking code benar. Kunci tidak pernah dikirim ke browser; nilai PG dihitung di Apps Script. Esai tidak dinilai, disimpan mentah.
- Teks soal disalin sesuai sumber; pemenggalan baris PDF dinormalisasi. Huruf miring pada istilah asing di sumber tidak dipertahankan (soal ditampilkan sebagai teks biasa).
- Tidak ada gambar di sumber (`pdfimages -list` kosong; render visual setiap halaman diperiksa 2026-12-13): tidak ada aset di `assets/media/`.

## Validasi (2026-12-13)

- Teks setiap soal, pilihan, dan esai di `UasData.gs` dicocokkan otomatis dengan teks PDF (ternormalisasi): semua cocok. Urutan kunci dicocokkan dengan tabel kunci PDF.
- Apps Script diuji dengan tiruan lokal (Node, `Code.gs` + `UasData.gs` asli): semua benar → 100, semua salah → 0, NIM duplikat ditolak (mulai maupun kirim), tracking code salah ditolak, esai 299/501 kata dan PG kosong ditolak pada kirim manual, kiriman otomatis tersimpan apa adanya, teks berawalan `=` di-escape.
- Browser (Chrome, desktop dan iframe 390px, server tiruan): dropdown kelas, tracking code salah/benar, timer sticky, draf dan sisa waktu bertahan setelah muat ulang, kirim manual terblokir di luar 300–500 kata, kirim otomatis saat waktu habis, status terkirim, tanpa galat konsol.
- Belum diuji: pengiriman ke Google Spreadsheet sungguhan (menunggu deployment baru oleh pemilik), Safari/iOS, dan zoom 200%.
