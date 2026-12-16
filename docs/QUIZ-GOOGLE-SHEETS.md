# Menyimpan hasil kuis dan UAS ke Google Spreadsheet

Kuis di portal tidak menampilkan skor, jawaban benar/salah, atau pembahasan kepada mahasiswa. Setelah mahasiswa mengisi identitas (nama, NIM, kelas; mata kuliah terisi otomatis) dan **semua** soal, jawaban dikirim ke Google Spreadsheet milik dosen dan mahasiswa hanya melihat pesan “Berhasil dikirim”.

## Yang dicatat

Setiap mata kuliah mendapat tab sendiri di spreadsheet. Kolomnya:

| Waktu | Nama | NIM | Kelas | Mata Kuliah | Kuis | ID Kuis | Skor | Jumlah Benar | Jumlah Soal | Soal 1 … Soal N |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

- **Skor** = `Math.round(jumlah benar / jumlah soal × 100)`, dihitung di browser.
- **Soal 1 … N** berisi huruf jawaban mahasiswa (A/B/C/D).
- Satu NIM hanya dapat mengirim **satu kali per kuis**; kiriman kedua ditolak skrip dan mahasiswa melihat pesan bahwa NIM sudah pernah mengirim.

## Pemasangan (sekali saja)

1. Buat Google Spreadsheet baru (misalnya “Hasil Kuis Musfiah Center”).
2. Buka **Ekstensi → Apps Script**. Hapus isi `Code.gs`, lalu tempel seluruh isi [`docs/google-apps-script/Code.gs`](google-apps-script/Code.gs). Simpan.
3. Klik **Terapkan (Deploy) → Deployment baru**. Jenis: **Aplikasi web (Web app)**.
   - *Jalankan sebagai (Execute as)*: **Saya (Me)**
   - *Siapa yang memiliki akses (Who has access)*: **Siapa saja (Anyone)**
4. Klik **Terapkan**, izinkan akses yang diminta Google, lalu salin **URL aplikasi web** (berakhiran `/exec`).
5. Tempel URL itu ke `endpoint` di [`data/quiz-config.js`](../data/quiz-config.js).
6. Isi `classes` di file yang sama dengan daftar kelas **per mata kuliah** (kunci = slug), misalnya `'komunikasi-persuasif': ['BPI 5A']`. Daftar ini dipakai kuis dan UAS. Selama daftar suatu mata kuliah kosong, kolom kelasnya berupa isian bebas.
7. Commit dan push. Uji dengan satu pengiriman, lalu periksa tab baru di spreadsheet.

Membuka URL `/exec` di browser seharusnya menampilkan `{"status":"ready"}`. Jika `Code.gs` diubah, buat deployment versi baru (**Kelola deployment → Edit → Versi baru**); URL tetap sama.

## UAS daring (ditambahkan 2026-12-13)

Tab **UAS** setiap mata kuliah berisi ujian daring berwaktu. Hasilnya masuk ke spreadsheet yang sama, di tab terpisah **`UAS - <nama mata kuliah>`** (tab kuis tidak berubah).

### Alur mahasiswa

1. Mengisi nama, NIM, kelas (pilihan sesuai mata kuliah), dan **tracking code**, lalu menekan **Mulai ujian**.
2. Tracking code sebenarnya adalah kode akses: soal baru dikirim dari Apps Script ke browser setelah kode benar. Kode tidak dicatat di spreadsheet. Di halaman, kode ditampilkan bersama nama/NIM selama ujian.
3. Waktu **40 menit** dihitung sejak pertama kali mulai. Waktu mulai disimpan di Apps Script per NIM, jadi muat ulang halaman, menutup browser, atau pindah perangkat **tidak** mengulang waktu. Sisa waktu di halaman disamakan dengan Apps Script setiap halaman dibuka, kembali ke depan, atau jam perangkat berubah, jadi jam HP yang salah atau diubah tidak menambah waktu (sejak 2026-12-17). Draf jawaban disimpan di browser yang sama.
4. Kirim manual hanya bisa jika semua pilihan ganda terjawab dan setiap esai berisi **200–500 kata**. Jika waktu habis, jawaban yang ada **terkirim otomatis** apa adanya.
5. Satu NIM hanya dapat memulai/mengirim UAS satu mata kuliah satu kali. Halaman hanya menampilkan status terkirim.

### Kolom tab UAS

| Waktu | Nama | NIM | Kelas | Mata Kuliah | Nilai PG | Jumlah Benar | Jumlah Soal PG | Durasi (menit) | Terkirim Otomatis | PG 1 … PG 20 | Jumlah Kata Esai 1–2 | Esai 1–2 | Lewat Waktu (menit) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

