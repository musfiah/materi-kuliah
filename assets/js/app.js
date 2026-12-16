/** Static course controller. URLs remain relative for GitHub Pages project sites. */
window.PortalApp = (function () {
    'use strict';

    const data = window.PortalData;
    const catalog = data.courseCatalog;
    const mobileQuery = window.matchMedia('(max-width: 1023px)');
    const state = {
        view: 'catalog', activeCourseSlug: catalog[0].slug, activeTab: 'materi',
        activeMeeting: 1, activeQuiz: 1, activeExam: 'uts', sidebarOpen: !mobileQuery.matches
    };

    // Online UAS sessions, keyed by course slug and mirrored to localStorage so the timer survives reloads.
    const examStoragePrefix = 'musfiah-uas:';
    const examSessions = {};
    const examNotices = {};
    let examTicker = null;

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[char]);
    }

    function courseMeta() { return catalog.find(course => course.slug === state.activeCourseSlug); }
    function courseDetail() { return data.courses[state.activeCourseSlug] || {}; }

    function parseUrlState() {
        const params = new URLSearchParams(location.hash.slice(1) || location.search);
        state.view = catalog.some(course => course.slug === params.get('course')) ? 'course' : 'catalog';
        if (state.view === 'catalog') return;
        state.activeCourseSlug = params.get('course');
        state.activeTab = ['materi', 'kuis', 'ujian'].includes(params.get('tab')) ? params.get('tab') : 'materi';
        state.activeMeeting = Number(params.get('meeting')) || 1;
        state.activeQuiz = state.activeMeeting;
        state.activeExam = params.get('exam') === 'uas' ? 'uas' : 'uts';
    }

    function updateUrl() {
        const params = new URLSearchParams();
        if (state.view === 'course') {
            params.set('course', state.activeCourseSlug);
            params.set('tab', state.activeTab);
            if (state.activeTab === 'ujian') params.set('exam', state.activeExam);
            else params.set('meeting', state.activeTab === 'kuis' ? state.activeQuiz : state.activeMeeting);
        }
        const url = location.pathname + (params.size ? '#' + params.toString() : '');
        if (location.pathname + location.search + location.hash !== url) history.pushState(null, '', url);
    }

    function updateSidebar() {
        const visible = state.view === 'course' && state.sidebarOpen;
        document.getElementById('portal-sidebar').hidden = !visible;
        document.getElementById('sidebar-backdrop').hidden = !(visible && mobileQuery.matches);
        const toggle = document.getElementById('sidebar-toggle');
        toggle.hidden = state.view !== 'course';
        toggle.setAttribute('aria-expanded', String(visible));
        toggle.setAttribute('aria-label', visible ? 'Tutup navigasi modul' : 'Buka navigasi modul');
        document.body.classList.toggle('sidebar-open', visible && mobileQuery.matches);
    }

    function renderSidebar() {
        const detail = courseDetail();
        const meetings = detail.meetings || [];
        const selected = (tab, item) => state.activeTab === tab && (tab === 'materi' ? state.activeMeeting === item : tab === 'ujian' ? state.activeExam === item : true);
        const current = active => active ? ' aria-current="page"' : '';
        document.getElementById('sidebar-curriculum').innerHTML = `
            <a class="sidebar-back" href="./" onclick="event.preventDefault(); PortalApp.navigateHome()">← Semua mata kuliah</a>
            <p class="sidebar-course-name">${escapeHtml(courseMeta().title)}</p>
            <p class="sidebar-label">Modul pembelajaran</p>
            <ol class="module-list">${meetings.map(meeting => `
                <li><button type="button" class="module-link"${current(selected('materi', meeting.number))} onclick="PortalApp.selectMeeting(${meeting.number})">
                    <span class="module-number">${meeting.number}</span>
                    <span><small>Pertemuan ${meeting.number}</small><strong>${escapeHtml(meeting.title)}</strong><small>Materi bacaan${detail.quizzes && detail.quizzes[meeting.number] ? ' · Kuis latihan' : ''}</small></span>
                </button></li>`).join('') || '<li class="sidebar-empty">Belum ada modul tersedia.</li>'}
            </ol>
            <p class="sidebar-label">Latihan & ujian</p>
            <div class="sidebar-evaluations">
                <button type="button"${current(selected('kuis'))} onclick="PortalApp.switchTab('kuis')">Kuis evaluasi <span>${Object.keys(detail.quizzes || {}).length}</span></button>
                <button type="button"${current(selected('ujian', 'uts'))} onclick="PortalApp.selectExam('uts')">Ujian Tengah Semester <span>UTS</span></button>
                <button type="button"${current(selected('ujian', 'uas'))} onclick="PortalApp.selectExam('uas')">Ujian Akhir Semester <span>UAS</span></button>
            </div>`;
    }

    function normalizeSelection() {
        const detail = courseDetail();
        const meetings = detail.meetings || [];
        if (meetings.length && !meetings.some(meeting => meeting.number === state.activeMeeting)) state.activeMeeting = meetings[0].number;
        const quizNumbers = Object.keys(detail.quizzes || {}).map(Number).sort((a, b) => a - b);
        if (quizNumbers.length && !quizNumbers.includes(state.activeQuiz)) state.activeQuiz = quizNumbers[0];
    }

    function renderMain(syncUrl = true) {
        normalizeSelection();
        document.body.dataset.view = state.view;
        document.getElementById('catalog-link').setAttribute('aria-current', state.view === 'catalog' ? 'page' : 'false');
        const container = document.getElementById('portal-main-view');
        if (state.view === 'catalog') {
            document.title = 'Musfiah Center — Portal Perkuliahan';
            container.innerHTML = window.PortalRenderer.renderCatalogView(data.portalMeta, catalog, data.courses);
        } else {
            const meta = courseMeta();
            const detail = courseDetail();
            const meetings = detail.meetings || [];
            document.title = `${meta.title} — Musfiah Center`;
            const tabs = [['materi', 'Materi', meetings.length], ['kuis', 'Kuis', Object.keys(detail.quizzes || {}).length], ['ujian', 'UTS & UAS', null]];
            const content = state.activeTab === 'materi'
                ? window.PortalRenderer.renderMeetingReader(meta, meetings, state.activeMeeting)
                : state.activeTab === 'kuis'
                    ? window.PortalRenderer.renderQuizView(meta, meetings, detail.quizzes, state.activeQuiz, data.quizConfig)
                    : window.PortalRenderer.renderExamView(meta, detail.exams, state.activeExam, data.quizConfig,
                        { session: examSessions[state.activeCourseSlug], notice: examNotices[state.activeCourseSlug] });
            container.innerHTML = `
                <section class="course-overview" aria-label="Informasi mata kuliah">
                    <nav class="breadcrumbs" aria-label="Lokasi halaman"><a href="./" onclick="event.preventDefault(); PortalApp.navigateHome()">Mata kuliah</a><span aria-hidden="true">›</span><span>${escapeHtml(meta.code)}</span></nav>
                    <p class="course-provider">${escapeHtml(data.portalMeta.institution)}</p>
                    <h2>${escapeHtml(meta.title)}</h2>
                    <p class="overview-byline">Pengampu: <strong>${escapeHtml(meta.lecturer)}</strong><span> · ${escapeHtml(meta.credits)} · ${meetings.length} pertemuan</span></p>
                </section>
                <nav class="course-tabs" aria-label="Bagian mata kuliah">${tabs.map(([tab, label, count]) => `
                    <button type="button"${state.activeTab === tab ? ' aria-current="page"' : ''} onclick="PortalApp.switchTab('${tab}')">${label}${count === null ? '' : `<span>${count}</span>`}</button>`).join('')}
                </nav>
                <div class="course-content">${content}</div>`;
            renderSidebar();
        }
        updateSidebar();
        refreshEssayValidity();
        if (syncUrl) updateUrl();
    }

    function finishNavigation() {
        if (mobileQuery.matches) state.sidebarOpen = false;
        renderMain();
        document.getElementById('portal-main-view').focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: 'instant' });
    }

    function navigateHome() { state.view = 'catalog'; finishNavigation(); }

    function openCourse(slug, tab = 'materi', item = 1) {
        if (!catalog.some(course => course.slug === slug)) return;
        const changedCourse = state.activeCourseSlug !== slug || state.view !== 'course';
        state.view = 'course';
        state.activeCourseSlug = slug;
        state.activeTab = ['materi', 'kuis', 'ujian'].includes(tab) ? tab : 'materi';
        if (state.activeTab === 'materi') state.activeMeeting = state.activeQuiz = Number(item) || 1;
        if (state.activeTab === 'kuis') state.activeQuiz = Number(item) || 1;
        if (state.activeTab === 'ujian') state.activeExam = item === 'uas' ? 'uas' : 'uts';
        if (changedCourse) state.sidebarOpen = !mobileQuery.matches;
        finishNavigation();
    }

    function switchTab(tab, number) {
        if (!['materi', 'kuis', 'ujian'].includes(tab)) return;
        state.activeTab = tab;
        if (number && tab === 'materi') state.activeMeeting = Number(number);
        if (number && tab === 'kuis') state.activeQuiz = Number(number);
        finishNavigation();
    }
    function selectMeeting(number) { state.activeQuiz = Number(number); switchTab('materi', number); }
    function selectQuiz(number) { switchTab('kuis', number); }
    function selectExam(type) { state.activeExam = type === 'uas' ? 'uas' : 'uts'; switchTab('ujian'); }

    function scrollToSection(event, id) {
        event.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }

    function showQuizStatus(kind, message) {
        const result = document.getElementById('portal-quiz-result');
        result.className = `quiz-result quiz-status is-${kind}`;
        result.textContent = message;
        result.hidden = false;
        result.scrollIntoView({ behavior: 'instant', block: 'center' });
    }

    async function submitQuiz(event, number) {
        event.preventDefault();
        const quiz = (courseDetail().quizzes || {})[number];
        const form = document.getElementById('portal-quiz-form');
        if (!quiz || !quiz.questions.length || !form.reportValidity()) return;
        const endpoint = (data.quizConfig || {}).endpoint;
        if (!endpoint) {
            showQuizStatus('error', 'Pengiriman kuis belum diaktifkan oleh pengelola portal. Jawaban Anda belum terkirim.');
            return;
        }

        const values = new FormData(form);
        const answers = quiz.questions.map((question, index) => Number(values.get(`q_${index}`)));
        const correctCount = answers.filter((answer, index) => answer === quiz.questions[index].correct).length;
        // The score is recorded for the lecturer only; students see the submission status, not the result.
        const payload = {
            courseSlug: state.activeCourseSlug,
            course: courseMeta().title,
            quizId: String(number),
            quizTitle: quiz.title,
            nama: String(values.get('nama')).trim(),
            nim: String(values.get('nim')).trim(),
            kelas: String(values.get('kelas')).trim(),
            score: Math.round(correctCount / quiz.questions.length * 100),
            correctCount,
            questionCount: quiz.questions.length,
            answers: answers.map(answer => String.fromCharCode(65 + answer))
        };

        const submitButton = form.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.textContent = 'Mengirim…';
        try {
            // text/plain keeps this a simple CORS request that Google Apps Script accepts without a preflight.
            const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
            const reply = await response.json();
            if (reply.status === 'ok') {
                form.remove();
                showQuizStatus('success', `Berhasil dikirim. Terima kasih, ${payload.nama}; jawaban kuis Anda sudah tercatat.`);
                return;
            }
            showQuizStatus('error', reply.status === 'duplicate'
                ? 'NIM ini sudah pernah mengirim kuis ini. Setiap NIM hanya dapat mengirim satu kali.'
                : 'Jawaban belum terkirim. Periksa isian Anda lalu coba lagi.');
        } catch {
            showQuizStatus('error', 'Jawaban belum terkirim karena gangguan koneksi. Coba kirim lagi.');
        }
        submitButton.disabled = false;
        submitButton.textContent = 'Kirim jawaban';
    }

    function saveExamSession(slug) {
        try {
            if (examSessions[slug]) localStorage.setItem(examStoragePrefix + slug, JSON.stringify(examSessions[slug]));
            else localStorage.removeItem(examStoragePrefix + slug);
        } catch { /* Private browsing: the session still runs in memory. */ }
    }

    function loadExamSessions() {
        catalog.forEach(course => {
            try {
                const saved = JSON.parse(localStorage.getItem(examStoragePrefix + course.slug));
                if (saved && Array.isArray(saved.questions)) examSessions[course.slug] = Object.assign(saved, { sending: false, syncing: false });
            } catch { /* Ignore unreadable storage. */ }
        });
        if (Object.keys(examSessions).length) {
            Object.keys(examSessions).forEach(syncExamClock);
            startExamTicker();
        }
    }

    /**
     * The countdown runs on the device clock, which can be wrong or changed mid-exam (a student once saw
     * 12 minutes jump to 74). The server keeps the real start time, so ask it for the remaining time
     * whenever the page loads or comes back to the foreground, or when the device clock jumps.
     */
    async function syncExamClock(slug) {
        const session = examSessions[slug];
        if (!session || session.sending || session.syncing) return;
        session.syncing = true;
        const params = new URLSearchParams({ action: 'uas-start', course: slug, nim: session.nim, code: session.code });
        const reply = await requestJson(`${data.quizConfig.endpoint}?${params}`);
        session.syncing = false;
        if (examSessions[slug] !== session || session.sending) return;
        if (reply.status === 'duplicate') {
            // An earlier submission was stored even though this device never saw the reply.
            delete examSessions[slug];
            saveExamSession(slug);
            examNotices[slug] = { kind: 'success', message: `Jawaban UAS untuk NIM ${session.nim} sudah tercatat.` };
            if (showingExam(slug)) renderMain(false);
            return;
        }
        if (reply.status !== 'ok') return;
        session.endAt = Date.now() + reply.remainingSeconds * 1000;
        if (session.expired && reply.remainingSeconds > 0) {
            // The device clock ran ahead; the exam is not over yet.
            session.expired = false;
            delete session.retryAt;
            delete examNotices[slug];
            if (showingExam(slug)) renderMain(false);
        }
        saveExamSession(slug);
    }

    function showingExam(slug) {
        return state.view === 'course' && state.activeTab === 'ujian' && state.activeExam === 'uas' && state.activeCourseSlug === slug;
    }

    function showExamStatus(slug, kind, message) {
        examNotices[slug] = { kind, message };
        if (!showingExam(slug)) return;
        const result = document.getElementById('portal-exam-result');
        if (!result) return;
        result.className = `quiz-result quiz-status is-${kind}`;
        result.textContent = message;
        result.hidden = false;
        result.scrollIntoView({ behavior: 'instant', block: 'center' });
    }

    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
    // Random spread keeps a whole class from retrying (or auto-submitting) in the same second.
    const jitter = (minMs, maxMs) => minMs + Math.random() * (maxMs - minMs);
    // Statuses that mean "nothing was decided": Apps Script was busy, overloaded, or unreachable.
    const retryable = status => ['busy', 'error', 'network'].includes(status);

    async function requestJson(url, options) {
        try {
            return await (await fetch(url, options)).json();
        } catch {
            // An overloaded Apps Script answers with an HTML error page, which also lands here.
            return { status: 'network' };
        }
    }

    function essayLimits(session, count) {
        return count >= session.essayMinWords && count <= session.essayMaxWords;
    }

    // Native validation blocks a manual submission until each essay is within the word range.
    function refreshEssayValidity() {
        const session = examSessions[state.activeCourseSlug];
        const form = document.getElementById('portal-exam-form');
        if (!session || !form) return;
        session.essays.forEach((essay, index) => {
            const count = window.PortalRenderer.countWords(session.essayAnswers[index]);
            const field = form.querySelector(`[name="essay_${index}"]`);
            const counter = document.getElementById(`essay-count-${index}`);
            const valid = essayLimits(session, count);
            field.setCustomValidity(valid ? '' : `Jawaban esai harus ${session.essayMinWords}–${session.essayMaxWords} kata (sekarang ${count} kata).`);
            counter.textContent = window.PortalRenderer.wordCountLabel(count, session.essayMinWords, session.essayMaxWords);
            counter.classList.toggle('is-valid', valid);
            counter.classList.toggle('is-invalid', !valid && count > 0);
        });
    }

    async function startExam(event) {
        event.preventDefault();
        const slug = state.activeCourseSlug;
        const form = document.getElementById('portal-exam-start');
        if (!form.reportValidity()) return;
        const endpoint = (data.quizConfig || {}).endpoint;
        if (!endpoint) {
            showExamStatus(slug, 'error', 'Ujian belum diaktifkan oleh pengelola portal.');
            return;
        }
        const values = new FormData(form);
        const identity = {
            nama: String(values.get('nama')).trim(),
            nim: String(values.get('nim')).trim(),
            kelas: String(values.get('kelas')).trim(),
            code: String(values.get('code')).trim()
        };
        const button = form.querySelector('button[type="submit"]');
        button.disabled = true;
        button.textContent = 'Memeriksa…';
        const params = new URLSearchParams({ action: 'uas-start', course: slug, nim: identity.nim, code: identity.code });
        let reply = await requestJson(`${endpoint}?${params}`);
        for (let attempt = 1; retryable(reply.status) && attempt <= 6; attempt++) {
            showExamStatus(slug, 'error', `Server sedang ramai. Mencoba lagi otomatis (percobaan ${attempt} dari 6)…`);
            await wait(jitter(2000, 4000 * attempt));
            reply = await requestJson(`${endpoint}?${params}`);
        }
        {
            if (reply.status === 'ok') {
                delete examNotices[slug];
                examSessions[slug] = Object.assign(identity, {
                    endAt: Date.now() + reply.remainingSeconds * 1000,
                    startedAt: Date.now(),
                    essayMinWords: reply.essayMinWords,
                    essayMaxWords: reply.essayMaxWords,
                    questions: reply.questions,
                    essays: reply.essays,
                    answers: reply.questions.map(() => ''),
                    essayAnswers: reply.essays.map(() => ''),
                    expired: false,
                    attempts: 0
                });
                saveExamSession(slug);
                startExamTicker();
                renderMain(false);
                window.scrollTo({ top: 0, behavior: 'instant' });
                return;
            }
            showExamStatus(slug, 'error', {
                denied: 'Tracking code tidak valid. Periksa kembali kode dari dosen.',
                duplicate: 'NIM ini sudah mengirim jawaban UAS mata kuliah ini. Setiap NIM hanya dapat mengerjakan satu kali.',
                invalid: 'Periksa kembali identitas Anda lalu coba lagi.'
            }[reply.status] || 'Server sedang ramai atau koneksi terganggu. Tekan Mulai ujian lagi beberapa saat lagi.');
        }
        button.disabled = false;
        button.textContent = 'Mulai ujian';
    }

    function updateExamAnswer(event) {
        const session = examSessions[state.activeCourseSlug];
        const field = event.target;
        if (!session || session.expired || !field.name) return;
        const questionMatch = /^q_(\d+)$/.exec(field.name);
        const essayMatch = /^essay_(\d+)$/.exec(field.name);
        if (questionMatch && field.checked) session.answers[Number(questionMatch[1])] = field.value;
        else if (essayMatch) {
            session.essayAnswers[Number(essayMatch[1])] = field.value;
            refreshEssayValidity();
        } else return;
        saveExamSession(state.activeCourseSlug);
    }

    function submitExam(event) {
        event.preventDefault();
        const slug = state.activeCourseSlug;
        const form = document.getElementById('portal-exam-form');
        if (!examSessions[slug] || !form || !form.reportValidity()) return;
        sendExam(slug, false);
    }

    async function sendExam(slug, autoSubmitted) {
        const session = examSessions[slug];
        if (!session || session.sending) return;
        session.sending = true;
        session.attempts += 1;
        if (showingExam(slug)) renderMain(false);
        const payload = {
            type: 'uas',
            courseSlug: slug,
            code: session.code,
            nama: session.nama,
            nim: session.nim,
            kelas: session.kelas,
            answers: session.answers,
            essays: session.essayAnswers,
            autoSubmitted,
            elapsedSeconds: Math.round((Date.now() - session.startedAt) / 1000)
        };
        // text/plain keeps this a simple CORS request that Google Apps Script accepts without a preflight.
        const post = () => requestJson(data.quizConfig.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
        let reply = await post();
        // A manual submission retries a few times on its own; a timeout submission retries from the ticker.
        for (let attempt = 1; !autoSubmitted && retryable(reply.status) && attempt <= 5; attempt++) {
            showExamStatus(slug, 'error', `Server sedang ramai. Jawaban dikirim ulang otomatis (percobaan ${attempt} dari 5)… Jangan tutup halaman.`);
            await wait(jitter(3000, 3000 + 2000 * attempt));
            session.attempts += 1;
            reply = await post();
        }
        session.sending = false;

        // A duplicate after an earlier attempt means that attempt was stored but its reply was lost.
        if (reply.status === 'ok' || (reply.status === 'duplicate' && session.attempts > 1)) {
            delete examSessions[slug];
            saveExamSession(slug);
            examNotices[slug] = { kind: 'success', message: `Berhasil dikirim. Terima kasih, ${session.nama}; jawaban UAS Anda sudah tercatat.` };
            if (showingExam(slug)) renderMain(false);
            return;
        }
        if (reply.status === 'duplicate' || reply.status === 'denied') {
            delete examSessions[slug];
            saveExamSession(slug);
            examNotices[slug] = { kind: 'error', message: reply.status === 'duplicate'
                ? 'NIM ini sudah pernah mengirim jawaban UAS mata kuliah ini.'
                : 'Tracking code tidak valid. Jawaban tidak dapat dikirim.' };
            if (showingExam(slug)) renderMain(false);
            return;
        }
        if (session.expired) session.retryAt = Date.now() + jitter(10000, 40000);
        saveExamSession(slug);
        if (showingExam(slug)) renderMain(false);
        showExamStatus(slug, 'error', session.expired
            ? 'Waktu habis. Server sedang ramai atau koneksi terganggu; jawaban Anda akan dikirim ulang otomatis. Jangan tutup halaman.'
            : reply.status === 'invalid'
                ? 'Jawaban belum terkirim. Pastikan semua soal terjawab dan setiap esai berisi jumlah kata yang diminta.'
                : 'Jawaban belum terkirim karena server ramai atau koneksi terganggu. Jawaban Anda tersimpan di perangkat ini; tekan Kirim lagi beberapa saat lagi.');
    }

    let lastTick = null;

    function tickExams() {
        // Compare the device clock with the monotonic clock: a gap means the device clock was changed.
        const tick = { wall: Date.now(), mono: performance.now() };
        const clockJump = lastTick ? (tick.wall - lastTick.wall) - (tick.mono - lastTick.mono) : 0;
        lastTick = tick;
        if (clockJump < -2000) {
            // Clock set back: keep the deadline where it was in real time until the server confirms it.
            Object.values(examSessions).forEach(session => { session.endAt += clockJump; });
        }
        if (Math.abs(clockJump) > 2000) Object.keys(examSessions).forEach(syncExamClock);
        Object.keys(examSessions).forEach(slug => {
            const session = examSessions[slug];
            const remaining = (session.endAt - Date.now()) / 1000;
            if (showingExam(slug)) {
                const clock = document.getElementById('portal-exam-clock');
                if (clock) clock.textContent = window.PortalRenderer.formatRemaining(remaining);
                document.getElementById('portal-exam-timer')?.classList.toggle('is-urgent', remaining <= 300);
            }
            if (remaining > 0 || session.sending || session.syncing || (session.retryAt && Date.now() < session.retryAt)) return;
            if (!session.expired) {
                // Everyone who started together expires together; spread their submissions over 30 seconds.
                session.expired = true;
                session.retryAt = Date.now() + jitter(0, 30000);
                saveExamSession(slug);
                if (showingExam(slug)) renderMain(false);
                showExamStatus(slug, 'success', 'Waktu habis. Jawaban Anda sedang dikirim otomatis; jangan tutup halaman.');
                return;
            }
            sendExam(slug, true);
        });
        if (!Object.keys(examSessions).length) {
            clearInterval(examTicker);
            examTicker = null;
        }
    }

    function startExamTicker() {
        if (!examTicker) {
            lastTick = { wall: Date.now(), mono: performance.now() };
            examTicker = setInterval(tickExams, 1000);
        }
    }

    function toggleSidebar() {
        state.sidebarOpen = !state.sidebarOpen;
        updateSidebar();
        if (state.sidebarOpen && mobileQuery.matches) document.querySelector('.sidebar-close').focus();
        else document.getElementById('sidebar-toggle').focus();
    }

    function init() {
        parseUrlState();
        loadExamSessions();
        renderMain(false);
        window.addEventListener('popstate', () => { parseUrlState(); renderMain(false); });
        window.addEventListener('hashchange', () => { parseUrlState(); renderMain(false); });
        // Phones pause or throttle background tabs; re-check the remaining time when the exam is shown again.
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') Object.keys(examSessions).forEach(syncExamClock);
        });
        mobileQuery.addEventListener('change', () => { state.sidebarOpen = !mobileQuery.matches; updateSidebar(); });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && mobileQuery.matches && state.sidebarOpen) toggleSidebar();
            if (event.key === 'Tab' && mobileQuery.matches && state.sidebarOpen) {
                const links = Array.from(document.getElementById('portal-sidebar').querySelectorAll('a, button'));
                const first = links[0], last = links[links.length - 1];
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
                if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
            }
        });
    }

    return { init, navigateHome, openCourse, switchTab, selectMeeting, selectQuiz, selectExam,
        scrollToSection, submitQuiz, startExam, updateExamAnswer, submitExam, toggleSidebar };
})();
document.addEventListener('DOMContentLoaded', window.PortalApp.init);
