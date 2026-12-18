# Audit ketentuan tryout CPNS 2026

## Sumber yang diperiksa

- [KepmenPANRB No. 674 Tahun 2026 — detail JDIH](https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140)
- [PDF resmi KepmenPANRB No. 674 Tahun 2026](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf)
- [BKN, 25 November 2026 — jadwal seleksi CASN 2026–2027](https://www.bkn.go.id/dimulai-27-november-bkn-siapkan-proses-pendaftaran-casn-2026-2027-yang-lebih-sederhana-mudah-dan-transparan/)
- [BKN, 15 Desember 2026 — simulasi CAT resmi dan peringatan bimbel](https://www.bkn.go.id/bkn-tegaskan-tidak-ada-bimbel-cpns-yang-terkait-dengan-bkn-jangan-percaya-janji-kelulusan/)
- [Portal SSCASN BKN](https://sscasn.bkn.go.id/)
- [Daftar formasi SSCASN](https://sscasn.bkn.go.id/daftar-formasi/)

Audit ketentuan tryout diperbarui 16 Desember 2026; halaman formasi SSCASN diperiksa 18 Desember 2026. JDIH menyatakan KepmenPANRB No. 674 Tahun 2026 berstatus berlaku dan mencatat tanggal penetapan 19 November 2026; halaman 22 salinan PDF menyatakan tanggal penetapan 20 November 2026. Keduanya dicatat sesuai sumber, tidak disatukan menjadi satu tanggal. Aturan pada halaman 15–20 PDF menjadi rujukan materi dan SKD; ambang batas ada pada halaman 23–24. Kepmen ini secara spesifik mengatur pengadaan PNS/CPNS.

## Fakta resmi yang digunakan

- CAT BKN; 110 soal: 30 TWK, 35 TIU, 45 TKP.
- Waktu 100 menit; 130 menit bagi pelamar disabilitas sensorik netra yang melamar pada kebutuhan khusus disabilitas.
- TWK/TIU benar bernilai 5, salah atau kosong 0. TKP berbobot 1–5, kosong 0.
- Nilai kumulatif maksimum 550. Ambang umum: TWK 65, TIU 80, TKP 166; ambang kebutuhan khusus dapat berbeda.
- Materi TWK mencakup nasionalisme, integritas, bela negara, empat konsensus kebangsaan, dan Bahasa Indonesia; TIU mencakup verbal, numerik, dan figural; TKP mencakup enam area yang dirinci pada keputusan.
- BKN pada 25 November 2026 menyebut pendaftaran mulai 27 November, administrasi pada minggu pertama Desember, dan SKD/SKB **direncanakan** Januari–Maret 2027. Jadwal tersebut adalah pengumuman BKN, bukan ketentuan dalam Kepmen.
- BKN pada 15 Desember 2026 menyatakan simulasi CAT resminya tersedia di [cat.bkn.go.id](https://cat.bkn.go.id/) dan tidak berafiliasi dengan bimbel mana pun. Saat diperiksa, simulator meminta login atau pendaftaran; ini terpisah dari situs latihan yang tidak memerlukan akun.

## Batas akurasi

Seluruh soal, pilihan, kunci pembahasan, urutan, dan pemetaan bobot per opsi TKP adalah prediksi orisinal untuk latihan. Pemetaan TKP menggunakan model pembelajaran 1–5; bukan kunci resmi per soal. Situs tidak mengklaim hasil simulasi sebagai nilai atau kelulusan CAT. Dokumen yang diperiksa tidak menetapkan soal atau susunan bank latihan ini.

Setiap soal aktif kini memiliki tag area materi yang dipetakan ke KepmenPANRB 674/2026, tag format dan tingkat kesulitan editorial, serta tautan dokumen pada ulasan jawaban. Area resmi bukan berarti soal, format rinci, tingkat kesulitan, distribusi subtopik, atau kunci tersebut diterbitkan pemerintah. Tidak ada klaim persentase akurasi karena keputusan tidak menyediakan bank pembanding atau ukuran kecocokan terhadap soal ujian mendatang.

Saat dicek pada 16 Desember 2026, halaman [Dasar Hukum SSCASN](https://sscasn.bkn.go.id/dasar-hukum) menampilkan “Belum ada dasar hukum untuk seleksi ini”, meskipun halaman detail JDIH menyatakan KepmenPANRB No. 674 Tahun 2026 berlaku. Karena itu angka SKD dan ambang batas dirujuk ke dokumen JDIH, bukan ke halaman SSCASN yang belum berisi dokumen.

Jadwal sesi individual/per instansi dan perubahan terbaru setelah siaran BKN 25 November perlu dicek langsung pada SSCASN atau pengumuman instansi. Soal resmi, susunan bank resmi, dan kunci soal latihan orisinal ini tidak ditentukan dalam sumber yang diperiksa.

## Pencarian formasi CPNS 2026

Daftar formasi aktif dan filter resminya tersedia di [SSCASN](https://sscasn.bkn.go.id/daftar-formasi/). Laman publik memuat event seleksi 2026; skrip frontend resmi mengambil daftar event dari `https://api-rekrutmen.bkn.go.id/portal/api/event` dan tiap daftar formasi dari `/portal/api/spf/{event_id}`. Endpoint tidak meminta akun atau kunci API. Contoh respons resmi memuat jabatan, instansi, jenis pengadaan/formasi, pendidikan, lokasi, kebutuhan, usia, kisaran penghasilan, deskripsi pekerjaan, dan persyaratan.

Integrasi langsung dari browser di luar origin SSCASN dibatasi CORS (`Access-Control-Allow-Origin: https://sscasn.bkn.go.id`); halaman juga mengirim `X-Frame-Options: DENY`. Karena situs ini statis, data disertakan sebagai snapshot gzip bertanggal yang dihasilkan oleh `scripts/update_formasi_snapshot.py` dari endpoint resmi, tanpa proxy. Filter di halaman berjalan lokal; setiap hasil menautkan kembali ke daftar SSCASN. Data, syarat, dan ketersediaan dapat berubah dan wajib diverifikasi pada portal resmi. Snapshot berisi metadata lowongan publik dari endpoint BKN, tanpa data pelamar. Pengguna secara eksplisit memilih bundling snapshot setelah diberi tahu bahwa portal tidak menampilkan lisensi penggunaan ulang terpisah; ini bukan klaim bahwa BKN memberi lisensi tambahan.

Snapshot yang disertakan diambil **18 Desember 2026 pukul 18.14 WIB**: 30.695 rekaman total, terdiri dari 258 event Guru Agama Sekolah Rakyat, 28.683 Seleksi CASN Nasional, dan 1.754 Sekolah Rakyat. Jumlah tersebut adalah rekaman formasi, bukan agregat jumlah lowongan. Waktu pengambilan dan total rekaman ditampilkan di UI; pembaruan tidak otomatis. Endpoint publik menampilkan data untuk aplikasi SSCASN, tetapi tidak ditemukan lisensi penggunaan ulang terpisah pada halaman portal saat pemeriksaan. Setelah keterbatasan lisensi ini disampaikan, pengguna secara eksplisit memilih bundling snapshot. Situs membatasi data pada rincian formasi yang diterbitkan publik, mempertahankan atribusi/tautan resmi, dan menyatakan keterbatasan snapshot secara eksplisit; keputusan pengguna bukan klaim lisensi dari BKN.

## Pemeriksaan

- Jumlah bank dan kategori divalidasi saat aplikasi dimuat: 110 soal dengan rincian 30/35/45.
- Cakupan area divalidasi saat aplikasi dimuat: TWK (12 empat konsensus, 7 nasionalisme, 4 integritas, 4 bela negara, 3 Bahasa Indonesia); TIU (16 verbal, 15 numerik, 4 figural); TKP (7 pelayanan publik, 8 jejaring kerja, 7 adaptasi TIK, 9 profesionalisme, 8 sosial budaya, 6 anti-radikalisme).
- Setiap soal memiliki lima pilihan unik, kunci/model jawaban, pembahasan, tip, tag area/format/tingkat, dan tautan sumber; duplikasi teks soal serta area yang kurang cakupannya menggagalkan validasi.
- Bank yang ditampilkan mencakup pemahaman/inferensi bacaan, kosakata, analogi, silogisme, urutan, aritmetika, rasio, deret, rotasi dan transformasi bentuk, serta matriks figural.
- Tryout dibuka di browser untuk memeriksa tampilan tag dan soal; ulasan tiap jawaban menyertakan tag dan tautan KepmenPANRB. Validasi bank berjalan pada pemuatan halaman.
- Tidak ada login, penyimpanan lokal, pengumpulan data pribadi, atau pelacak eksternal.
- Tidak ada server preview yang dijalankan; UI sumber diperiksa melalui file lokal di browser.
