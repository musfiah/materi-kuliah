# Konversi Perkembangan Teknologi Komunikasi — ringkasan dan validasi

Status: **Pertemuan 1–5 hasil pekerjaan sebelumnya (belum memiliki audit per halaman); Pertemuan 6 dikonversi dan diaudit 2026-11-30; beberapa butir perlu verifikasi (dicatat di komentar kode dan audit, tidak ditampilkan di web)**.

## Sumber lokal

| Alias | Nama file di `perkembangan-teknologi-komunikasi/pdf/` | Halaman | SHA-256 | Status audit |
| --- | --- | --- | --- | --- |
| materi-1 | Materi 1.pdf | 13 | 6b0e6c5af805ef3a184e2a1d3ffb4b3ddc2bec04f342c78a9958f7babee97f35 | Belum diaudit per halaman |
| materi-2 | Materi 2.pdf | 8 | 1d05f2319d3815be2fc4b28813e85a41cafc4a3f3a9c91749bce58212b856ab1 | Belum diaudit per halaman |
| materi-3 | Materi 3.pdf | 10 | 16aa9a3cd72a01a8bcf79bc41f54315a2acdd5b911fde6c192a68f4af1eb9797 | Belum diaudit per halaman |
| materi-4 | Materi 4.pdf | 13 | 3a8ea35da1d45493014fc2b3765e554586a291c2897ae718c42ac8302f1ef1a3 | Belum diaudit per halaman |
| materi-5 | Materi 5.pdf | 9 | 07fbc92256c76cb57322c49576d41243eb33383be05cb43437c47b18cd74963d | Belum diaudit per halaman |
| tambahan | tambahan_pertekom.pdf (ditambahkan 2026-11-30) | 61 | d00a3d3cca87bd4907b3e6bfc8779cf6e3ee2b9ed03579b23b084731ae3df949 | [pertemuan-06.md](pertemuan-06.md) |

## Pertemuan 6 — Isu Kontemporer Teknologi Komunikasi

Seluruh `tambahan_pertekom.pdf` menjadi satu pertemuan (keputusan pemilik 2026-11-30) dengan empat topik di daftar isi:

| Topik (h2) | Halaman | Catatan |
| --- | --- | --- |
| Kecerdasan Buatan (AI) & Automasi dalam Konteks Pertekom | 1–12 | Hlm. 6 dan 8 (“lanjutan”) digabung ke bagian sebelumnya |
| Isu Etika dan Regulasi dalam Teknologi Komunikasi | 13–32 | Slide berupa gambar; teks dibaca dengan Tesseract lokal lalu dikoreksi visual; hlm. 18 digabung ke hlm. 17 |
| Literasi Digital | 33–52 | Hlm. 49 digabung ke hlm. 48 |
| Teknologi Komunikasi dan Industri Televisi & Radio | 53–61 | Judul topik dirumuskan agent (bagian ini tanpa sampul) |

Tidak ada aset gambar: tidak ada visual informatif selain teks; slide bergambar ditranskripsi ke HTML. Label kelompok dan nama penyaji/mahasiswa tidak ditampilkan dan tidak ditulis di komentar.

## Hal yang perlu dikonfirmasi

- Judul pertemuan “Isu Kontemporer Teknologi Komunikasi” dan judul topik 4 dirumuskan agent.
- Kutipan Pasal 27 ayat (1) UU ITE pada hlm. 19 adalah rumusan penyaji, bukan teks resmi; dua kotak hlm. 20 berlabel sama (“Pasal 27A dan Pasal 28 Ayat (2)”); Putusan MK No. 151/PUU-XXII/2024 (hlm. 29) serta “PP Nomor 33 Tahun 2026” dan perkiraan 2028 (hlm. 31) belum diverifikasi.
- Ejaan sumber dipertahankan: “Petter Norvig”, “Menacakup emapat” (hlm. 4).
- Sitasi topik Literasi Digital tidak disertai daftar pustaka.
- Kuis mata kuliah belum memuat soal dari materi Pertemuan 6.

## Validasi

Dijalankan 2026-11-30 (server lokal + Chrome headless):

| Pemeriksaan | Hasil |
| --- | --- |
| `node --check` `meetings.js`, `courses-registry.js` | Lulus |
| Perakitan Pertemuan 6: ID unik, tag seimbang, setiap halaman 1–61 terlacak, tidak ada `--` dalam komentar, tidak ada teks sumber/slide/kelompok/nama mahasiswa di tampilan | Lulus (4 topik, 54 subbagian) |
| Pertemuan 1–6 pada 1440 dan 390 px | Tidak ada overflow horizontal, gambar rusak, atau tautan daftar isi rusak; satu-satunya temuan kata adalah “representasi” di Pertemuan 5 (istilah materi) |
| Katalog | Perkembangan Teknologi Komunikasi menampilkan 6 pertemuan |
| Konsol | Bersih |

Belum dijalankan: pembaca layar, tinjauan manusia atas seluruh halaman, cetak PDF Pertemuan 6.

## UAS daring (2026-12-13)

Tab UAS berisi UAS daring dari `UAS PERTEKOM.pdf` (7 halaman). Audit per halaman: [uas.md](uas.md).
