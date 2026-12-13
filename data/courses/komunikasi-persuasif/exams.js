/**
 * Data Ujian (UTS & UAS) — Komunikasi Persuasif
 *
 * UAS berupa ujian daring berwaktu (lihat komentar pada objek `uas`).
 */
window.PortalData = window.PortalData || {};
window.PortalData.courses = window.PortalData.courses || {};
window.PortalData.courses['komunikasi-persuasif'] =
    window.PortalData.courses['komunikasi-persuasif'] || {};

window.PortalData.courses['komunikasi-persuasif'].exams = {
    uts: {
        available: false,
        type: 'Ujian Tengah Semester (UTS)',
        title: 'Informasi Ujian Tengah Semester (UTS) — Komunikasi Persuasif',
        deadline: '',
        submissionChannel: '',
        content: ''
    },
    // UAS daring. Soal, kunci, dan tracking code dari "SOAL UAS KOMUNIKASI PERSUASIF.pdf" (6 hlm.) sengaja tidak disimpan
    // di situs publik: semuanya ada di docs/google-apps-script/UasData.gs (privat, diabaikan Git) dan dikirim ke browser setelah
    // tracking code benar. Audit: docs/content/komunikasi-persuasif/uas.md.
    // Isi tab UAS sebelumnya (daftar soal latihan) diganti atas permintaan pemilik (2026-12-13);
    // soal latihan yang sama tetap tersedia di tab Kuis.
    uas: {
        available: true,
        mode: 'online',
        type: 'Ujian Akhir Semester (UAS)',
        title: 'Ujian Akhir Semester — Komunikasi Persuasif',
        durationMinutes: 30,
        multipleChoiceCount: 20,
        essayCount: 2,
        essayMinWords: 300,
        essayMaxWords: 500
    }
};
