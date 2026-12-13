/**
 * Konfigurasi pengiriman kuis ke Google Spreadsheet.
 *
 * 1. Pasang skrip docs/google-apps-script/Code.gs pada spreadsheet Anda
 *    (langkahnya ada di docs/QUIZ-GOOGLE-SHEETS.md), lalu salin URL Web App
 *    yang berakhiran /exec ke `endpoint`.
 * 2. Isi `classes` dengan daftar kelas per mata kuliah (kunci = slug). Daftar ini
 *    muncul sebagai pilihan "Kelas" di kuis dan UAS mata kuliah tersebut.
 *    Selama daftar suatu mata kuliah kosong, kolom kelasnya berupa isian bebas.
 *
 * Soal, kunci, dan tracking code UAS tidak ada di sini: semuanya disimpan di
 * docs/google-apps-script/UasData.gs (privat, diabaikan Git) agar tidak terbaca dari situs publik.
 */
window.PortalData = window.PortalData || {};

window.PortalData.quizConfig = {
    endpoint: 'https://script.google.com/macros/s/AKfycbxm79b8pcSIhLxKnzAXmwGUipC1h88Qm8YZVk60RGVZZCmsnHPxFeYLm1NYNsM-UYPojg/exec',
    classes: {
        'perkembangan-teknologi-komunikasi': ['JUR 3A', 'KPI D', 'KPI E', 'KPI F'],
        'komunikasi-persuasif': ['BPI 5A'],
        'manajemen-media-penyiaran': ['KPI 5C', 'KPI 5D']
    }
};