- **Nilai PG** = `Math.round(jumlah benar / 20 × 100)`, dihitung **di Apps Script** dari kunci di `Code.gs`. Esai tidak dinilai; jawaban mentah ditampilkan di kolom Esai.
- **PG n** berisi huruf jawaban; `-` berarti tidak dijawab (hanya mungkin pada kiriman otomatis).
- **Lewat Waktu (menit)** terisi jika kiriman masuk lebih dari 3 menit (`UAS_LATE_GRACE_MINUTES`) setelah batas waktu, dihitung dari waktu mulai di Apps Script. Kiriman tetap disimpan, tidak ditolak. Ini tanda untuk diperiksa, bukan bukti curang: koneksi putus atau halaman yang baru dibuka lagi juga membuat kiriman terlambat. Kolom ini ditambahkan 2026-12-17; tab lama otomatis mendapat judul kolomnya pada kiriman berikutnya.

### Banyak mahasiswa sekaligus

Diuji 2026-12-13 dengan Web App sungguhan: 40 permintaan *Mulai ujian* serentak pada versi awal skrip → 16 gagal setelah ±20 detik karena semua permintaan antre pada satu kunci (`LockService`). Versi sekarang:

- **Mulai ujian** tidak memakai kunci, sehingga satu kelas dapat mulai bersamaan.
- **Kirim** memakai kunci hanya untuk cek NIM ganda + menulis baris (singkat). Jika antrean lebih dari 25 detik, skrip menjawab `busy`, bukan halaman galat.
- Browser mencoba ulang otomatis dengan jeda acak: mulai ujian hingga 6 kali, kirim manual hingga 5 kali, kiriman saat waktu habis terus diulang (10–40 detik) selama halaman terbuka. Saat waktu habis, kiriman otomatis disebar acak dalam 30 detik agar tidak serentak. Draf jawaban tetap tersimpan di perangkat selama belum terkirim.
- Batas Google tetap berlaku: kira-kira **30 eksekusi serentak** per akun pemilik skrip (Web App "Execute as: Me"). Kelebihan permintaan ditolak Google sesaat lalu dicoba ulang oleh browser. Untuk kelas sangat besar, membagikan tracking code per kelas dengan selisih 1–2 menit mengurangi lonjakan.

### Mengelola UAS

- Soal, kunci, dan tracking code ada di objek `UAS` dalam berkas **privat** `docs/google-apps-script/UasData.gs` (diabaikan Git karena folder `docs/` ikut terbit di GitHub Pages; formatnya di [`UasData.example.gs`](google-apps-script/UasData.example.gs)). Simpan salinannya sendiri di luar repositori. Ubah tracking code di sana bila perlu, lalu buat **versi deployment baru**.
- **Pemasangan:** di editor Apps Script, ganti isi `Code.gs` dengan versi terbaru, lalu tambahkan berkas skrip baru bernama `UasData` (ikon **+** → Skrip) dan tempel isi `UasData.gs`. Simpan, lalu **Kelola deployment → Edit → Versi baru → Terapkan**.
- Durasi dan batas kata diatur oleh `UAS_DURATION_MINUTES`, `UAS_ESSAY_MIN_WORDS`, `UAS_ESSAY_MAX_WORDS` di `Code.gs`; angka yang tampil di halaman ada di `data/courses/<slug>/exams.js` (`durationMinutes`, `essayMinWords`, `essayMaxWords`). Samakan keduanya.
- Waktu mulai tersimpan di *Script Properties* (`uas-start:<slug>:<nim>`). Untuk mengizinkan mahasiswa mengulang, hapus barisnya di tab UAS **dan** properti tersebut (Setelan proyek → Properti skrip).
- Setelah `Code.gs` versi ini dipasang, **wajib** membuat versi deployment baru; tanpa itu tombol Mulai ujian akan gagal.

## Batasan yang perlu diketahui

- Situs ini statis (GitHub Pages). Soal dan kunci jawaban berada di file JavaScript publik, dan skor dihitung di browser. Mahasiswa yang paham teknis dapat melihat kunci atau mengirim skor yang tidak sesuai. Gunakan kuis ini sebagai latihan/penilaian ringan, **bukan ujian resmi yang aman**. Kolom jawaban per soal dapat dipakai dosen untuk memeriksa ulang skor.
- Pembatasan satu kiriman berdasarkan NIM yang diketik; skrip tidak dapat memastikan pemilik NIM sebenarnya.
- URL `/exec` bersifat publik bagi siapa pun yang membuka kode situs. Data yang masuk hanya ditambahkan ke spreadsheet; skrip tidak mengirim balik isi spreadsheet.
- Data nama dan NIM mahasiswa tersimpan di Google Drive dosen; atur berbagi spreadsheet seperlunya.
- **UAS:** soal dan kunci tidak ada di situs publik, tetapi siapa pun yang tahu tracking code dapat mengambil soal (dan mahasiswa yang sudah mulai dapat menyalin soal). Tracking code yang sama berlaku untuk semua mahasiswa satu mata kuliah. Pengawasan tetap diperlukan; ini bukan sistem ujian yang aman sepenuhnya.
