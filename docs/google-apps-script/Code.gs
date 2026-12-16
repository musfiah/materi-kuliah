/**
 * Penerima hasil kuis dan UAS portal Musfiah Center → Google Spreadsheet.
 *
 * Pasang pada spreadsheet tujuan (Ekstensi → Apps Script), lalu deploy sebagai
 * Web App: "Execute as: Me", "Who has access: Anyone". Panduan lengkap:
 * docs/QUIZ-GOOGLE-SHEETS.md.
 *
 * Kuis: setiap mata kuliah mendapat tab (sheet) sendiri. Satu NIM hanya boleh
 * mengirim satu kali untuk kuis yang sama; kiriman berikutnya ditolak.
 *
 * UAS: soal, kunci, dan tracking code (kode akses) disimpan di UasData.gs (privat, tidak di-commit),
 * tidak di situs publik. Soal dikirim ke browser setelah tracking code benar;
 * nilai pilihan ganda dihitung di sini. Hasil masuk ke tab "UAS - <mata kuliah>".
 */

const BASE_HEADERS = ['Waktu', 'Nama', 'NIM', 'Kelas', 'Mata Kuliah', 'Kuis', 'ID Kuis', 'Skor', 'Jumlah Benar', 'Jumlah Soal'];
const NIM_COLUMN = 3;
const QUIZ_ID_COLUMN = 7;

const UAS_DURATION_MINUTES = 40;
const UAS_ESSAY_MIN_WORDS = 200;
const UAS_ESSAY_MAX_WORDS = 500;
// Submissions arriving later than this past the deadline are flagged (not rejected). The margin covers
// the browser's queued retries when a whole class times out at once.
const UAS_LATE_GRACE_MINUTES = 3;
const UAS_BASE_HEADERS = ['Waktu', 'Nama', 'NIM', 'Kelas', 'Mata Kuliah', 'Nilai PG', 'Jumlah Benar', 'Jumlah Soal PG',
  'Durasi (menit)', 'Terkirim Otomatis'];

// Data UAS (`const UAS = { <slug>: { course, trackingCode, questions, essays } }`) ada di berkas
// privat UasData.gs dalam proyek Apps Script yang sama. Berkas itu tidak di-commit karena folder
// docs/ ikut terbit di GitHub Pages. Lihat docs/google-apps-script/UasData.example.gs untuk formatnya.

// Long enough to ride out a burst of submissions; on timeout the browser gets "busy" and retries.
const LOCK_WAIT_MS = 25000;

// Runs fn while holding the script lock. Only sheet writes need it; reading and scoring happen outside.
function withLock(fn) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(LOCK_WAIT_MS)) return reply({ status: 'busy' });
  try {
    return fn();
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    return data.type === 'uas' ? submitUas(data) : submitQuiz(data);
  } catch (error) {
    return reply({ status: 'error' });
  }
}

