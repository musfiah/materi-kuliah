# Audit konversi — Komunikasi Persuasif / UAS daring

## 1. Identitas dan cakupan

- Sumber: `komunikasi-persuasif/pdf/SOAL UAS KOMUNIKASI PERSUASIF.pdf`, 6 halaman, SHA-256 `331f46f42e446d7c3d1b5f1cf603c472f8efc29ece6e5508f5a12d2c17ad75ce`.
- Tujuan: soal di `docs/google-apps-script/UasData.gs` (privat); tampilan di tab UAS portal.
- Tanggal konversi: 2026-12-13. Status: **dikonversi lengkap (20 PG + 2 esai); belum diuji dengan spreadsheet sungguhan**.

## 2. Pemetaan setiap halaman

| Halaman | Isi | Tujuan | Visual | Status |
| --- | --- | --- | --- | --- |
| 1 | Judul “SOAL UAS KOMUNIKASI PERSUASIF”, PG 1–4, PG 5 tanpa pilihan D | Judul tidak ditampilkan; PG 1–5 | Teks saja | Dikonversi |
| 2 | Pilihan D PG 5, PG 6–10 (pilihan C–D PG 10 di hlm. 3) | PG 5–10 | Teks saja | Dikonversi |
| 3 | Pilihan C–D PG 10, PG 11–15 | PG 10–15 | Teks saja | Dikonversi |
| 4 | PG 16–19, PG 20 pilihan A–B | PG 16–20 | Teks saja | Dikonversi |
| 5 | Pilihan C–D PG 20, “KUNCI JAWABAN” 1–20, “Soal Uraian Singkat” 1 dan awal 2 | PG 20; kunci hanya di `UasData.gs`; esai 1–2 | Teks saja | Dikonversi |
| 6 | Lanjutan esai 2 | Esai 2 | Teks saja | Dikonversi |

## 3. Catatan isi

- PG memiliki 4 pilihan (A–D).
- **Kunci diikuti apa adanya sesuai PDF (keputusan pemilik 2026-12-13)**, walaupun kunci no. 12, 18, dan 19 tampak tidak sesuai isi soal (agent menilai jawaban yang lebih tepat C, A, dan B). Hal ini dicatat juga sebagai komentar di `UasData.gs`.
- Tabel/daftar kunci tidak ditampilkan di halaman mana pun dan tidak ditulis di audit publik ini.

## Alur dan penyimpanan

- Tab UAS (`data/courses/komunikasi-persuasif/exams.js`, `uas.mode: 'online'`) hanya memuat konfigurasi tampilan (40 menit, 20 PG, 2 esai, 200–500 kata; diubah dari 30 menit dan 300–500 kata atas permintaan pemilik 2026-12-16). Isi tab UAS sebelumnya (daftar soal latihan) diganti atas permintaan pemilik (2026-12-13); soal latihan tetap di tab Kuis.
- Soal, kunci, dan tracking code disimpan di `docs/google-apps-script/UasData.gs` (privat, diabaikan Git) dan dikirim ke browser oleh Apps Script setelah tracking code benar. Kunci tidak pernah dikirim ke browser; nilai PG dihitung di Apps Script. Esai tidak dinilai, disimpan mentah.
- Teks soal disalin sesuai sumber; pemenggalan baris PDF dinormalisasi. Huruf miring pada istilah asing di sumber tidak dipertahankan (soal ditampilkan sebagai teks biasa).
- Tidak ada gambar di sumber (`pdfimages -list` kosong; render visual setiap halaman diperiksa 2026-12-13): tidak ada aset di `assets/media/`.

## Validasi (2026-12-13)

- Teks setiap soal, pilihan, dan esai di `UasData.gs` dicocokkan otomatis dengan teks PDF (ternormalisasi): semua cocok. Urutan kunci dicocokkan dengan tabel kunci PDF.
- Apps Script diuji dengan tiruan lokal (Node, `Code.gs` + `UasData.gs` asli): semua benar → 100, semua salah → 0, NIM duplikat ditolak (mulai maupun kirim), tracking code salah ditolak, esai 299/501 kata dan PG kosong ditolak pada kirim manual, kiriman otomatis tersimpan apa adanya, teks berawalan `=` di-escape.
- Browser (Chrome, desktop dan iframe 390px, server tiruan): dropdown kelas, tracking code salah/benar, timer sticky, draf dan sisa waktu bertahan setelah muat ulang, kirim manual terblokir di luar 300–500 kata, kirim otomatis saat waktu habis, status terkirim, tanpa galat konsol.
- Belum diuji: pengiriman ke Google Spreadsheet sungguhan (menunggu deployment baru oleh pemilik), Safari/iOS, dan zoom 200%.
