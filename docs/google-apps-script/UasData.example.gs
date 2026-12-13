/**
 * Contoh format UasData.gs (berkas aslinya privat dan tidak di-commit).
 * Salin menjadi UasData.gs di proyek Apps Script, lalu isi soal, kunci, dan tracking code.
 */
const UAS = {
  'slug-mata-kuliah': {
    course: 'Nama Mata Kuliah',          // nama tab spreadsheet menjadi "UAS - Nama Mata Kuliah"
    trackingCode: '123456',              // kode angka yang dibagikan dosen saat ujian
    questions: [
      { q: 'Teks soal pilihan ganda ...', options: ['Pilihan A', 'Pilihan B', 'Pilihan C', 'Pilihan D'], key: 'B' }
    ],
    essays: [
      { title: 'Judul esai (boleh kosong)', prompt: 'Teks soal esai ...' }
    ]
  }
};
