# Audit konversi — Manajemen Media Penyiaran / UAS daring

## 1. Identitas dan cakupan

- Sumber: `manajemen-media-penyiaran/pdf/UAS Manajemen Media Penyiaran.pdf`, 6 halaman, SHA-256 `42ba69ecb14ef370e431c0bc530db6ff9c93f21211de50d70d17cd7e5d1d8983`.
- Tujuan: soal di `docs/google-apps-script/UasData.gs` (privat); tampilan di tab UAS portal.
- Tanggal konversi: 2026-12-13. Status: **dikonversi lengkap (20 PG + 2 esai); belum diuji dengan spreadsheet sungguhan**.

## 2. Pemetaan setiap halaman

| Halaman | Isi | Tujuan | Visual | Status |
| --- | --- | --- | --- | --- |
| 1 | Judul “UAS Manajemen Media Penyiaran”, PG 1–3 | Judul tidak ditampilkan; PG 1–3 | Teks saja | Dikonversi |
| 2 | PG 4–8, awal PG 9 | PG 4–9 | Teks saja | Dikonversi |
| 3 | Akhir PG 9, PG 10–13 | PG 9–13 | Teks saja | Dikonversi |
| 4 | PG 14–18 | PG 14–18 | Teks saja | Dikonversi |
| 5 | PG 19–20, “Kunci Jawaban” 1–20 | PG 19–20; kunci hanya di `UasData.gs` | Teks saja | Dikonversi |
| 6 | Judul “Soal Uraian”, uraian 1 dan 2 | Esai 1–2 | Teks saja | Dikonversi |

## 3. Catatan isi

- PG memiliki 4 pilihan (A–D).
- Uraian 1 tidak berjudul di sumber; judulnya dibiarkan kosong (tidak dikarang). Uraian 2 berjudul sesuai sumber.
- Tabel/daftar kunci tidak ditampilkan di halaman mana pun dan tidak ditulis di audit publik ini.

## Alur dan penyimpanan

- Tab UAS (`data/courses/manajemen-media-penyiaran/exams.js`, `uas.mode: 'online'`) hanya memuat konfigurasi tampilan (40 menit, 20 PG, 2 esai, 200–500 kata; diubah dari 30 menit dan 300–500 kata atas permintaan pemilik 2026-12-16). Isi tab UAS sebelumnya (daftar soal latihan) diganti atas permintaan pemilik (2026-12-13); soal latihan tetap di tab Kuis.
- Soal, kunci, dan tracking code disimpan di `docs/google-apps-script/UasData.gs` (privat, diabaikan Git) dan dikirim ke browser oleh Apps Script setelah tracking code benar. Kunci tidak pernah dikirim ke browser; nilai PG dihitung di Apps Script. Esai tidak dinilai, disimpan mentah.
- Teks soal disalin sesuai sumber; pemenggalan baris PDF dinormalisasi. Huruf miring pada istilah asing di sumber tidak dipertahankan (soal ditampilkan sebagai teks biasa).
- Tidak ada gambar di sumber (`pdfimages -list` kosong; render visual setiap halaman diperiksa 2026-12-13): tidak ada aset di `assets/media/`.

## Validasi (2026-12-13)

- Teks setiap soal, pilihan, dan esai di `UasData.gs` dicocokkan otomatis dengan teks PDF (ternormalisasi): semua cocok (perbedaan tunggal: “on-demand” terpenggal menjadi “ondemand” oleh ekstraksi teks pada esai 2; teks web memakai “on-demand” sesuai tampilan PDF). Urutan kunci dicocokkan dengan tabel kunci PDF.
- Apps Script diuji dengan tiruan lokal (Node, `Code.gs` + `UasData.gs` asli): semua benar → 100, semua salah → 0, NIM duplikat ditolak (mulai maupun kirim), tracking code salah ditolak, esai 299/501 kata dan PG kosong ditolak pada kirim manual, kiriman otomatis tersimpan apa adanya, teks berawalan `=` di-escape.
- Browser (Chrome, desktop dan iframe 390px, server tiruan): dropdown kelas, tracking code salah/benar, timer sticky, draf dan sisa waktu bertahan setelah muat ulang, kirim manual terblokir di luar 300–500 kata, kirim otomatis saat waktu habis, status terkirim, tanpa galat konsol.
- Belum diuji: pengiriman ke Google Spreadsheet sungguhan (menunggu deployment baru oleh pemilik), Safari/iOS, dan zoom 200%.
