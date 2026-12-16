/**
 * Data Ujian (UTS & UAS) — Manajemen Media Penyiaran
 *
 * UAS berupa ujian daring berwaktu (lihat komentar pada objek `uas`).
 */
window.PortalData = window.PortalData || {};
window.PortalData.courses = window.PortalData.courses || {};
window.PortalData.courses['manajemen-media-penyiaran'] =
    window.PortalData.courses['manajemen-media-penyiaran'] || {};

window.PortalData.courses['manajemen-media-penyiaran'].exams = {
    uts: {
        available: false,
        type: 'Ujian Tengah Semester (UTS)',
        title: 'Informasi Ujian Tengah Semester (UTS) — Manajemen Media Penyiaran',
        deadline: '',
        submissionChannel: '',
        content: ''
    },
    // UAS daring. Soal, kunci, dan tracking code dari "UAS Manajemen Media Penyiaran.pdf" (6 hlm.) sengaja tidak disimpan
    // di situs publik: semuanya ada di docs/google-apps-script/UasData.gs (privat, diabaikan Git) dan dikirim ke browser setelah
    // tracking code benar. Audit: docs/content/manajemen-media-penyiaran/uas.md.
    // Isi tab UAS sebelumnya (daftar soal latihan) diganti atas permintaan pemilik (2026-12-13);
    // soal latihan yang sama tetap tersedia di tab Kuis.
    uas: {
        available: true,
        mode: 'online',
        type: 'Ujian Akhir Semester (UAS)',
        title: 'Ujian Akhir Semester — Manajemen Media Penyiaran',
        durationMinutes: 40,
        multipleChoiceCount: 20,
        essayCount: 2,
        essayMinWords: 200,
        essayMaxWords: 500
    }
};