function submitQuiz(data) {
  const required = ['course', 'courseSlug', 'quizId', 'quizTitle', 'nama', 'nim', 'kelas'];
  if (required.some((key) => !String(data[key] || '').trim()) || !/^[0-9]+$/.test(String(data.nim).trim())
      || !Array.isArray(data.answers) || data.answers.length !== Number(data.questionCount)) {
    return reply({ status: 'invalid' });
  }
  const nim = String(data.nim).trim();
  const quizKey = data.courseSlug + '#' + data.quizId;
  return withLock(() => {
    const sheet = sheetFor(data.course, BASE_HEADERS.concat(numbered('Soal', data.answers.length)));
    const rows = sheet.getLastRow() > 1
      ? sheet.getRange(2, 1, sheet.getLastRow() - 1, QUIZ_ID_COLUMN).getValues()
      : [];
    if (rows.some((row) => String(row[NIM_COLUMN - 1]).replace(/^'/, '') === nim && row[QUIZ_ID_COLUMN - 1] === quizKey)) {
      return reply({ status: 'duplicate' });
    }

    sheet.appendRow([
      new Date(),
      safe(data.nama),
      "'" + nim,
      safe(data.kelas),
      safe(data.course),
      safe(data.quizTitle),
      quizKey,
      Number(data.score),
      Number(data.correctCount),
      Number(data.questionCount)
    ].concat(data.answers.map(safe)));
    return reply({ status: 'ok' });
  });
}

function doGet(e) {
  const params = (e && e.parameter) || {};
  if (params.action !== 'uas-start') return reply({ status: 'ready' });
  try {
    return startUas(params);
  } catch (error) {
    return reply({ status: 'error' });
  }
}

/**
 * Checks the tracking code and NIM, records the start time once, and returns the questions without keys.
 * Runs without the script lock so a whole class can start at once; two simultaneous starts for the
 * same NIM would only write nearly the same start time.
 */
function startUas(params) {
  const exam = UAS[params.course];
  const nim = String(params.nim || '').trim();
  if (!exam || !/^[0-9]+$/.test(nim)) return reply({ status: 'invalid' });
  if (String(params.code || '').trim() !== exam.trackingCode) return reply({ status: 'denied' });
  if (uasAlreadySubmitted(exam, nim)) return reply({ status: 'duplicate' });

  // The start time is kept per course + NIM, so reloading or switching devices does not reset the timer.
  const properties = PropertiesService.getScriptProperties();
  const startKey = 'uas-start:' + params.course + ':' + nim;
  let startedAt = Number(properties.getProperty(startKey));
  if (!startedAt) {
    startedAt = Date.now();
    properties.setProperty(startKey, String(startedAt));
  }
  const remainingSeconds = Math.max(0, Math.floor(UAS_DURATION_MINUTES * 60 - (Date.now() - startedAt) / 1000));
  return reply({
    status: 'ok',
    remainingSeconds: remainingSeconds,
    essayMinWords: UAS_ESSAY_MIN_WORDS,
    essayMaxWords: UAS_ESSAY_MAX_WORDS,
    questions: exam.questions.map((question) => ({ q: question.q, options: question.options })),
    essays: exam.essays
  });
}

function submitUas(data) {
  const exam = UAS[data.courseSlug];
  const nim = String(data.nim || '').trim();
  if (!exam || !/^[0-9]+$/.test(nim) || !String(data.nama || '').trim() || !String(data.kelas || '').trim()
      || !Array.isArray(data.answers) || data.answers.length !== exam.questions.length
      || !Array.isArray(data.essays) || data.essays.length !== exam.essays.length) {
    return reply({ status: 'invalid' });
  }
  if (String(data.code || '').trim() !== exam.trackingCode) return reply({ status: 'denied' });

  const answers = data.answers.map((answer, index) => {
    const letter = String(answer || '').trim().toUpperCase();
    return letter.length === 1 && letter.charCodeAt(0) - 65 < exam.questions[index].options.length ? letter : '';
  });
  const essays = data.essays.map((text) => String(text || '').trim());
  const wordCounts = essays.map(countWords);
  const autoSubmitted = data.autoSubmitted === true;
  // A manual submission must be complete; a timeout submission is stored as it is.
  if (!autoSubmitted && (answers.some((answer) => !answer)
      || wordCounts.some((count) => count < UAS_ESSAY_MIN_WORDS || count > UAS_ESSAY_MAX_WORDS))) {
    return reply({ status: 'invalid' });
  }

  const correctCount = answers.filter((answer, index) => answer === exam.questions[index].key).length;
  const startedAt = Number(PropertiesService.getScriptProperties().getProperty('uas-start:' + data.courseSlug + ':' + nim));
  const minutes = startedAt ? (Date.now() - startedAt) / 60000 : Number(data.elapsedSeconds) / 60;
  const headers = UAS_BASE_HEADERS
    .concat(numbered('PG', exam.questions.length))
    .concat(numbered('Jumlah Kata Esai', exam.essays.length))
    .concat(exam.essays.map((essay, index) => 'Esai ' + (index + 1) + (essay.title ? ': ' + essay.title : '')))
    .concat(['Lewat Waktu (menit)']);
  const lateMinutes = startedAt ? minutes - UAS_DURATION_MINUTES : 0;
  const row = [
    new Date(),
    safe(data.nama),
    "'" + nim,
    safe(data.kelas),
    exam.course,
    Math.round(correctCount / exam.questions.length * 100),
    correctCount,
    exam.questions.length,
    isFinite(minutes) ? Math.round(minutes * 10) / 10 : '',
    autoSubmitted ? 'Ya' : 'Tidak'
  ].concat(answers.map((answer) => answer || '-'), wordCounts, essays.map((text) => safe(text, 20000)),
    lateMinutes > UAS_LATE_GRACE_MINUTES ? Math.round(lateMinutes * 10) / 10 : '');

  // Only the duplicate check and the append run under the lock, so each submission holds it briefly.
  return withLock(() => {
    if (uasAlreadySubmitted(exam, nim)) return reply({ status: 'duplicate' });
    sheetFor('UAS - ' + exam.course, headers).appendRow(row);
    return reply({ status: 'ok' });
  });
}

function uasAlreadySubmitted(exam, nim) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(('UAS - ' + exam.course).slice(0, 90));
  if (!sheet || sheet.getLastRow() < 2) return false;
  return sheet.getRange(2, NIM_COLUMN, sheet.getLastRow() - 1, 1).getValues()
    .some((row) => String(row[0]).replace(/^'/, '') === nim);
}

function countWords(text) {
  return String(text || '').trim().split(/\s+/).filter(Boolean).length;
}

function numbered(label, count) {
  return Array.from({ length: count }, (_, index) => label + ' ' + (index + 1));
}

function sheetFor(title, headers) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const name = String(title).slice(0, 90);
  const sheet = spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
  const current = sheet.getLastColumn() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
  if (current.length < headers.length) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Text starting with = + - @ would be evaluated as a spreadsheet formula.
function safe(value, maxLength) {
  const text = String(value == null ? '' : value).trim().slice(0, maxLength || 200);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
