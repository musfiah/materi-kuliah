# Audit konversi — Manajemen Media Penyiaran / Kuis pilihan ganda

- Sumber: `manajemen-media-penyiaran/pdf/Soal Quiz Pilihan Ganda MMP.pdf`, 4 halaman, SHA-256 `22a189859bc5ccbc45fd934d7617e520f3bb9ee75f20a92f7614128557688115`. Teks saja, tanpa gambar.
- Tujuan web:
  - `data/courses/manajemen-media-penyiaran/quizzes.js`: satu kuis mata kuliah (kunci `99`, label “Kuis pilihan ganda”).
  - `exams.js`: tab UAS berisi daftar soal dan tombol ke kuis (keputusan pemilik; sumber tidak menyebut UAS), **tanpa kunci jawaban**. Asal sumber dicatat sebagai komentar HTML, tidak ditampilkan.
- Tanggal konversi: 2026-11-23; diperbarui 2026-11-24 (alur kirim ke Google Spreadsheet) dan 2026-11-26 (tampilan tanpa keterangan sumber). Status: **Dikonversi**.

| Halaman | Isi | Tujuan web | Status |
| --- | --- | --- | --- |
| 1 | Judul, soal 1–3, soal 4 (stem + pilihan A) | `quizzes.js` 99; UAS `#uas-soal` | Dikonversi |
| 2 | Pilihan 4B–D, soal 5–7, judul soal 8 | idem | Dikonversi |
| 3 | Soal 8 (lanjutan)–10, “Kunci Jawaban” 1–3 | Soal: idem. Kunci: hanya di `quizzes.js`, tidak ditampilkan | Dikonversi |
| 4 | Kunci dan pembahasan 4–10 | Hanya di `quizzes.js` (`correct`, `exp`), tidak ditampilkan | Dikonversi |

- Kunci (sumber): 1 B, 2 B, 3 A, 4 B, 5 B, 6 C, 7 C, 8 A, 9 C, 10 A. Pembahasan berasal dari sumber dan disimpan di `exp`; **tidak ditampilkan** kepada mahasiswa.
- Judul topik tiap soal (mis. “Nilai Ekonomi Informasi dan Komodifikasi”) digabung di depan teks soal.
- Penyesuaian: tanda butir “•” di depan pilihan soal 10 (artefak tata letak) tidak disalin.

## Alur kuis yang berlaku

Mahasiswa mengisi nama, NIM, kelas (mata kuliah otomatis) dan semua soal; skor dihitung di browser dan dikirim bersama jawaban tiap soal ke Google Spreadsheet dosen. Halaman hanya menampilkan status terkirim; satu NIM satu kiriman. Lihat [docs/QUIZ-GOOGLE-SHEETS.md](../../QUIZ-GOOGLE-SHEETS.md). Kunci tetap berada di JavaScript publik, sehingga tidak rahasia.

## Validasi

- 2026-11-24, Chrome headless dengan server tiruan pengganti Apps Script: kiriman campuran 7/10 tercatat dengan skor 70; dropdown kelas tampil saat `classes` diisi; tidak ada skor atau kunci yang tampil.
- 2026-11-26: tab UAS diperiksa tanpa tabel kunci dan tanpa keterangan sumber.
- Pengiriman ke Google Spreadsheet sungguhan belum terverifikasi dari sisi agent.
