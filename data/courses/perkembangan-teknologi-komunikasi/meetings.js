/**
 * Data Materi Perkuliahan — Perkembangan Teknologi Komunikasi
 * Pengampu: Musfiah Saidah, M.Si
 */
window.PortalData = window.PortalData || {};
window.PortalData.courses = window.PortalData.courses || {};

window.PortalData.courses['perkembangan-teknologi-komunikasi'] =
    window.PortalData.courses['perkembangan-teknologi-komunikasi'] || {};

window.PortalData.courses['perkembangan-teknologi-komunikasi'].meetings = [
    {
        number: 1,
        code: 'PTK-01',
        badge: 'Pertemuan 1',
        title: 'Pengantar Perkembangan Teknologi Komunikasi',
        subtitle: 'Definisi teknologi, komunikasi sebagai proses vs saluran, tipologi media, dan lima karakteristik teknologi komunikasi modern.',
        readingTime: '8 menit baca',
        sections: [
            { id: 'p1-definisi', label: 'Hakikat Teknologi & Kajian Jurnal' },
            { id: 'p1-proses-saluran', label: 'Communication vs Communications' },
            { id: 'p1-tipologi-peserta', label: 'Tipologi Tingkatan Komunikasi' },
            { id: 'p1-tipologi-media', label: 'Tipologi Saluran & Media' },
            { id: 'p1-karakteristik', label: '5 Karakteristik Teknologi Komunikasi' }
        ],
        content: `
            <p class="editorial-lead" id="p1-definisi">
                Menurut Berniker (1987), <strong>teknologi</strong> adalah sebuah pengetahuan yang di dalamnya memuat metode, seni, dan cara kerja untuk membangun dunia.
            </p>

            <div class="academic-box">
                <div class="academic-box-header">
                    <span>Referensi Jurnal &bull; Chapter 1 / Chapter 6</span>
                </div>
                <h4>Communication Technologies: Means of Communication as Means of Production</h4>
                <p>
                    Dalam kajian ekonomi-politik media, komunikasi berkaitan erat dengan <strong>kapitalisme</strong> dan <strong>kekuasaan (power)</strong>. Pokok-pokok analisis dalam bab ini meliputi:
                </p>
                <ul>
                    <li>Cara menyampaikan informasi melalui alat produksi komunikasi</li>
                    <li>Lima pembagian teknologi komunikasi sepanjang sejarah sosial</li>
                    <li>Kapitalisme teknologi dan transformasi teknologi</li>
                    <li>Perspektif materialisme terhadap sarana komunikasi</li>
                    <li>Struktur kepemilikan, kekuasaan, dan eksploitasi pekerja di industri media</li>
                </ul>
            </div>

            <h2 id="p1-proses-saluran">Communication vs. Communications</h2>
            <p>
                Dalam studi ilmu komunikasi, penting untuk membedakan secara konseptual antara <strong>Communication</strong> (tanpa huruf <em>s</em>) sebagai <em>proses interaksi sosial</em> penyampaian makna, dengan <strong>Communications</strong> (dengan huruf <em>s</em>) sebagai <em>saluran, perangkat, atau infrastruktur teknis</em> yang memediasi pesan tersebut.
            </p>

            <div class="table-wrapper">
                <table class="academic-table">
                    <thead>
                        <tr>
                            <th>Konteks Aktivitas</th>
                            <th>Komunikasi sebagai Proses (Communication)</th>
                            <th>Komunikasi sebagai Saluran (Communications)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Percakapan Sehari-hari</strong></td>
                            <td>Ngobrol / bertukar kabar antarindividu</td>
                            <td>Aplikasi perpesanan WhatsApp</td>
                        </tr>
                        <tr>
                            <td><strong>Kegiatan Akademik</strong></td>
                            <td>Dosen menjelaskan materi perkuliahan</td>
                            <td>Siaran Televisi / Media penyiaran</td>
                        </tr>
                        <tr>
                            <td><strong>Seni Pertunjukan</strong></td>
                            <td>Pementasan teater &amp; ekspresi peran</td>
                            <td>Konferensi video (Google Meet / Zoom)</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2 id="p1-tipologi-peserta">Tipologi Berdasarkan Jumlah Peserta &amp; Konteks</h2>
            <p>
                Berdasarkan cakupan partisipan dan konteks sosialnya, tingkatan komunikasi diklasifikasikan ke dalam lima level utama:
            </p>

            <div class="concept-list">
                <div class="concept-item">
                    <strong><span class="concept-index">01</span>Komunikasi Intrapersonal</strong>
                    <p style="margin: 0.35rem 0 0 0;">Proses komunikasi yang terjadi di dalam diri individu sendiri, seperti berpikir, bermeditasi, merenung, atau memproses informasi sebelum mengambil keputusan.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">02</span>Komunikasi Interpersonal</strong>
                    <p style="margin: 0.35rem 0 0 0;">Komunikasi tatap muka atau langsung antara dua orang maupun kelompok kecil yang memungkinkan umpan balik secara langsung (<em>real-time feedback</em>).</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">03</span>Komunikasi Kelompok</strong>
                    <p style="margin: 0.35rem 0 0 0;">Komunikasi yang berlangsung dalam kelompok terstruktur (kecil maupun besar), seperti diskusi tim, rapat kerja, atau seminar akademik.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">04</span>Komunikasi Organisasi</strong>
                    <p style="margin: 0.35rem 0 0 0;">Komunikasi yang terjadi dalam jaringan struktural suatu lembaga atau perusahaan, mencakup saluran formal (instruksi atas-bawah, laporan bawah-atas) maupun saluran informal.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">05</span>Komunikasi Massa</strong>
                    <p style="margin: 0.35rem 0 0 0;">Proses penyampaian pesan dari institusi atau komunikator terlembaga kepada khalayak luas, heterogen, dan anonim menggunakan media massa (televisi, radio, surat kabar, dan media digital).</p>
                </div>
            </div>

            <h2 id="p1-tipologi-media">Tipologi Berdasarkan Saluran &amp; Perspektif Teoretis</h2>
            <p>
                <strong>John B. Thompson</strong> membedakan tiga bentuk interaksi komunikasi: (1) <em>face-to-face interaction</em> yang bersifat dialogis (misalnya percakapan langsung dengan teman), (2) <em>mediated interaction</em> yang bersifat dialogis melalui perantara teknis (misalnya panggilan telepon), dan (3) <em>mediated quasi-interaction</em> yang bersifat monologis (misalnya siaran radio, televisi, atau surat kabar).
            </p>
            <p>
                Melanjutkan pemikiran Thompson ke era jaringan digital, <strong>Andreas Hepp</strong> merumuskan empat tipe komunikasi:
            </p>
            <ol>
                <li><strong>Direct Communication:</strong> Percakapan langsung tatap muka dengan orang lain tanpa perantara mesin.</li>
                <li><strong>Reciprocal Technically Mediated Personal Communication:</strong> Komunikasi personal timbal balik yang dimediasi perangkat teknis (contoh: percakapan telepon).</li>
                <li><strong>Produced Media Communication:</strong> Ruang komunikasi media massa terproduksi (surat kabar, radio, televisi).</li>
                <li><strong>Virtualised Media Communication:</strong> Komunikasi di dalam lingkungan digital dan berjejaring (<em>digital and networked environment</em>).</li>
            </ol>

            <h3>Klasifikasi Media Komunikasi</h3>
            <ul>
                <li><strong>Komunikasi Konvensional / Tatap Muka:</strong> Berorientasi pada kehadiran fisik tanpa perantara teknologi.</li>
                <li><strong>Komunikasi Media Cetak:</strong> Menggunakan teks tulisan atau cetakan fisik (buku, koran, majalah).</li>
                <li><strong>Komunikasi Media Elektronik:</strong> Menggunakan transmisi sinyal gelombang atau analog (radio, televisi, telepon rumah).</li>
                <li><strong>Komunikasi Digital / Media Baru (New Media):</strong> Komunikasi berbasis jaringan internet yang bersifat interaktif, konvergen, dan melampaui batas ruang/waktu (media sosial, aplikasi pesan instan, <em>videoconference</em>).</li>
            </ul>

            <h2 id="p1-karakteristik">Lima Karakteristik Teknologi Komunikasi</h2>
            <p>
                Menurut <strong>Everett M. Rogers</strong> dan para ahli komunikasi media baru, terdapat lima karakteristik utama yang melekat pada teknologi komunikasi modern:
            </p>

            <div class="concept-list">
                <div class="concept-item">
                    <strong><span class="concept-index">1.</span>Interaktivitas (Interactivity)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Kemampuan sistem teknologi komunikasi untuk memfasilitasi komunikasi timbal balik dua arah atau multi-arah secara dinamis antara pengirim dan penerima.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">2.</span>Dekonsentrasi / Demassifikasi (Demassification)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Pesan tidak lagi harus disiarkan secara massal dan seragam (<em>one-size-fits-all</em>), melainkan dapat disesuaikan secara spesifik (<em>personalized</em>) dengan kebutuhan atau minat individu.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">3.</span>Asinkron (Asynchronous)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Kemampuan mengirim dan menerima pesan tanpa terikat keharusan berada pada waktu yang bersamaan (contoh: surat elektronik/e-mail, forum diskusi, atau pesan instan).</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">4.</span>Konvergensi &amp; Digitalisasi (Convergence)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Penggabungan berbagai format media (teks, audio, gambar, video) dan fungsi saluran (telekomunikasi, komputasi, penyiaran) ke dalam satu platform tunggal berbasis kode biner/digital.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">5.</span>Jangkauan Tanpa Batas Ruang (Ubiquity / Global Reach)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Pemrosesan dan penyebaran informasi melampaui batas geografis secara cepat dan efisien, sehingga informasi dapat diakses dari mana saja dan kapan saja.</p>
                </div>
            </div>
        `
    },
    {
        number: 2,
        code: 'PTK-02',
        badge: 'Pertemuan 2',
        title: 'Teori Determinisme Teknologi vs. Konstruktivisme Sosial (SCOT)',
        subtitle: 'Membedah perdebatan klasik: apakah manusia yang mendominasi teknologi, atau teknologi yang mendominasi manusia?',
        readingTime: '7 menit baca',
        sections: [
            { id: 'p2-studi-kasus', label: 'Refleksi Kasus: Arus Informasi & Platform' },
            { id: 'p2-matriks-scot', label: 'Matriks Negosiasi Makna (POV SCOT)' },
            { id: 'p2-determinisme', label: 'Determinisme Teknologi' },
            { id: 'p2-scot', label: 'Social Construction of Technology (SCOT)' },
            { id: 'p2-komparasi', label: 'Tabel Komparasi Teori' }
        ],
        content: `
            <p class="editorial-lead">
                Pertanyaan mendasar dalam kajian teknologi komunikasi adalah: <em>"Apakah manusia yang mendominasi teknologi, atau justru teknologi yang mendominasi manusia?"</em>
            </p>

            <div class="case-study-block" id="p2-studi-kasus">
                <span class="case-study-label">Refleksi Fenomena Digital</span>
                <h4>Kontroversi Video Refleksi Maudy Ayunda</h4>
                <p>
                    Dari sudut pandang <strong>Determinasi Teknologi</strong>, teknologi mengubah perilaku manusia &rarr; mengubah cara manusia berkomunikasi &rarr; mengubah cara manusia memahami realitas. Dalam konteks video Maudy Ayunda, persoalannya bukan sekadar topik "berita buruk", melainkan kondisi ekosistem teknologi komunikasi yang membuat seseorang sulit benar-benar keluar dari terpaan arus informasi.
                </p>
            </div>

            <h2 id="p2-matriks-scot">Perspektif SCOT pada Ekosistem Platform Digital</h2>
            <p>
                Dari sudut pandang <strong>Social Construction of Technology (SCOT)</strong>, YouTube, X (Twitter), Instagram, dan Threads pada dasarnya hanyalah artefak teknologi atau platform. Cara teknologi tersebut digunakan dan makna sosial yang terbentuk sangat bergantung pada tindakan dan negosiasi pengguna:
            </p>

            <div class="table-wrapper">
                <table class="academic-table">
                    <thead>
                        <tr>
                            <th>Teknologi / Fitur</th>
                            <th>Cara Digunakan</th>
                            <th>Makna Sosial yang Terbentuk</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>YouTube</strong></td>
                            <td>Maudy membuat dan mengunggah video refleksi panjang</td>
                            <td>Ruang edukasi dan refleksi personal</td>
                        </tr>
                        <tr>
                            <td><strong>X (Twitter)</strong></td>
                            <td>Warganet memotong dan mengkritik isi video</td>
                            <td>Ruang kritik publik yang terbuka</td>
                        </tr>
                        <tr>
                            <td><strong>Threads</strong></td>
                            <td>Diskusi berantai dan tanggapan antar-pengguna</td>
                            <td>Ruang percakapan komunal</td>
                        </tr>
                        <tr>
                            <td><strong>Algoritma Rekomendasi</strong></td>
                            <td>Mengangkat potongan klip yang kontroversial</td>
                            <td>Amplifikasi dan perluasan perhatian publik</td>
                        </tr>
                        <tr>
                            <td><strong>Kolom Komentar</strong></td>
                            <td>Audiens memberikan respons pro dan kontra</td>
                            <td>Mekanisme negosiasi makna secara kolektif</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <blockquote class="editorial-quote">
                Konten yang awalnya diniatkan sebagai "Bagaimana saya menjaga kesehatan mental di tengah banjir berita buruk" dinegosiasikan ulang maknanya oleh sebagian audiens menjadi: "Orang yang memiliki privilese menyuruh masyarakat menjauh dari persoalan sosial."
                <cite>Ilustrasi Negosiasi Makna dalam Perspektif SCOT</cite>
            </blockquote>

            <h2 id="p2-determinisme">1. Determinisme Teknologi (Technological Determinism)</h2>
            <p>
                Pendekatan ini memandang bahwa teknologilah yang menjadi kekuatan otonom yang membentuk dan mengendalikan struktur masyarakat.
            </p>
            <ul>
                <li><strong>Inti Pemikiran:</strong> Perkembangan teknologi berjalan mengikuti logikanya sendiri secara otonom dan menjadi penggerak utama perubahan sosial, budaya, struktur politik, hingga pola pikir manusia.</li>
                <li><strong>Perspektif Utama:</strong> <em>"We shape our tools, and thereafter our tools shape us"</em> — Kita membentuk peralatan kita, dan setelah itu peralatan kitalah yang membentuk kita (Marshall McLuhan).</li>
                <li><strong>Contoh Sejarah:</strong> Penemuan mesin cetak Gutenberg tidak sekadar memperbanyak buku, tetapi secara struktural merombak masyarakat Eropa dari budaya lisan (<em>oral culture</em>) menuju budaya cetak/tulisan (<em>print culture</em>).</li>
            </ul>

            <h2 id="p2-scot">2. Konstruktivisme Sosial (Social Construction of Technology / SCOT)</h2>
            <p>
                Berlawanan dengan determinisme, pendekatan ini menegaskan bahwa teknologi tidak menentukan tindakan manusia, melainkan tindakan manusialah yang membentuk teknologi.
            </p>
            <ul>
                <li><strong>Inti Pemikiran:</strong> Perkembangan, desain, bentuk, dan pemanfaatan teknologi merupakan hasil dari proses negosiasi sosial, budaya, politik, dan ekonomi oleh berbagai kelompok sosial yang relevan (<em>relevant social groups</em>).</li>
                <li><strong>Perspektif Utama:</strong> Manusia memiliki agensi atau kendali penuh (<em>human agency</em>) untuk menerima, menolak, memodifikasi, atau menyematkan makna tertentu pada suatu teknologi.</li>
                <li><strong>Contoh Kontemporer:</strong> Ponsel pintar (<em>smartphone</em>) dirancang dengan spesifikasi teknis tertentu, namun cara masyarakat menggunakannya—seperti melahirkan budaya kerja <em>work-from-anywhere</em> atau profesi <em>content creator</em>—ditentukan oleh kebutuhan dan konstruksi sosial masyarakatnya.</li>
            </ul>

            <h2 id="p2-komparasi">Perbandingan Determinisme Teknologi vs. SCOT</h2>
            <div class="table-wrapper">
                <table class="academic-table">
                    <thead>
                        <tr>
                            <th>Aspek Analisis</th>
                            <th>Determinisme Teknologi</th>
                            <th>Konstruktivisme Sosial (SCOT)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Arah Pengaruh</strong></td>
                            <td>Teknologi &rarr; Masyarakat</td>
                            <td>Masyarakat &rarr; Teknologi</td>
                        </tr>
                        <tr>
                            <td><strong>Peran Manusia</strong></td>
                            <td>Pasif / beradaptasi mengikuti arus teknologi</td>
                            <td>Aktif / memiliki agensi membentuk arah teknologi</td>
                        </tr>
                        <tr>
                            <td><strong>Pandangan Utama</strong></td>
                            <td>Teknologi adalah kausa utama perubahan sosial</td>
                            <td>Teknologi adalah produk dari interaksi &amp; kebutuhan sosial</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `
    },
    {
        number: 3,
        code: 'PTK-03',
        badge: 'Pertemuan 3',
        title: 'Tiga Era Teknologi Komunikasi & Teori Difusi Inovasi',
        subtitle: 'Perbandingan era cetak, elektronik, dan digital, peta konglomerasi media, serta studi kasus adopsi QRIS di Desa Kanekes Baduy.',
        readingTime: '9 menit baca',
        sections: [
            { id: 'p3-tiga-era', label: 'Perbandingan Tiga Era Teknologi' },
            { id: 'p3-konglomerasi', label: 'Peta Konsentrasi Media di Indonesia' },
            { id: 'p3-difusi-inovasi', label: 'Teori Difusi Inovasi (Rogers, 1962)' },
            { id: 'p3-tahap-implementasi', label: '8 Tahap Implementasi Teknologi' },
            { id: 'p3-riset-baduy', label: 'Studi Kasus: Digital Payment Suku Baduy' },
            { id: 'p3-adopsi-adopter', label: '5 Tahap Adopsi & 5 Kelompok Adopter' }
        ],
        content: `
            <p class="editorial-lead" id="p3-tiga-era">
                Evolusi teknologi komunikasi dapat dipetakan ke dalam tiga babak besar: <strong>Era Cetak</strong>, <strong>Era Elektronik</strong>, dan <strong>Era Digital</strong>. Setiap era merombak sifat pesan, kecepatan distribusi, hingga posisi khalayak.
            </p>

            <h2>Matriks Perbandingan Tiga Era Teknologi Komunikasi</h2>
            <div class="table-wrapper">
                <table class="academic-table">
                    <thead>
                        <tr>
                            <th>Aspek</th>
                            <th>Era Cetak</th>
                            <th>Era Elektronik</th>
                            <th>Era Digital</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Teknologi Utama</strong></td>
                            <td>Mesin cetak, kertas</td>
                            <td>Radio, televisi, sinyal analog</td>
                            <td>Komputer, internet, <em>smartphone</em></td>
                        </tr>
                        <tr>
                            <td><strong>Bentuk Pesan</strong></td>
                            <td>Teks dan gambar statis</td>
                            <td>Audio dan audiovisual</td>
                            <td>Multimedia terkonvergensi</td>
                        </tr>
                        <tr>
                            <td><strong>Kecepatan &amp; Jangkauan</strong></td>
                            <td>Lambat, bergantung distribusi fisik</td>
                            <td><em>Real-time</em>, dibatasi jangkauan pemancar</td>
                            <td>Seketika (instan), tanpa batas geografis</td>
                        </tr>
                        <tr>
                            <td><strong>Pola Komunikasi</strong></td>
                            <td>Satu arah (<em>one-to-many</em>)</td>
                            <td>Satu arah (<em>one-to-many</em>)</td>
                            <td>Multiarah / berjejaring (<em>many-to-many</em>)</td>
                        </tr>
                        <tr>
                            <td><strong>Peran Audiens</strong></td>
                            <td>Pembaca pasif</td>
                            <td>Pendengar / penonton pasif</td>
                            <td><strong>Prosumer aktif</strong> (produsen sekaligus konsumen)</td>
                        </tr>
                        <tr>
                            <td><strong>Gatekeeping</strong></td>
                            <td>Redaksi dan pemilik modal cetak</td>
                            <td>Stasiun penyiaran terpusat</td>
                            <td>Terdesentralisasi; setiap individu dapat memproduksi konten</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="academic-box" id="p3-konglomerasi">
                <div class="academic-box-header">
                    <span>Peta Industri Media &bull; Merlyna Lim (2012)</span>
                </div>
                <h4>Map of Media Concentration in Indonesia</h4>
                <p>
                    Pemetaan konsentrasi kepemilikan media di Indonesia menunjukkan struktur oligopoli di mana saluran televisi, radio, media cetak, dan portal daring terpusat pada sejumlah grup konglomerasi besar: <strong>MNC Group, Kompas Gramedia Group, Jawa Pos Group, Trans Corpora (Para Group), Visi Media Asia (Bakrie), Lippo Group, EMTEK Group, Mugi Reka Abadi (MRA) Group, Media Group, KM Bali Post, Tempo Inti Media</strong>, di samping lembaga penyiaran publik negara (<strong>TVRI &amp; RRI</strong>).
                </p>
            </div>

            <h2 id="p3-difusi-inovasi">Teori Difusi Inovasi (Everett M. Rogers, 1962)</h2>
            <p>
                <strong>Difusi inovasi</strong> adalah teori yang menjelaskan bagaimana, mengapa, dan seberapa cepat suatu inovasi—baik berupa gagasan baru, produk teknologi, praktik kerja, maupun metode baru—disebarluaskan dan diadopsi oleh individu atau kelompok di dalam suatu sistem sosial. Teori ini diperkenalkan oleh Everett M. Rogers melalui karyanya <em>Diffusion of Innovations</em> (1962).
            </p>

            <h3 id="p3-tahap-implementasi">Delapan Tahap Implementasi Teknologi dalam Komunikasi Massa</h3>
            <div class="step-grid">
                <div class="step-card">
                    <span class="step-card-num">TAHAP 01</span>
                    <strong>Identifikasi Kebutuhan</strong>
                </div>
                <div class="step-card">
                    <span class="step-card-num">TAHAP 02</span>
                    <strong>Perencanaan &amp; Persiapan</strong>
                </div>
                <div class="step-card">
                    <span class="step-card-num">TAHAP 03</span>
                    <strong>Pengadaan / Pengembangan</strong>
                </div>
                <div class="step-card">
                    <span class="step-card-num">TAHAP 04</span>
                    <strong>Pelaksanaan Implementasi</strong>
                </div>
                <div class="step-card">
                    <span class="step-card-num">TAHAP 05</span>
                    <strong>Pelatihan &amp; Pendampingan</strong>
                </div>
                <div class="step-card">
                    <span class="step-card-num">TAHAP 06</span>
                    <strong>Komunikasi &amp; Koordinasi</strong>
                </div>
                <div class="step-card">
                    <span class="step-card-num">TAHAP 07</span>
                    <strong>Evaluasi &amp; Penyempurnaan</strong>
                </div>
                <div class="step-card">
                    <span class="step-card-num">TAHAP 08</span>
                    <strong>Implementasi Komunikasi Massa</strong>
                </div>
            </div>

            <div class="case-study-block" id="p3-riset-baduy">
                <span class="case-study-label">Studi Kasus Riset Dosen &bull; Jurnal Ilmiah (2022)</span>
                <h4>Difusi Inovasi Program Digital Payment di Desa Kanekes Baduy</h4>
                <p style="font-size: 0.88em; color: var(--ink-muted); margin-bottom: 0.75rem;">
                    <strong>Penulis:</strong> Musfiah Saidah, Hilda Trianutami, &amp; Fidya Sukma Amani (Program Studi Komunikasi dan Penyiaran Islam, UIN Syarif Hidayatullah Jakarta) &mdash; Diterima 14 Oktober 2022, Disetujui 16 Desember 2022.
                </p>
                <p>
                    <strong>Ringkasan Kajian:</strong> Komunikasi merupakan kunci utama dalam membangun interaksi komunitas dan memperkenalkan perubahan. Masyarakat Baduy (khususnya Baduy Luar di Desa Kanekes) mulai beradaptasi dengan teknologi pembayaran digital (QRIS) untuk memfasilitasi transaksi wisatawan dan pemasaran kerajinan lokal, sembari tetap melakukan negosiasi ketat agar tidak melanggar nilai-nilai adat tradisional mereka.
                </p>
            </div>

            <h2 id="p3-adopsi-adopter">Lima Tahap Adopsi &amp; Lima Kategori Adopter</h2>
            <p>
                Rogers membagi proses mental yang dilalui seseorang saat mengadopsi inovasi ke dalam <strong>5 tahap berurutan</strong>, serta mengelompokkan anggota masyarakat ke dalam <strong>5 kategori adopter</strong> berdasarkan kecepatan mereka menerima inovasi:
            </p>

            <div class="table-wrapper">
                <table class="academic-table">
                    <thead>
                        <tr>
                            <th>5 Tahap Proses Keputusan Inovasi</th>
                            <th>Penjelasan Tahapan</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>1. Knowledge (Pengetahuan)</strong></td>
                            <td>Individu pertama kali mengetahui keberadaan suatu inovasi dan memahami fungsi dasarnya.</td>
                        </tr>
                        <tr>
                            <td><strong>2. Persuasion (Pembentukan Sikap)</strong></td>
                            <td>Individu mulai tertarik, mencari informasi lebih dalam, serta menimbang manfaat dan kelemahan inovasi.</td>
                        </tr>
                        <tr>
                            <td><strong>3. Decision (Keputusan)</strong></td>
                            <td>Individu mengambil pilihan untuk menerima (mengadopsi) atau menolak inovasi tersebut.</td>
                        </tr>
                        <tr>
                            <td><strong>4. Implementation (Pelaksanaan)</strong></td>
                            <td>Individu mulai menggunakan atau menerapkan inovasi dalam aktivitas nyata.</td>
                        </tr>
                        <tr>
                            <td><strong>5. Confirmation (Konfirmasi)</strong></td>
                            <td>Individu mencari penguatan atas keputusannya dan mengevaluasi apakah akan terus menggunakan atau meninggalkan inovasi.</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h3>Lima Kelompok Adopter Berdasarkan Kecepatan Adopsi</h3>
            <ul>
                <li><strong>Innovators / Perintis (2,5%):</strong> Kelompok paling pertama yang berani mencoba gagasan baru, menyukai tantangan teknologi, dan siap menanggung risiko ketidakpastian.</li>
                <li><strong>Early Adopters / Pengadopsi Awal (13,5%):</strong> Kelompok pemuka pendapat (<em>opinion leaders</em>) yang dihormati di lingkungannya dan menjadi panutan bagi masyarakat sekitar.</li>
                <li><strong>Early Majority / Mayoritas Awal (34%):</strong> Kelompok pragmatis yang mengadopsi inovasi setelah melihat bukti keberhasilan nyata dari para pengadopsi awal.</li>
                <li><strong>Late Majority / Mayoritas Akhir (34%):</strong> Kelompok skeptis yang baru mengadopsi inovasi karena dorongan kebutuhan ekonomi atau tekanan sosial lingkungan.</li>
                <li><strong>Laggards / Kaum Tradisional (16%):</strong> Kelompok paling akhir yang berpegang kuat pada tradisi lama dan sangat kritis terhadap perubahan teknologi baru.</li>
            </ul>
        `
    },
    {
        number: 4,
        code: 'PTK-04',
        badge: 'Pertemuan 4',
        title: 'Masyarakat Informasi, Masyarakat Jaringan & Masyarakat Maya',
        subtitle: 'Transformasi budaya offline ke digital, konsep Information Age & Network Society Manuel Castells, serta gerakan perubahan sosial.',
        readingTime: '8 menit baca',
        sections: [
            { id: 'p4-pengantar', label: 'Tiga Konsep Masyarakat Digital' },
            { id: 'p4-budaya', label: 'Pergeseran Budaya Offline ke Digital' },
            { id: 'p4-castells', label: 'Network Society (Manuel Castells)' },
            { id: 'p4-empat-pilar', label: 'Produksi, Power, Experience & Jaringan' },
            { id: 'p4-perubahan-sosial', label: 'Cultural Communes vs Alternative Networks' }
        ],
        content: `
            <p class="editorial-lead" id="p4-pengantar">
                Masyarakat informasi bukan sekadar masyarakat yang menggunakan perangkat teknologi. Teknologi jaringan mengubah secara fundamental cara masyarakat bekerja, menggunakan kekuasaan, berkomunikasi, membangun identitas, dan menjalani kehidupan sehari-hari.
            </p>

            <div class="concept-list">
                <div class="concept-item">
                    <strong><span class="concept-index">01</span>Masyarakat Informasi (Information Society)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Menjadikan <strong>informasi</strong> sebagai sumber daya ekonomi, politik, dan produksi yang paling utama.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">02</span>Masyarakat Jaringan (Network Society)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Menjadikan <strong>konektivitas dan simpul jaringan</strong> sebagai struktur pengorganisasian masyarakat.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">03</span>Masyarakat Maya (Cyber Society)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Menjadikan <strong>ruang digital (cyberspace)</strong> sebagai ruang interaksi sosial dan pembentukan budaya baru.</p>
                </div>
            </div>

            <h2 id="p4-budaya">Transformasi Praktik Budaya: Offline ke Digital</h2>
            <p>
                Kehadiran ruang siber memindahkan sekaligus memodifikasi berbagai aktivitas sosial harian ke dalam bentuk praktik budaya digital baru:
            </p>

            <div class="table-wrapper">
                <table class="academic-table">
                    <thead>
                        <tr>
                            <th>Praktik Budaya Offline</th>
                            <th>Transformasi Budaya Digital</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>Gosip dari mulut ke mulut</td><td><strong>Spill</strong> (membongkar utas/cerita di media sosial)</td></tr>
                        <tr><td>Surat fisik</td><td><strong>DM (Direct Message)</strong></td></tr>
                        <tr><td>Nongkrong di ruang fisik</td><td><strong>Virtual community</strong> (komunitas daring)</td></tr>
                        <tr><td>Papan pengumuman</td><td><strong>Instagram Story / Status</strong></td></tr>
                        <tr><td>Demonstrasi jalanan</td><td><strong>Digital activism</strong> (petisi daring, kampanye tagar)</td></tr>
                        <tr><td>Majalah cetak</td><td><strong>TikTok / YouTube</strong></td></tr>
                        <tr><td>Idola televisi</td><td><strong>Influencer / Kreator Konten</strong></td></tr>
                        <tr><td>Forum diskusi tatap muka</td><td><strong>Discord / Reddit</strong></td></tr>
                        <tr><td>Album foto cetak</td><td><strong>Feed Instagram</strong></td></tr>
                        <tr><td>Buku harian (<em>diary</em>)</td><td><strong>Vlog (Video Blog)</strong></td></tr>
                    </tbody>
                </table>
            </div>

            <blockquote class="editorial-quote" id="p4-castells">
                "Dulu masyarakat dibentuk oleh tempat kita tinggal. Sekarang, masyarakat juga dibentuk oleh jaringan tempat kita terhubung."
                <cite>Manuel Castells &mdash; The Information Age: Economy, Society and Culture</cite>
            </blockquote>

            <div class="academic-box">
                <div class="academic-box-header">
                    <span>Pertanyaan Refleksi &amp; Diskusi Kelas</span>
                </div>
                <p style="margin: 0; font-weight: 600; color: var(--ink-primary);">
                    "Apakah teknologi membuat manusia semakin terhubung, atau justru semakin terpisah?"
                </p>
            </div>

            <h2 id="p4-empat-pilar">Bagaimana Manuel Castells Melihat Masyarakat Jaringan</h2>
            <p>
                Dalam kerangka <em>Information Age: Network Society</em>, teknologi digital membentuk jaringan yang merombak cara masyarakat bekerja, berinteraksi, dan menjalankan kekuasaan. Castells membedah masyarakat melalui empat dimensi utama:
            </p>

            <div class="concept-list">
                <div class="concept-item">
                    <strong><span class="concept-index">1.</span>Produksi (Production)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Bagaimana manusia bekerja dan menghasilkan nilai ekonomi. <br><em>Contoh:</em> Kreator konten memproduksi video digital dan memperoleh pendapatan melalui <em>endorsement</em> atau monetisasi platform.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">2.</span>Kekuasaan (Power)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Siapa yang memiliki kapasitas memengaruhi pikiran dan tindakan orang lain. <br><em>Contoh:</em> <em>Influencer</em>, algoritma rekomendasi, dan pemilik platform digital dapat menentukan wacana apa yang menjadi viral.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">3.</span>Pengalaman (Experience)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Bagaimana manusia menjalani kehidupan sehari-hari dan membangun identitas diri. <br><em>Contoh:</em> Pengguna media sosial mengonstruksi citra diri (<em>personal branding</em>) dan memperoleh pengakuan sosial.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">4.</span>Teknologi Jaringan (Network Technology)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Infrastruktur yang mengubah cara produksi, kekuasaan, dan pengalaman berlangsung. <br><em>Contoh:</em> Internet dan platform digital memungkinkan ketiga dimensi di atas terjadi secara instan, lintas batas, dan saling terhubung.</p>
                </div>
            </div>

            <h2 id="p4-perubahan-sosial">Dinamika Perubahan Sosial: Cultural Communes vs. Alternative Networks</h2>
            <p>
                Menurut Castells, di dalam masyarakat jaringan, perubahan sosial tidak selalu terjadi dengan memperbaiki sistem yang sudah ada dari dalam. Sering kali, perubahan justru muncul dari kelompok di luar jaringan dominan yang menawarkan nilai, identitas, atau cara hidup yang berbeda:
            </p>

            <div class="table-wrapper">
                <table class="academic-table">
                    <thead>
                        <tr>
                            <th>Dimensi Perbandingan</th>
                            <th>Cultural Communes</th>
                            <th>Alternative Networks</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Orientasi Utama</strong></td>
                            <td>Mempertahankan identitas dan nilai komunal</td>
                            <td>Membangun proyek perubahan sosial baru</td>
                        </tr>
                        <tr>
                            <td><strong>Bentuk Organisasi</strong></td>
                            <td>Cenderung membentuk komunitas yang erat</td>
                            <td>Cenderung membentuk jaringan terbuka lintas kelompok</td>
                        </tr>
                        <tr>
                            <td><strong>Sikap terhadap Sistem Dominan</strong></td>
                            <td>Menolak nilai-nilai dominan demi menjaga kemurnian kelompok</td>
                            <td>Menawarkan alternatif kebijakan dan nilai baru kepada publik</td>
                        </tr>
                        <tr>
                            <td><strong>Pertanyaan Kunci</strong></td>
                            <td>Fokus pada <strong>"Siapa kami"</strong></td>
                            <td>Fokus pada <strong>"Apa yang ingin kami ubah"</strong></td>
                        </tr>
                        <tr>
                            <td><strong>Contoh Gerakan</strong></td>
                            <td>Komunitas keagamaan eksklusif / identitas etnis</td>
                            <td>Gerakan lingkungan hidup, HAM, dan keadilan gender</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `
    },
    {
        number: 5,
        code: 'PTK-05',
        badge: 'Pertemuan 5',
        title: 'Cybercrime, Manajemen Privasi Komunikasi (CPM) & KBGO',
        subtitle: 'Kejahatan ruang siber, teori batas privasi Sandra Petronio, serta analisis Kekerasan Berbasis Gender Online.',
        readingTime: '9 menit baca',
        sections: [
            { id: 'p5-kasus-1', label: 'Studi Kasus 1: Akun Anonim Kampus' },
            { id: 'p5-cybercrime', label: 'Konsep & Perspektif Cybercrime' },
            { id: 'p5-cpm', label: 'Teori Communication Privacy Management' },
            { id: 'p5-kasus-2', label: 'Studi Kasus 2: Second Account & Privasi' },
            { id: 'p5-kbgo', label: 'Kekerasan Berbasis Gender Online (KBGO)' }
        ],
        content: `
            <div class="case-study-block" id="p5-kasus-1">
                <span class="case-study-label">Studi Kasus 1 &bull; Diskusi Pembuka</span>
                <h4>Akun Palsu di Lingkungan Kampus</h4>
                <p>
                    <em>"Seorang mahasiswa membuat akun anonim untuk mengkritik kebijakan kampus. Suatu hari, akun tersebut mengunggah tangkapan layar percakapan pribadi seorang dosen, disertai nomor telepon dan tuduhan yang belum terverifikasi. Unggahan itu kemudian tersebar luas."</em>
                </p>
                <p style="margin-bottom: 0.35rem;"><strong>Pertanyaan Analisis Kelas:</strong></p>
                <ol style="margin-bottom: 0;">
                    <li>Apakah penggunaan akun anonim secara otomatis termasuk <em>cybercrime</em>? Mengapa?</li>
                    <li>Bentuk-bentuk penyalahgunaan digital apa saja yang terjadi dalam kasus tersebut (mis. <em>doxing</em>, pencemaran nama baik, pelanggaran data pribadi)?</li>
                    <li>Apa dampak kasus tersebut terhadap privasi, reputasi akademik, dan kepercayaan sosial di lingkungan kampus?</li>
                </ol>
            </div>

            <h2 id="p5-cybercrime">Pengertian &amp; Perspektif Teoretis Cybercrime</h2>
            <p>
                <strong>David S. Wall (2001)</strong> mengkaji kejahatan internet sebagai fenomena yang berkaitan erat dengan perubahan teknologi, struktur jaringan, dan terbukanya peluang baru untuk melakukan pelanggaran. Pendekatan Wall menjelaskan bahwa internet bukan sekadar alat komunikasi, melainkan juga <strong>lingkungan sosial baru</strong> tempat berlangsungnya aktivitas kriminal.
            </p>
            <p>
                <strong>Thomas dan Loader (2000)</strong> mendefinisikan <em>cybercrime</em> sebagai aktivitas yang dimediasi komputer (<em>computer-mediated activities</em>) yang bersifat melanggar hukum maupun melanggar norma sosial tertentu di dalam lingkungan jaringan elektronik.
            </p>
            <p>
                Dengan demikian, <em>cybercrime</em> bukan semata-mata persoalan teknis perangkat keras atau kode pemrograman, melainkan berkaitan langsung dengan perilaku manusia, pola komunikasi, kepercayaan, identitas, dan relasi sosial di ruang digital.
            </p>

            <div class="academic-box">
                <div class="academic-box-header">
                    <span>Rumusan Definisi Utama</span>
                </div>
                <p style="margin: 0;">
                    <strong>Cybercrime</strong> adalah tindakan melanggar hukum yang memanfaatkan komputer, jaringan internet, atau teknologi digital sebagai <em>sarana</em>, <em>sasaran</em>, maupun <em>lingkungan</em> terjadinya kejahatan. Dalam perspektif Perkembangan Teknologi Komunikasi, <em>cybercrime</em> merupakan salah satu konsekuensi dari transformasi cara manusia berkomunikasi—dari interaksi tatap muka menuju komunikasi termediasi teknologi yang terhubung dalam jaringan global.
                </p>
            </div>

            <h2 id="p5-cpm">Teori Manajemen Privasi Komunikasi (Communication Privacy Management / CPM)</h2>
            <p>
                Setiap individu memiliki kapasitas sekaligus hak untuk memilih apakah akan menyampaikan atau menyimpan informasi pribadinya. Menurut <strong>Sandra Petronio (2002)</strong> (dalam Griffin, Ledbetter, &amp; Sparks, 2019: 145), manusia mengelola batas-batas privasi (<em>privacy boundaries</em>) melalui tiga elemen utama:
            </p>

            <div class="concept-list">
                <div class="concept-item">
                    <strong><span class="concept-index">01</span>Kepemilikan Privasi (Privacy Ownership)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Informasi privat yang dimiliki oleh seseorang dan tidak diketahui oleh pihak lain. Ketika informasi tersebut dibagikan kepada orang lain, penerima informasi menjadi <em>co-owner</em> (pemilik bersama) yang terikat tanggung jawab batas privasi.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">02</span>Kontrol Privasi (Privacy Control)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Keputusan dan aturan yang dibuat individu terkait kapan, bagaimana, dan kepada siapa informasi pribadi tersebut diberikan atau ditutup.</p>
                </div>
                <div class="concept-item">
                    <strong><span class="concept-index">03</span>Turbulensi Privasi (Privacy Turbulence)</strong>
                    <p style="margin: 0.35rem 0 0 0;">Kondisi ketika pengelolaan privasi mengalami kegagalan atau pelanggaran dan tidak berjalan sesuai ekspektasi pemilik informasi (misalnya penyebaran tangkapan layar rahasia tanpa izin).</p>
                </div>
            </div>

            <div class="case-study-block" id="p5-kasus-2">
                <span class="case-study-label">Studi Kasus 2 &bull; Analisis CPM &amp; Keamanan Digital</span>
                <h4>Dari Second Account ke Kekerasan Digital</h4>
                <p>
                    <em>"Seorang mahasiswi memiliki akun Instagram kedua (second account) yang hanya diikuti oleh teman-teman dekatnya. Ia mengunggah cerita tentang pengalaman pribadi dan hubungan yang sedang dijalani. Salah satu pengikut mengambil tangkapan layar (screenshot) tanpa sepengetahuannya, lalu mengirimkannya kepada orang lain disertai komentar yang mempermalukan korban. Setelah terjadi konflik, seseorang mengancam akan menyebarkan foto pribadi korban ke grup kampus."</em>
                </p>
                <p style="margin-bottom: 0.35rem;"><strong>Pertanyaan Diskusi:</strong></p>
                <ol style="margin-bottom: 0;">
                    <li>Di bagian mana terjadi perubahan konteks komunikasi (<em>context collapse</em>) dari ruang privat terbatas menjadi konsumsi publik?</li>
                    <li>Bagaimana konsep <em>Privacy Ownership</em>, <em>Privacy Control</em>, dan <em>Privacy Turbulence</em> dalam teori CPM menjelaskan kasus ini?</li>
                    <li>Apakah kasus tersebut termasuk pelanggaran privasi, KBGO, <em>cybercrime</em>, atau irisan dari ketiganya?</li>
                </ol>
            </div>

            <h2 id="p5-kbgo">Kekerasan Berbasis Gender Online (KBGO)</h2>
            <p>
                <strong>Kekerasan Berbasis Gender Online (KBGO)</strong> adalah segala bentuk kekerasan yang difasilitasi oleh teknologi digital dan berakar pada ketimpangan gender, relasi kuasa yang timpang, atau norma gender yang merugikan korban.
            </p>
            <ul>
                <li><strong>Medium Penyebaran:</strong> Dapat terjadi melalui media sosial, aplikasi perpesanan instan, forum daring, situs web, hingga manipulasi teknologi berbasis kecerdasan buatan (seperti <em>deepfake</em> non-konsensual).</li>
                <li><strong>Dampak Multidimensi:</strong> Dampaknya tidak berhenti di ruang virtual; korban dapat mengalami trauma psikologis berat, pengucilan sosial, kerugian akademik/ekonomi, hingga ancaman langsung terhadap keselamatan fisik.</li>
                <li><strong>Perspektif Ilmu Komunikasi:</strong> KBGO perlu dipahami secara kritis sebagai penyalahgunaan pesan, representasi visual, identitas, dan akses jaringan digital untuk melecehkan, mengontrol, mempermalukan, atau mengintimidasi seseorang.</li>
            </ul>
        `
    },
    // Sumber: "tambahan_pertekom.pdf" hlm. 1-61 (SHA-256 d00a3d3c…; audit docs/content/perkembangan-teknologi-komunikasi/pertemuan-06.md)
    {
        number: 6,
        code: 'PTK-06',
        badge: 'Pertemuan 6',
        title: "Isu Kontemporer Teknologi Komunikasi",
        subtitle: "Kecerdasan buatan dan automasi, etika dan regulasi teknologi komunikasi, literasi digital, serta perubahan industri televisi dan radio.",
        sections: [
            { id: "ptk6-topik-1", label: "Kecerdasan Buatan (AI) & Automasi dalam Konteks Pertekom" },
            { id: "ptk6-topik-2", label: "Isu Etika dan Regulasi dalam Teknologi Komunikasi" },
            { id: "ptk6-topik-3", label: "Literasi Digital" },
            { id: "ptk6-topik-4", label: "Teknologi Komunikasi dan Industri Televisi & Radio" }
        ],
        content: `
<!-- Sumber: tambahan_pertekom.pdf hlm. 1-12 -->
<h2 id="ptk6-topik-1">Kecerdasan Buatan (AI) &amp; Automasi dalam Konteks Pertekom</h2>
<!-- ptk-tambahan-p001: sampul topik, dijadikan judul h2. Judul sumber berhuruf kapital semua dinormalisasi. Baris nama kelompok penyaji pada sampul tidak ditampilkan (aturan tampilan profesional); sampul tidak memuat subjudul lain. -->
<!-- ptk-tambahan-p002: Latar Belakang -->
<h3 id="ptk-tambahan-p002">Latar Belakang</h3>
<p>Evolusi komunikasi telah membawa manusia dari era prasejarah menuju era Kecerdasan Buatan (AI). Melalui paradigma Human-Machine Communication, AI kini bukan sekadar alat perantara, melainkan entitas yang berinteraksi langsung dengan kita untuk menyelesaikan tugas, mencari informasi, hingga memberikan dukungan emosional layaknya sesama manusia.</p>
<p>Meskipun mempermudah interaksi, AI juga memicu tantangan baru di era post-truth, terutama terkait risiko hoaks dan disinformasi. Oleh karena itu, makalah ini secara khusus mengkaji sejarah evolusi AI, pergeseran hubungan antara manusia dan mesin, serta landasan etika dalam menggunakannya sebagai instrumen komunikasi modern.</p>
<!-- ptk-tambahan-p003: Definisi Kecerdasan Buatan AI -->
<h3 id="ptk-tambahan-p003">Definisi Kecerdasan Buatan AI</h3>
<p>Secara etimologis, istilah Artificial berarti buatan atau diciptakan oleh manusia, sedangkan Intelligence berarti kecerdasan, yaitu kemampuan untuk memahami, mempelajari, menalar, dan menerapkan pengetahuan.</p>
<p>Istilah Artificial Intelligence diperkenalkan oleh John McCarthy pada tahun 1956 melalui proposal Konferensi Dartmouth. Peristiwa tersebut menjadi salah satu tonggak penting dalam perkembangan AI sebagai bidang ilmu tersendiri.</p>
<!-- ptk-tambahan-p004: AI Menurut Para Ahli. Nama ahli pada sumber berhuruf kapital semua; dinormalisasi. Ejaan sumber dipertahankan: Petter Norvig (kemungkinan Peter Norvig), Menacakup emapat (kemungkinan Mencakup empat); tidak dikoreksi tanpa konfirmasi. -->
<h3 id="ptk-tambahan-p004">AI Menurut Para Ahli</h3>
<div class="concept-list">
<div class="concept-item"><span class="concept-index">1</span><div><h4>John McCarthy</h4><p>AI adalah ilmu dan rekayasa untuk membuat mesin cerdas, terutama melalui program komputer.</p></div></div>
<div class="concept-item"><span class="concept-index">2</span><div><h4>Alan Turing</h4><p>kecerdasan mesin dapat diuji melalui kemampuannya menghasilkan respons yang menyerupai manusia melalui Turing Test</p></div></div>
<div class="concept-item"><span class="concept-index">3</span><div><h4>Stuart Russell dan Petter Norvig</h4><p>Menacakup emapat pendekatan, yaitu berpikir seperti manusia, bertindak seperti manusia, berpikir rasional, dan bertindak rasional</p></div></div>
</div>
<!-- ptk-tambahan-p005: Sejarah AI (periode bernomor 1 sampai 3) -->
<h3 id="ptk-tambahan-p005">Sejarah AI</h3>
<div class="concept-list">
<div class="concept-item"><span class="concept-index">1</span><div><h4>Periode 1940-an–1950-an</h4><p>Pada 1950, Alan Turing memperkenalkan gagasan untuk menguji kemampuan mesin dalam menunjukkan perilaku cerdas melalui tulisan Computing Machinery and Intelligence.</p></div></div>
<div class="concept-item"><span class="concept-index">2</span><div><h4>Periode 1956</h4><p>Dartmouth di Amerika Serikat menjadi tonggak penting lahirnya AI sebagai bidang penelitian. Istilah Artificial Intelligence semakin dikenal. Penelitiannya berfokus pada kemampuan komputer untuk memecahkan masalah dan penalaran.</p></div></div>
<div class="concept-item"><span class="concept-index">3</span><div><h4>Periode 1960-an–1970-an</h4><p>ELIZA, program chatbot yang dikembangkan Joseph Weizenbaum pada 1960-an untuk menirukan percakapan manusia. ELIZA menjadi salah satu contoh awal interaksi antara manusia dan komputer melalui bahasa.</p></div></div>
<!-- h3 ptk-tambahan-p006 digabung ke bagian sebelumnya (judul sumber: Sejarah AI (Lanjutan)). Pada sumber, empat periode lanjutan ini tidak bernomor; penomoran tidak ditambahkan. -->
<div class="concept-item"><div><h4>Periode 1970-an–1990-an</h4><p>AI mulai dikembangkan melalui sistem pakar yang menggunakan pengetahuan dan aturan untuk membantu mengambil keputusan. Diterapkan dalam bidang tertentu, seperti kedokteran dan industri.</p></div></div>
<div class="concept-item"><div><h4>Periode 1990-an–2000-an</h4><p>AI mulai berkembang melalui pendekatan machine learning atau pembelajaran mesin. Komputer tidak hanya mengikuti aturan yang ditentukan manusia, tetapi juga dapat mempelajari pola dari data.</p></div></div>
<div class="concept-item"><div><h4>Periode 2010-an</h4><p>AI semakin mampu mengenali gambar, memahami ucapan, dan memproses bahasa manusia. Penerapannya terlihat pada asisten virtual, penerjemah otomatis, pengenalan suara, dan algoritma media sosial.</p></div></div>
<div class="concept-item"><div><h4>Periode 2020-an–sekarang</h4><p>AI berkembang menjadi teknologi yang mampu menghasilkan konten baru, seperti teks, gambar, suara, dan video. Salah satu contohnya adalah ChatGPT, yang diperkenalkan kepada publik pada November 2022.</p></div></div>
</div>
<!-- ptk-tambahan-p007: Human-Machine Communication. Subjudul konsep pada sumber berhuruf kapital semua; dinormalisasi. -->
<h3 id="ptk-tambahan-p007">Human-Machine Communication</h3>
<div class="concept-list">
<div class="concept-item"><h4>Aktor Komunikasi Aktif</h4><p>Dalam Human-Machine Communication (HMC), AI (LLM) bukan lagi sekadar medium perantara, melainkan bertindak sebagai komunikator aktif.</p></div>
<div class="concept-item"><h4>Dinamika Ko-Kreasi</h4><p>Proses penciptaan kini menjadi kolaboratif (manusia memberikan prompt, AI menghasilkan karya), yang secara fundamental meredefinisi makna orisinalitas dan kepengarangan (authorship) tradisional.</p></div>
<!-- h3 ptk-tambahan-p008 digabung ke bagian sebelumnya (judul sumber: Human-Machine Communication (Lanjutan)) -->
<div class="concept-item"><h4>Machine Heuristic</h4><p>Adanya &quot;pintasan mental&quot; yang membuat manusia otomatis menganggap informasi atau hasil dari algoritma/AI lebih objektif dan akurat daripada manusia.</p></div>
<div class="concept-item"><h4>Cognitive Assemblages</h4><p>AI bertindak sebagai perluasan pikiran manusia (extended mind) yang beroperasi dari data kolektif, membentuk satu jaringan kesadaran bersama antara entitas biologis dan mesin untuk memecahkan masalah.</p></div>
</div>
<!-- ptk-tambahan-p009: Etika Penggunaan AI. Butir Keadilan pada sumber tidak bernomor dan berada tepat di bawah butir 2 (tanpa spasi antarbutir); ditempatkan di dalam butir 2 sesuai tata letak, penomoran tidak diubah. Label istilah ditebalkan untuk keterbacaan. -->
<h3 id="ptk-tambahan-p009">Etika Penggunaan AI</h3>
<ol>
<li><strong>Transparansi</strong>: keterbukaan mengenai penggunaan dan keterbatasan AI.</li>
<li><strong>Perlindungan privasi</strong>: menjaga keamanan data pribadi pengguna.<br><strong>Keadilan</strong>: mencegah bias algoritma dan diskriminasi.</li>
<li><strong>Tanggung jawab</strong>: memastikan AI digunakan secara jujur dan tidak merugikan orang lain.</li>
<li><strong>Prinsip etika AI</strong>: memberikan manfaat, mencegah kerugian, menghormati otonomi manusia, menegakkan keadilan, dan memastikan keterjelasan sistem.</li>
</ol>
<!-- ptk-tambahan-p010: Tantangan Penggunaan AI dalam Teknologi Komunikasi. Label istilah ditebalkan untuk keterbacaan. -->
<h3 id="ptk-tambahan-p010">Tantangan Penggunaan AI dalam Teknologi Komunikasi</h3>
<ol>
<li><strong>Hoaks dan deepfake</strong>: AI dapat menghasilkan konten palsu berupa teks, gambar, suara, dan video.</li>
<li><strong>Pelanggaran privasi</strong>: risiko penyalahgunaan data pribadi.</li>
<li><strong>Bias algoritma</strong>: informasi atau keputusan yang tidak adil.</li>
<li><strong>Ketergantungan teknologi</strong>: berkurangnya kemampuan berpikir kritis jika AI digunakan secara berlebihan.</li>
<li><strong>Tantangan jurnalistik</strong>: hasil AI harus diverifikasi agar akurasi dan keberimbangan berita tetap terjaga.</li>
</ol>
<!-- ptk-tambahan-p011: Upaya Mengatasi Tantangan -->
<h3 id="ptk-tambahan-p011">Upaya Mengatasi Tantangan</h3>
<p>Penggunaan AI perlu diimbangi dengan peningkatan literasi digital, verifikasi informasi, perlindungan data pribadi, serta pengawasan manusia.</p>
<p>AI dapat membantu mempercepat komunikasi dan meningkatkan efisiensi pekerjaan, tetapi juga memiliki risiko seperti penyebaran hoaks, pelanggaran privasi, dan bias algoritma.</p>
<p>Oleh karena itu, AI harus digunakan secara bijak, etis, dan bertanggung jawab agar menjadi alat bantu manusia tanpa menghilangkan kemampuan berpikir kritis.</p>
<!-- ptk-tambahan-p012: Kesimpulan -->
<h3 id="ptk-tambahan-p012">Kesimpulan</h3>
<p>AI berkembang menjadi teknologi yang mampu menghasilkan berbagai konten dan mendukung komunikasi manusia. Dalam perspektif Human-Machine Communication (HMC), AI berperan sebagai mitra komunikasi yang membantu pengembangan ide dan penyelesaian masalah. Namun, penggunaannya juga menimbulkan tantangan etis, seperti hoaks, deepfake, pelanggaran privasi, dan bias algoritma. Oleh karena itu, AI perlu digunakan secara bijak, kritis, dan bertanggung jawab dengan tetap mengutamakan peran serta pengawasan manusia.</p>
<!-- Sumber: tambahan_pertekom.pdf hlm. 13-32 -->
<!-- Semua halaman 13-32 berupa satu gambar raster 2560x1440 tanpa lapisan teks; teks ditranskripsi dengan OCR lokal Tesseract (ind) lalu dikoreksi kata demi kata terhadap gambar. Tidak ada foto, diagram, atau grafik informatif; kotak bergaris hanya tata letak dan diubah menjadi HTML. -->
<h2 id="ptk6-topik-2">Isu Etika dan Regulasi dalam Teknologi Komunikasi</h2>
<!-- ptk-tambahan-p013: sampul topik, dijadikan judul h2. Judul asli huruf kapital semua. Disembunyikan: label pembuat (kelompok penyaji), nama tiga anggota, nama dosen, dan nama mata kuliah di pojok kanan atas. Tidak ada subjudul materi, sehingga tidak dibuat editorial-lead. -->
<h3 id="ptk-tambahan-p014">Latar Belakang</h3>
<p>Perkembangan teknologi komunikasi memudahkan akses informasi dan interaksi tanpa batas ruang dan waktu, tetapi juga membawa dampak negatif berupa isu etika siber seperti hoaks, ujaran kebencian, pelanggaran hak cipta, dan cyberbullying. Karena itu, netiket menjadi faktor penting untuk menjaga ketertiban, sikap saling menghormati, dan keamanan interaksi di ruang digital. Selain etika, perlindungan hukum juga diperlukan: UU ITE menjadi payung hukum untuk menindak pelanggaran di dunia siber, sedangkan UU PDP menjamin privasi dan data pribadi serta mewajibkan pengelola data bertindak bertanggung jawab. Dengan demikian, etika dan hukum perlu berjalan berdampingan di era digital.</p>
<!-- Tiga kotak bernomor di sisi kanan sumber. -->
<div class="concept-list"><div class="concept-item"><strong><span class="concept-index">01.</span>Netiket</strong><p>Ketertiban &amp; keamanan digital</p></div><div class="concept-item"><strong><span class="concept-index">02.</span>UU ITE</strong><p>Payung hukum dunia siber</p></div><div class="concept-item"><strong><span class="concept-index">03.</span>UU PDP</strong><p>Jaminan privasi &amp; data pribadi</p></div></div>
<h3 id="ptk-tambahan-p015">Pengertian Etika, Etika Siber, dan Etika Digital</h3>
<div class="concept-list"><div class="concept-item"><strong>Etika</strong><p>"Etika" berasal dari bahasa Yunani yaitu "Ethos", yang dalam bahasa Arab berarti "Akhlak", yang berarti watak, perilaku, atau kebiasaan dalam bertindak. Menurut Kamus Besar Bahasa Indonesia (KBBI) etika adalah pengetahuan tentang hak dan kewajiban moral serta pengetahuan tentang apa yang baik dan buruk. Etika adalah topik yang berkaitan dengan ide-ide yang dimiliki seseorang atau kelompok untuk menentukan apakah suatu tindakan itu benar atau salah, baik atau buruk.</p></div><div class="concept-item"><strong>Etika Siber</strong><p>Seperangkat norma yang mengatur pengambilan keputusan oleh pengguna komputer serta bagaimana keputusan tersebut berdampak pada orang lain dan masyarakat.</p></div><div class="concept-item"><strong>Etika Digital</strong><p>Seperangkat prinsip, nilai, moral dan pedoman yang mengatur bagaimana seseorang berinteraksi dan memanfaatkan teknologi digital secara bertanggung jawab dan berintegritas.</p></div></div>
<h3 id="ptk-tambahan-p016">Penerapan Etika Digital (Netiket) di Ruang Digital</h3>
<p>Etika digital atau netiket (network etiquette) adalah kumpulan aturan, norma, dan panduan moral yang menata cara berinteraksi di dunia maya.</p>
<p>Teknologi mengubah media komunikasi menjadi sarana produksi sosial dan budaya baru. Transformasi ini meningkatkan munculnya ketentuan masyarakat jaringan (network society) yaitu tempat interaksi sosial yang terjadi secara langsung melintasi batas geografi lewat jalinan media baru.</p>
<p><strong>Penerapan etika digital bertumpu pada tiga dasar utama, yaitu:</strong></p>
<!-- Tiga kotak sejajar tanpa nomor maupun panah pada sumber; disajikan sebagai daftar konsep tanpa urutan. -->
<div class="concept-list"><div class="concept-item"><strong>Hormati (respect)</strong></div><div class="concept-item"><strong>Aman (Safety)</strong></div><div class="concept-item"><strong>Bertanggung Jawab (Responsibility)</strong></div></div>
<p>Ketiganya saling menguatkan untuk mencegah kejahatan siber.</p>
<h3 id="ptk-tambahan-p017">Penerapan Etika Digital Meliputi Lima Dimensi Krusial</h3>
<!-- Judul sumber: "Penerapan etika digital meliputi lima dimensi krusial:" (titik dua dihapus pada heading). -->
<h4>1. Penggunaan Bahasa yang Bijak, Sopan, dan Berempati</h4>
<ul><li>Gunakan bahasa santun, hindari ujaran kebencian, makian, dan narasi provokatif yang dapat memicu konflik sosial.</li><li>Tumbuhkan empati digital karena komunikasi daring minim isyarat nonverbal.</li></ul>
<h4>2. Menghargai Privasi dan Keamanan Data Pribadi</h4>
<ul><li>Pahami batas ruang publik dan privasi, hindari oversharing.</li><li>Tolak segala bentuk penyalahan identitas digital seperti doxing serta mendukung penguatan standar perlindungan privasi data pribadi.</li></ul>
<h4>3. Komitmen pada Kebenaran dan Verifikasi Informasi (saring sebelum sharing)</h4>
<!-- Ejaan sumber "memghindari" dipertahankan. -->
<ul><li>Budayakan cek fakta sebelum membagikan ke publik, untuk memghindari hoaks dan disinformasi.</li><li>Pastikan konten bermanfaat dan tidak mengandung unsur SARA.</li></ul>
<!-- h3 ptk-tambahan-p018 digabung ke bagian sebelumnya (judul sama: "Penerapan etika digital meliputi lima dimensi krusial:"); butir 4 dan 5 berasal dari hlm. 18. -->
<h4>4. Menghormati Hak Kekayaan Intelektual (HKI)</h4>
<ul><li>Menghargai hak cipta kepada para pembuat karya digital dengan mewajibkan mencantumkan sumber acuan yang sah ketika mengutip, memposting ulang teks, gambar, maupun media lainnya.</li><li>Menjunjung tinggi integritas, menerapkan kejujuran akademis dan profesional dengan tidak mengklaim ide, data, atau karya orang lain untuk milik pribadi.</li></ul>
<h4>5. Menolak dan Melawan Perundungan Siber (Cyberbullying)</h4>
<ul><li>Menghindari segala bentuk intimidasi daring, perundungan siber (cyberbullying), serta penghinaan fisik (body shaming), maupun pengucilan dalam grup digital.</li><li>Memanfaatkan fitur pelaporan (report) dan pemblokiran (block) pada platform digital, serta mendukung penegakan regulasi siber seperti (UU ITE) untuk melepaskan korban dari jerat kejahatan digital</li></ul>
<h3 id="ptk-tambahan-p019">Muatan Pokok Undang-Undang Informasi dan Transaksi Elektronik (UU ITE)</h3>
<!-- Judul sumber menulis "informasi" dengan huruf kecil; dikapitalkan sebagai nama undang-undang. Judul yang sama diulang pada hlm. 20-23; masing-masing punya subjudul sendiri sehingga tetap diberi h3 berawalan "UU ITE:". -->
<p>Perkembangan teknologi digital telah mengubah ruang publik menjadi ekosistem siber yang tanpa batas. Dalam studi komunikasi, kebebasan bermedia sering kali berbenturan dengan tidak adanya batasan moral, yang dapat memunculkan dilema moral seperti maraknya disinformasi, pelanggaran privasi, dan polarisasi sosial akibat ujaran kebencian, sehingga muncul nya penyusutan tanggung jawab sosial komunikator.</p>
<div class="academic-box"><span class="academic-box-header">Kerangka politik hukum UU ITE</span><p>Pemanfaatan teknologi informasi harus ber-asaskan kepastian hukum, kehati-hatian, dan itikad baik</p></div>
<!-- Kutipan Pasal 27 Ayat (1) disalin persis dari sumber (termasuk "mempertunjukan" dan "membuat diaksesnya"); rumusan ini parafrase kelompok, bukan bunyi resmi pasal. -->
<h4>Pasal 27 Ayat (1)</h4>
<blockquote class="editorial-quote"><p>"Melarang setiap orang dengan sengaja dan tanpa hak menyiarkan, mempertunjukan, mendistribusikan, mentransmisikan, dan/atau membuat diaksesnya informasi elektronik yang memiliki muatan melanggar kesusilaan untuk diketahui umum"</p></blockquote>
<h3 id="ptk-tambahan-p020">UU ITE: Kebebasan vs Tanggung Jawab Hukum</h3>
<!-- Subjudul sumber: "Kebebasan Vs Tanggung jawab hukum". Label kotak sumber berhuruf kapital semua; kotak kedua dan ketiga sama-sama berlabel "PASAL 27A DAN PASAL 28 AYAT (2)" pada sumber, dipertahankan apa adanya. -->
<p>Mencegah kekacauan informasi, pencemaran nama baik, dan ujaran kebencian di ruang publik.</p>
<div class="concept-list"><div class="concept-item"><strong><span class="concept-index">Partisipasi publik</span>Kebebasan berekspresi</strong><p>Adalah pilar utama dalam diskusi publik</p></div><div class="concept-item"><strong><span class="concept-index">Pasal 27A dan Pasal 28 Ayat (2)</span>Pencemaran Nama Baik</strong><p>Pasal 27A, yang melarang menyerang kehormatan orang lain</p></div><div class="concept-item"><strong><span class="concept-index">Pasal 27A dan Pasal 28 Ayat (2)</span>Ujaran kebencian, SARA</strong><p>Pasal 28 Ayat (2), yang melarang menghasut, menimbulkan permusuhan berbasis SARA</p></div></div>
<h3 id="ptk-tambahan-p021">UU ITE: Etika Jurnalistik vs Konten Warga</h3>
<!-- Subjudul sumber: "Etika Jurnalistik Vs Konten Warga". -->
<p>Setiap individu, kini adalah produsen informasi, Menuntut tanggung jawab etis demi mencegah disinformasi</p>
<div class="concept-list"><div class="concept-item"><strong>Jurnalis Profesional</strong><p>Terikat oleh Kode etik jurnalistik (KEJ) yang menjunjung tinggi akurasi, verifikasi, dan keberimbangan informasi.</p></div><div class="concept-item"><strong>Regulasi Konten Warga</strong><p>Yang diatur dalam pasal 28 ayat (1): sanksi tegas bagi penyebar berita bohong/Hoax yang merugikan konsumen transaksi elektronik.</p></div></div>
<h3 id="ptk-tambahan-p022">UU ITE: Privasi Data &amp; Martabat Manusia</h3>
<p>Perlindungan ruang privat individu dari eksploitasi teknologi dari pihak tak bertanggung jawab.</p>
<div class="concept-list"><div class="concept-item"><strong>Persetujuan data pribadi</strong><p>pasal 26, penggunaan data wajib atas persetujuan pemilik data</p></div><div class="concept-item"><strong>Larangan penyadapan</strong><p>Pasal 31, larangan intersepsi atau penyadapan transmisi teknologi digital</p></div><div class="concept-item"><strong>Akses ilegal</strong><p>Pasal 30, larangan mengakses sistem elektronik tanpa hak</p></div></div>
<h3 id="ptk-tambahan-p023">UU ITE: Integritas Informasi &amp; Sabotase Digital</h3>
<p>Menjaga ekosistem informasi nasional dari manipulasi data dan gangguan sistem elektronik.</p>
<div class="concept-list"><div class="concept-item"><strong>Manipulasi data</strong><p>pasal 32, larangan mengubah, menambah, merusak, menyembunyikan informasi elektronik milik orang lain/publik</p></div><div class="concept-item"><strong>Gangguan sistem</strong><p>pasal 33, larangan melakukan tindakan yang berakibat terganggunya sistem elektronik sehingga tidak bekerja sebagaimana mestinya</p></div></div>
<h3 id="ptk-tambahan-p024">Muatan Pokok UU Perlindungan Data Pribadi</h3>
<!-- Judul yang sama diulang pada hlm. 25-31; masing-masing punya subjudul sendiri sehingga diberi h3 berawalan "UU PDP:". -->
<h4>Latar Belakang &amp; Pengesahan UU PDP</h4>
<p>Sebelum tahun 2022, aturan mengenai data pribadi di Indonesia masih tersebar di berbagai undang-undang tanpa adanya pengaturan yang khusus dan lengkap</p>
<div class="concept-list"><div class="concept-item"><p>DPR mengesahkan Undang-Undang Nomor 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP) pada 20 September 2022 dan diundangkan pada 17 Oktober 2022</p></div><div class="concept-item"><p>Landasan konstitusionalnya terdapat pada Pasal 28G ayat (1) UUD 1945 tentang hak atas perlindungan diri pribadi.</p></div><div class="concept-item"><p><strong>Undang-undang ini terdiri dari 16 bab dan 76 pasal</strong></p></div></div>
<h3 id="ptk-tambahan-p025">UU PDP: Ruang Lingkup dan Asas</h3>
<p>Berlaku bagi orang perseorangan, korporasi, badan publik, dan organisasi internasional.</p>
<p>Menjangkau pihak di luar wilayah Indonesia selama perbuatannya berakibat hukum atau merugikan warga negara Indonesia di luar negeri.</p>
<div class="academic-box"><p><strong>Pengecualian:</strong> Pemrosesan data oleh perorangan untuk kegiatan pribadi atau rumah tangga tidak termasuk dalam cakupan UU ini.</p><p>Asas meliputi: perlindungan, kepastian hukum, kepentingan umum, kemanfaatan, kehati-hatian, keseimbangan, pertanggungjawaban, dan kerahasiaan.</p></div>
<h3 id="ptk-tambahan-p026">UU PDP: Jenis Data Pribadi</h3>
<!-- Dua kotak berdampingan pada sumber dijadikan tabel perbandingan. -->
<div class="table-wrapper" tabindex="0" role="region" aria-label="Jenis data pribadi"><table class="academic-table"><caption>Jenis data pribadi</caption><thead><tr><th scope="col">Jenis</th><th scope="col">Cakupan</th></tr></thead><tbody><tr><th scope="row">Data Bersifat Spesifik</th><td>Data kesehatan, data biometrik, data genetika, catatan kejahatan, data anak, data keuangan pribadi, dan data lain sesuai undang-undang.</td></tr><tr><th scope="row">Data Bersifat Umum</th><td>Nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan data lain yang dapat mengidentifikasi seseorang</td></tr></tbody></table></div>
<p><strong>Data spesifik membawa risiko yang lebih besar bagi pemiliknya jika mengalami kebocoran.</strong></p>
<h3 id="ptk-tambahan-p027">UU PDP: Hak Subjek Data Pribadi</h3>
<ul><li>Meminta kejelasan identitas pihak peminta data, dasar hukum, tujuan, dan penggunaannya.</li><li>Melengkapi, memperbarui, mengakses, dan memperoleh salinan data pribadi.</li><li>Meminta pengakhiran pemrosesan, penghapusan, atau pemusnahan data, serta menarik kembali persetujuan.</li><li>Mengajukan keberatan atas keputusan otomatis (<em>profiling</em>), menunda/membatasi pemrosesan, mengajukan ganti rugi, serta menggunakan hak portabilitas data.</li><li>Hak-hak tersebut dapat dibatasi untuk kepentingan pertahanan/keamanan nasional atau proses penegakan hukum.</li></ul>
<h3 id="ptk-tambahan-p028">UU PDP: Pemrosesan Data dan Kewajiban Pengendali serta Prosesor</h3>
<!-- Subjudul sumber: "Pemrosesan data dan kewajiban pengendali serta prosesor". -->
<ul><li>Pemrosesan meliputi pengumpulan, pengolahan, penyimpanan, perbaikan, penampilan, pengungkapan, penyebarluasan, hingga pemusnahan.</li></ul>
<div class="academic-box"><span class="academic-box-header">Pengendali Data</span><ul><li>menentukan tujuan dan mengendalikan pemrosesan, sedangkan Prosesor Data memproses data atas nama pengendali.</li></ul></div>
<p>Pemrosesan wajib memiliki dasar yang sah (persetujuan eksplisit, perjanjian, kewajiban hukum, dll.).</p>
<h3 id="ptk-tambahan-p029">UU PDP: Notifikasi Kebocoran dan Pejabat Perlindungan Data</h3>
<!-- Hlm. 29 tidak memiliki subjudul; heading h3 dibuat agent dari judul dua kotak isinya. -->
<div class="concept-list"><div class="concept-item"><strong>Notifikasi Kebocoran</strong><p>Pengendali wajib memberi tahu pemilik data dan lembaga pengawas paling lambat <strong>3 x 24 jam</strong> jika terjadi kebocoran.</p></div><div class="concept-item"><strong>Pejabat Perlindungan Data</strong><p>Wajib ditunjuk dalam kondisi tertentu, seperti saat memproses data untuk pelayanan publik (berdasarkan penafsiran Putusan Mahkamah Konstitusi No. 151/PUU-XXII/2024).</p></div></div>
<h3 id="ptk-tambahan-p030">UU PDP: Larangan dan Sanksi</h3>
<!-- Subjudul sumber: "Larangan dan sanksi". Tiga kotak sejajar dijadikan tabel; penebalan "2% dari pendapatan tahunan" dipertahankan. -->
<div class="table-wrapper" tabindex="0" role="region" aria-label="Larangan dan sanksi UU PDP"><table class="academic-table"><caption>Larangan dan sanksi</caption><thead><tr><th scope="col">Jenis sanksi</th><th scope="col">Ketentuan</th></tr></thead><tbody><tr><th scope="row">Sanksi Administratif</th><td>Peringatan tertulis, penghentian sementara pemrosesan, pemusnahan data, dan/atau denda administratif maksimal <strong>2% dari pendapatan tahunan</strong>.</td></tr><tr><th scope="row">Sanksi Pidana</th><td>Ancaman penjara 4 hingga 6 tahun dan/atau denda Rp4 miliar hingga Rp6 miliar bagi pelanggar yang memperoleh, mengungkapkan, memalsukan, atau menggunakan data pribadi bukan miliknya.</td></tr><tr><th scope="row">Korporasi</th><td>Dikenai pidana denda maksimal 10 kali dari denda maksimal, serta pidana tambahan berupa perampasan keuntungan dan pembayaran ganti rugi.</td></tr></tbody></table></div>
<h3 id="ptk-tambahan-p031">UU PDP: Kelembagaan dan Penerapan Terkini</h3>
<p>Diperintahkan pembentukan lembaga pengawas yang bertanggung jawab kepada Presiden</p>
<p>Pemerintah telah menetapkan Peraturan Pemerintah Nomor 33 Tahun 2026 untuk menjabarkan UU PDP.</p>
<div class="academic-box"><span class="academic-box-header">Kesenjangan Penegakan</span><p>Lembaga pengawas belum sepenuhnya terbentuk (diperkirakan paling cepat efektif pada 2028), sehingga warga yang ingin mengadu masih menghadapi hambatan operasional di lapangan.</p></div>
<h3 id="ptk-tambahan-p032">Kesimpulan</h3>
<p>Etika berkembang dari nilai moral umum menjadi etika siber, yang berfokus pada pilihan pengguna komputer, hingga etika digital yang mencakup cara berkomunikasi, berbagi informasi, mengunggah konten, dan menjaga data pribadi. Etika digital diwujudkan melalui netiket dengan tiga pilar: hormat, aman, dan bertanggung jawab. Karena tidak memiliki sanksi, netiket bergantung pada kesadaran pengguna, sehingga hukum hadir melalui UU ITE yang melarang pelanggaran di dunia siber dan UU PDP yang melindungi data pribadi. Ketiganya bekerja berlapis, tetapi penegakannya masih lemah karena lembaga pengawas data pribadi belum terbentuk. Karena itu, pengguna perlu menjaga datanya sendiri dan menerapkan netiket.</p>
<!-- Sumber: tambahan_pertekom.pdf hlm. 33-61 -->
<h2 id="ptk6-topik-3">Literasi Digital</h2>
<!-- ptk-tambahan-p033: sampul topik, dijadikan judul h2. Baris penyusun di sampul (keterangan kelompok penyaji) tidak ditampilkan; sampul tidak memuat subjudul materi -->

<!-- hlm. 34 -->
<h3 id="ptk-tambahan-p034">Apa itu Literasi Digital?</h3>
<p>Literasi digital adalah kemampuan seseorang dalam mengakses, memahami, mengevaluasi, dan memanfaatkan informasi melalui teknologi digital secara kritis dan bertanggung jawab. Literasi digital juga mencakup kemampuan berkomunikasi, berkolaborasi, membuat konten, menjaga keamanan, serta menyelesaikan masalah di era digital.</p>

<!-- hlm. 35 -->
<h3 id="ptk-tambahan-p035">Mengapa Literasi Digital Penting?</h3>
<p>Literasi digital penting karena membantu seseorang membedakan informasi yang benar dan hoaks dengan cara membaca serta memeriksa kebenaran berita dari sumber terpercaya. Selain itu, literasi digital membuat seseorang mampu memanfaatkan teknologi secara produktif, menjaga etika dalam berinteraksi, dan bertanggung jawab atas informasi yang dibagikan. Dengan demikian, literasi digital sangat diperlukan agar masyarakat lebih bijak dalam menghadapi derasnya arus informasi saat ini.</p>

<!-- hlm. 36: empat baris berurutan, istilah Inggris dipasangkan dengan padanan Indonesia memakai tanda pisah -->
<h3 id="ptk-tambahan-p036">4 Pilar Literasi Digital</h3>
<div class="concept-list">
<div class="concept-item"><strong>Digital Skills</strong> – Kecakapan Digital.</div>
<div class="concept-item"><strong>Digital Culture</strong> – Budaya Digital.</div>
<div class="concept-item"><strong>Digital Ethics</strong> – Etika Digital.</div>
<div class="concept-item"><strong>Digital Safety</strong> – Keamanan Digital.</div>
</div>

<!-- hlm. 37 -->
<h3 id="ptk-tambahan-p037">Pengertian Kompetensi Digital</h3>
<ul>
<li>Kompetensi digital adalah kemampuan seseorang dalam menggunakan teknologi digital untuk mencari, mengakses, memahami, mengolah, membuat, dan menyebarkan informasi secara efektif, bijak, serta bertanggung jawab.</li>
</ul>

<!-- hlm. 38: empat butir masing-masing diawali ikon panah dekoratif bergradasi (tidak dipublikasikan) -->
<h3 id="ptk-tambahan-p038">Pentingnya Kompetensi Digital</h3>
<div class="concept-list">
<div class="concept-item"><strong>Mempersiapkan Dunia Kerja</strong></div>
<div class="concept-item"><strong>Mempermudah Memperoleh Informasi</strong></div>
<div class="concept-item"><strong>Meningkatkan Kemampuan Berpikir Kritis</strong></div>
<div class="concept-item"><strong>Meningkatkan Kreativitas dan Produktivitas</strong></div>
</div>

<!-- hlm. 39: lima butir dalam dua kolom; urutan baca kolom kiri (3 butir) lalu kolom kanan (2 butir), sesuai urutan area DigComp 2.0 -->
<h3 id="ptk-tambahan-p039">5 Aspek Kompetensi Literasi Digital DigComp 2.0</h3>
<ul>
<li>Informasi dan Data Literacy</li>
<li>Communication and Collaboration</li>
<li>Digital Content Creation</li>
<li>Digital Safety</li>
<li>Problem Solving</li>
</ul>

<!-- hlm. 40 -->
<h3 id="ptk-tambahan-p040">Pengaruh Literasi Digital pada Generasi</h3>
<p>Literasi digital memiliki pengaruh terhadap perkembangan suatu generasi, terutama dalam membentuk pola pikir, perilaku, kemampuan berkomunikasi, cara memperoleh informasi, serta cara individu beradaptasi dengan perubahan sosial dan teknologi. Pengaruh tersebut muncul karena setiap generasi tumbuh dalam lingkungan teknologi yang berbeda.</p>

<!-- hlm. 41 -->
<h3 id="ptk-tambahan-p041">Literasi Digital sebagai Faktor Pembentuk Karakteristik Generasi</h3>
<p>Generasi dengan kemampuan literasi digital yang baik cenderung memiliki kesadaran untuk memeriksa sumber informasi, membandingkan berbagai perspektif, dan mempertimbangkan kebenaran suatu informasi sebelum mempercayai atau menyebarkannya. Sebaliknya, rendahnya literasi digital dapat membuat individu lebih mudah menerima informasi tanpa melakukan pemeriksaan, sehingga berpotensi terpapar hoaks, manipulasi informasi, dan berbagai konten negatif.</p>

<!-- hlm. 42 -->
<h3 id="ptk-tambahan-p042">Perbedaan Literasi Digital dan Pengaruhnya terhadap Antargenerasi</h3>
<p>Pengaruh literasi digital juga dapat dilihat melalui perbedaan pengalaman antara generasi muda dan generasi tua dalam menghadapi perkembangan teknologi. Setiap generasi memiliki latar belakang sosial dan pengalaman teknologi yang berbeda. Salah satunya terlihat pada konsep <em>warm experts</em>, yaitu individu terdekat yang memberikan bantuan dan pengetahuan mengenai penggunaan teknologi digital kepada anggota keluarga lainnya.</p>

<!-- hlm. 43 -->
<h3 id="ptk-tambahan-p043">Pengaruh Literasi Digital terhadap Pola Pikir dan Perilaku Generasi</h3>
<p>Teknologi digital memungkinkan seseorang memperoleh informasi dalam jumlah besar dan waktu yang relatif singkat. Kondisi tersebut memberikan kesempatan bagi generasi muda untuk memperluas wawasan, memperoleh pengetahuan baru, serta mengembangkan kemampuan secara mandiri. Oleh sebab itu, literasi digital memiliki peran dalam membentuk generasi yang tidak hanya aktif menggunakan teknologi, tetapi juga kritis dalam menerima informasi dan bertanggung jawab dalam aktivitas digitalnya. Pengaruh tersebut juga berkaitan dengan pembentukan sikap dan etika ketika berinteraksi di internet.</p>

<!-- hlm. 44 -->
<h3 id="ptk-tambahan-p044">Pengaruh Literasi Digital terhadap Hubungan Sosial dan Keluarga</h3>
<p>Literasi digital berpengaruh terhadap kemampuan suatu generasi dalam mempertahankan hubungan sosial di tengah perubahan teknologi. Generasi yang memahami pemanfaatan teknologi secara tepat dapat menggunakan media digital untuk mempererat hubungan keluarga, berbagi informasi, dan memberikan bantuan kepada anggota keluarga lainnya.</p>

<!-- hlm. 45 -->
<h3 id="ptk-tambahan-p045">Literasi Digital di era AI</h3>
<p>Di zaman sebelum munculnya AI dan media sosial tantangan utama adalah sebatas mencari dan mengakses informasi. Di zaman sekarang arus data melimpah. Hadirnya AI mampu memproduksi teks sangat luwes, mengaburkan batas antara tulisan manusia dan buatan mesin. Tantangan bergeser pada kemampuan menyeleksi, memahami, dan memanfaatkan informasi.</p>

<!-- hlm. 46: tiga baris teks; dua definisi berlabel lalu simpulan bersitasi -->
<h3 id="ptk-tambahan-p046">Literasi Digital vs Literasi AI</h3>
<div class="concept-list">
<div class="concept-item"><strong>Literasi Digital:</strong> Konsep luas tentang cara hidup, mengakses, dan berperilaku aman di ruang siber.</div>
<div class="concept-item"><strong>Literasi AI:</strong> Fokus pada interaksi, evaluasi output, dan dampak etis kecerdasan buatan.</div>
</div>
<p>Jadi melek AI bukan sekadar jago bikin prompt (instruksi), melainkan menjaga agar pemanfaatannya tetap efisien dan etis (Cox, 2024; Pinski &amp; Benlian, 2024).</p>

<!-- hlm. 47 -->
<h3 id="ptk-tambahan-p047">Tuntutan di era AI</h3>
<p><strong>Tuntutan Baru:</strong> Pengguna dituntut punya insting tajam untuk membedakan jawaban yang sekadar "terdengar logis" dengan "fakta yang valid" (Ji dkk., 2023).</p>

<!-- hlm. 48: dua butir berdampingan; label butir bergaris bawah pada sumber, di web ditebalkan -->
<h3 id="ptk-tambahan-p048">Kompetensi di era AI</h3>
<div class="concept-list">
<div class="concept-item"><strong>Memakai AI Sesuai Takaran:</strong> Paham fungsi dan kelemahan sistem. Tahu kapan mesin boleh dilibatkan (misal: mencari ide) dan kapan nalar mandiri harus bekerja.</div>
<div class="concept-item"><strong>Mengevaluasi Klaim (Sikap Kritis):</strong> Pantang menelan mentah-mentah output AI. Fakta Empiris: AI kerap memproduksi sitasi fiktif yang tampak sangat sah (Walters &amp; Wilder, 2023). Tindakan: Wajib melacak referensi ke basis data resmi.</div>
<!-- h3 ptk-tambahan-p049 digabung ke bagian sebelumnya -->
<!-- hlm. 49: judul sama dengan hlm. 48 (Kompetensi di era AI); dua butir lanjutan, label bergaris bawah pada sumber -->
<div class="concept-item"><strong>Tanggung Jawab &amp; Etika:</strong> Pantang mengumpankan data rahasia/personal ke platform AI dan Jujur melabeli konten audio/visual sebagai produk buatan mesin (Miao &amp; Holmes, 2023).</div>
<div class="concept-item"><strong>Mengerti Mekanisme Dasar Mesin:</strong> Paham bahwa AI menyusun kalimat dari "pola statistik", bukan dari pemahaman sadar. Kesadaran ini mencegah kita tertipu oleh "halusinasi data" AI.</div>
</div>

<!-- hlm. 50: label butir bergaris bawah pada sumber -->
<h3 id="ptk-tambahan-p050">Tantangan Utama di era AI</h3>
<ul>
<li><strong>Misinformasi:</strong> AI bisa menyebarkan kebohongan dengan nada meyakinkan (termasuk <em>deepfake</em>).</li>
<li><strong>Ketergantungan Kronis:</strong> Menyerahkan seluruh beban kognitif ke mesin bisa menurunkan kemampuan nalar analitis mahasiswa (Gerlich, 2025).</li>
<li><strong>Kesenjangan Digital:</strong> Ketimpangan akses kuota, perangkat, dan keterampilan membuat prompt.</li>
<li><strong>Bias &amp; Privasi:</strong> Risiko mereproduksi stereotip dan bocornya data sensitif.</li>
</ul>

<!-- hlm. 51: label butir bergaris bawah pada sumber -->
<h3 id="ptk-tambahan-p051">Strategi Utama di era AI</h3>
<ul>
<li><strong>Pendidikan AI:</strong> Mengajarkan batasan dan cara pakai AI di ruang kelas/kampus secara formal (Almatrafi dkk., 2024).</li>
<li><strong>Rutinitas Verifikasi (Fact-Checking):</strong> Jadikan pelacakan sumber asli sebagai hukum wajib (SOP), bukan langkah opsional.</li>
<li><strong>Regulasi Kelembagaan:</strong> Institusi wajib membuat aturan pemakaian AI demi mengamankan privasi dan hak cipta.</li>
<li><strong>Pertahankan Otoritas Nalar:</strong> AI murni sekadar alat <em>brainstorming</em>, bukan pengambil keputusan final.</li>
</ul>

<!-- hlm. 52 -->
<h3 id="ptk-tambahan-p052">Kesimpulan</h3>
<p>Literasi digital dan kompetensi digital sangat penting dalam menghadapi perkembangan teknologi karena membantu seseorang mengakses, memahami, mengevaluasi, dan memanfaatkan informasi secara kritis serta bertanggung jawab. Kemampuan ini juga berperan dalam membentuk pola pikir, perilaku, dan hubungan sosial antargenerasi. Melalui sikap saling membantu dan berbagi pengetahuan teknologi, setiap generasi dapat beradaptasi dengan perkembangan digital. Terlebih di era AI, masyarakat dituntut untuk mampu memverifikasi informasi, menjaga etika dan privasi, serta menggunakan teknologi secara bijak tanpa bergantung sepenuhnya padanya.</p>
<!-- Sitasi pada topik ini (Cox, 2024; Pinski & Benlian, 2024; Ji dkk., 2023; Walters & Wilder, 2023; Miao & Holmes, 2023; Gerlich, 2025; Almatrafi dkk., 2024) tidak disertai daftar pustaka di sumber -->
<!-- Topik 4 tidak memiliki sampul; judul h2 dibuat agent. Halaman sumber berukuran A4 lanskap (842x595 pt), berbeda dari halaman topik lain -->
<h2 id="ptk6-topik-4">Teknologi Komunikasi dan Industri Televisi &amp; Radio</h2>

<!-- hlm. 53 -->
<h3 id="ptk-tambahan-p053">Pendahuluan</h3>
<p>Perkembangan teknologi komunikasi saat ini mengubah cara masyarakat memperoleh informasi dan hiburan. Kehadiran internet dan berbagai platform digital seperti YouTube, TikTok, dan layanan <em>streaming</em> membuat masyarakat memiliki lebih banyak pilihan media. Kondisi ini mendorong industri televisi dan radio untuk beradaptasi melalui digitalisasi siaran, <em>live streaming</em>, dan pengembangan konten digital. Di sisi lain, perubahan tersebut juga menghadirkan tantangan berupa persaingan yang semakin ketat dan perubahan kebiasaan audiens. Oleh karena itu, televisi dan radio perlu terus berinovasi agar tetap relevan dan mampu bertahan di era digital.</p>

<!-- hlm. 54 -->
<h3 id="ptk-tambahan-p054">Pengaruh Perkembangan Teknologi Komunikasi</h3>
<p>Perkembangan teknologi komunikasi membawa perubahan besar bagi industri televisi dan radio. Kehadiran internet membuat kedua media ini harus menyesuaikan diri, baik dalam proses penyiaran maupun penyampaian informasi kepada masyarakat.</p>
<p>Perubahan yang terjadi:</p>
<ul>
<li>Peralihan teknologi analog ke digital.</li>
<li>Pemanfaatan internet untuk penyebaran konten.</li>
<li>Perubahan cara masyarakat mengakses informasi.</li>
<li>Munculnya persaingan dengan media digital.</li>
</ul>

<!-- hlm. 55 -->
<h3 id="ptk-tambahan-p055">Perubahan Industri Televisi</h3>
<p>Televisi mengalami perubahan dari sistem penyiaran analog menuju digital. Teknologi digital membuat kualitas gambar dan suara lebih baik serta penggunaan frekuensi lebih efisien.</p>
<p>Selain itu, tayangan televisi kini bisa diakses melalui berbagai platform digital, seperti YouTube, website, dan layanan <em>streaming</em>.</p>

<!-- hlm. 56 -->
<h3 id="ptk-tambahan-p056">Perubahan Industri Radio</h3>
<p>Radio mulai memanfaatkan internet untuk memperluas jangkauan siarannya. Pendengar tidak lagi harus menggunakan radio konvensional karena siaran dapat diakses melalui telepon pintar maupun komputer.</p>
<p>Perkembangan radio di era digital:</p>
<ul>
<li><em>Live streaming</em></li>
<li>Podcast</li>
<li>Media sosial</li>
</ul>

<!-- hlm. 57 -->
<h3 id="ptk-tambahan-p057">Konvergensi Media</h3>
<p>Konvergensi media adalah penggabungan media konvensional dengan teknologi digital dalam penyampaian informasi.</p>
<p>Contohnya:</p>
<ul>
<li>Televisi menayangkan ulang program melalui YouTube.</li>
<li>Radio menyediakan siaran melalui <em>live streaming</em>.</li>
<li>Program radio dikembangkan menjadi podcast.</li>
</ul>

<!-- hlm. 58: subjudul pertama di bawah judul hanya mengulang judul (Persaingan dengan Media Digital), tidak ditampilkan ulang -->
<h3 id="ptk-tambahan-p058">Persaingan dengan Media Digital</h3>
<p>Televisi dan radio kini harus bersaing dengan berbagai platform digital yang menawarkan kemudahan akses dan beragam pilihan konten.</p>
<p>Beberapa tantangan yang dihadapi:</p>
<ul>
<li>Perubahan kebiasaan masyarakat.</li>
<li>Banyaknya pilihan hiburan dan informasi.</li>
<li>Persaingan menarik perhatian audiens.</li>
</ul>

<!-- hlm. 59 -->
<h3 id="ptk-tambahan-p059">Strategi Menghadapi Persaingan</h3>
<p>Untuk tetap bertahan, televisi dan radio perlu mengikuti perkembangan teknologi tanpa meninggalkan keunggulan masing-masing sebagai media penyiaran.</p>
<p>Strategi yang dapat dilakukan:</p>
<ul>
<li>Memperluas konten ke platform digital.</li>
<li>Meningkatkan kualitas program.</li>
<li>Memanfaatkan media sosial untuk berinteraksi dengan audiens.</li>
<li>Mengembangkan inovasi dalam produksi konten.</li>
</ul>

<!-- hlm. 60 -->
<h3 id="ptk-tambahan-p060">Dampak Perkembangan Teknologi terhadap Audiens</h3>
<p>Dampak yang dirasakan audiens:</p>
<ul>
<li><strong>Akses lebih mudah:</strong> Siaran dapat dinikmati kapan saja dan di mana saja.</li>
<li><strong>Pilihan lebih beragam:</strong> Audiens bebas memilih konten sesuai minat.</li>
<li><strong>Waktu lebih fleksibel:</strong> Konten dapat diputar ulang tanpa mengikuti jadwal siaran.</li>
<li><strong>Interaksi meningkat:</strong> Audiens dapat berkomunikasi dengan penyiar melalui media sosial dan platform digital.</li>
</ul>

<!-- hlm. 61 -->
<h3 id="ptk-tambahan-p061">Kesimpulan</h3>
<p>Perkembangan teknologi komunikasi membawa perubahan sekaligus tantangan bagi industri televisi dan radio. Namun, kehadiran media digital juga memberikan peluang untuk memperluas jangkauan dan meningkatkan kualitas penyiaran.</p>
<p>Dengan menggabungkan keunggulan media konvensional dan teknologi digital, televisi dan radio dapat tetap berkembang serta mempertahankan audiensnya.</p>
`
    }
];
