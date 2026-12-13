# Audit konversi — Komunikasi Persuasif / Kuis review menjelang UAS

> **Pembaruan 2026-12-13:** tab UAS tidak lagi memuat daftar soal review ini; tab UAS kini berisi UAS daring (lihat [uas.md](uas.md)). Soal review tetap di tab Kuis.

## 1. Identitas dan cakupan

- Sumber: `komunikasi-persuasif/pdf/soal quiz review menjelang uas.pdf`, 3 halaman, SHA-256 `0c4ab33f915b0c408015ef29ad1a70651807484fe2f97ac8ae9dcc17f5f66e0d`.
- Tujuan web:
  - `data/courses/komunikasi-persuasif/quizzes.js`: satu kuis mata kuliah (kunci objek `99`, label “Kuis review menjelang UAS”; `99` bukan nomor pertemuan).
  - `data/courses/komunikasi-persuasif/exams.js`: tab UAS berisi daftar soal yang dapat dicetak dan tombol ke kuis, **tanpa kunci jawaban**. Asal sumber dicatat sebagai komentar HTML, tidak ditampilkan.
- Tanggal konversi: 2026-11-23; diperbarui 2026-11-24 (alur kirim ke Google Spreadsheet) dan 2026-11-26 (tampilan tanpa keterangan sumber).
- Status: **Dikonversi; kunci lengkap setelah konfirmasi pemilik**.

## 2. Pemetaan setiap halaman

| Halaman | Isi | Tujuan web | Visual | Status |
| --- | --- | --- | --- | --- |
| 1 | Judul “Kuis Komunikasi Persuasif”, petunjuk, soal 1–5, soal 6 tanpa pilihan | `quizzes.js` 99; `exams.js` UAS `#uas-soal` | Teks saja, tanpa gambar | Dikonversi |
| 2 | Pilihan soal 6, soal 7–10, “Jawaban :”, kunci nomor 1 | Soal: idem. Kunci: hanya di `quizzes.js` (`correct`), tidak ditampilkan | Teks saja | Dikonversi |
| 3 | Kunci nomor 2–9; tulisan “Nomor 10” tanpa huruf | Hanya di `quizzes.js` (`correct`), tidak ditampilkan | Teks saja; diperiksa visual | Dikonversi |

## 3. Kunci dan pembahasan

- Kunci 1–9 dari sumber: B, B, C, A, C, B, A, C, A.
- Kunci 10 = **C (Konatif)**: sumber tidak mencetak huruf; **dikonfirmasi pemilik portal** pada 2026-11-23. Asal kunci ini dicatat di komentar `quizzes.js`.
- Pembahasan: tidak ada di sumber. Atas persetujuan pemilik, agent menulis pembahasan singkat yang merujuk materi pertemuan dan menyimpannya di properti `exp` dengan awalan “Pembahasan tambahan (bukan dari dosen)”. **Pembahasan tidak ditampilkan** kepada mahasiswa (keputusan pemilik 2026-11-24).
- Teks soal dan pilihan disalin sesuai sumber; pemenggalan baris PDF dinormalisasi.
- Sumber tidak memuat jadwal, durasi, atau cara pengumpulan UAS; tab UAS menyatakan bahwa soal ini bahan latihan, bukan soal UAS resmi.

## 4. Alur kuis yang berlaku

- Mahasiswa mengisi nama, NIM, dan kelas (mata kuliah terisi otomatis), menjawab **semua** soal, lalu mengirim.
- Skor dihitung di browser (`Math.round(jumlahBenar / jumlahSoal × 100)`) dan dikirim bersama jawaban tiap soal ke Google Spreadsheet dosen. Halaman hanya menampilkan status terkirim; skor, benar/salah, pembahasan, dan kunci tidak ditampilkan. Satu NIM hanya dapat mengirim satu kali. Lihat [docs/QUIZ-GOOGLE-SHEETS.md](../../QUIZ-GOOGLE-SHEETS.md).
- Kunci tetap berada di JavaScript publik, sehingga tidak rahasia.

## 5. Validasi

- 2026-11-24, Chrome headless dengan server tiruan pengganti Apps Script: skor terkirim 100 (semua benar) dan 0 (semua salah) sesuai kunci; isian/soal belum lengkap ditolak; NIM duplikat ditolak; tidak ada skor atau kunci yang tampil.
- 2026-11-26: tab UAS diperiksa tanpa tabel kunci dan tanpa keterangan sumber.
- Pengiriman ke Google Spreadsheet sungguhan belum terverifikasi dari sisi agent.
