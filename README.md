# Tryout CPNS 2026

Situs latihan mandiri SKD CPNS 2026. Tidak ada akun, login, kode akses, penyimpanan jawaban, atau pengumpulan data pribadi. Pilihan dan waktu per soal hanya tersimpan di memori halaman selama tryout berlangsung.

## Struktur halaman

Navigasi utama membuka satu tampilan topik pada satu waktu: Beranda, Berita CPNS, Cari Formasi, Tryout SKD, dan Sumber Resmi. Setiap tampilan memiliki tautan hash langsung, judul utama, dan status aktif pada navigasi. Beranda menjadi titik awal dengan pintasan ke setiap fitur; selama timer tryout berjalan, tampilan tetap berada pada tryout agar soal tidak tersembunyi oleh perpindahan halaman. Pada layar sempit, navigasi dapat digeser mendatar agar seluruh tautan tetap terjangkau.

## Aturan simulasi

Parameter SKD merujuk pada [KepmenPANRB No. 674 Tahun 2026 di JDIH](https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140), yang berstatus **Berlaku**. Metadata JDIH mencatat tanggal penetapan 19 November 2026, sementara halaman 22 salinan PDF mencantumkan penetapan 20 November 2026; kedua tanggal dicatat apa adanya. Aturan ini adalah dasar spesifik untuk CPNS, bukan aturan PPPK.

- SKD menggunakan CAT BKN dan terdiri dari 110 soal: 30 TWK, 35 TIU, dan 45 TKP.
- Durasi umum 100 menit. Durasi 130 menit berlaku bagi pelamar penyandang disabilitas sensorik netra yang melamar pada kebutuhan khusus penyandang disabilitas.
- TWK dan TIU: jawaban benar bernilai 5; salah atau kosong bernilai 0.
- TKP: bobot jawaban bernilai 1–5; kosong bernilai 0. Nilai kumulatif maksimum SKD 550.
- Ambang batas umum: TWK 65, TIU 80, dan TKP 166. Ambang kategori kebutuhan khusus dapat berbeda.

## Batas simulasi

Bank aktif berisi 110 soal orisinal dengan komposisi sesuai ketentuan SKD: 30 TWK, 35 TIU, dan 45 TKP. Setiap soal ditandai dengan area acuan pada [KepmenPANRB 674/2026](https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140). TWK mencakup nasionalisme, integritas, bela negara, empat konsensus kebangsaan, dan Bahasa Indonesia. TIU memuat area verbal, numerik, dan figural, dengan format latihan berupa pemahaman bacaan, analogi, silogisme, urutan, hitungan, pola, dan matriks bentuk. TKP mencakup pelayanan publik, jejaring kerja, adaptasi TIK, profesionalisme, sosial budaya, dan anti-radikalisme.

Tag area menghubungkan soal latihan dengan kompetensi yang disebut dalam keputusan; jenis soal dan tingkat kesulitan adalah klasifikasi editorial untuk variasi latihan, bukan rincian atau bobot kisi-kisi resmi. Dokumen tersebut tidak menyediakan bank soal contoh atau persentase kecocokan untuk memprediksi soal ujian. Karena itu situs tidak mengklaim tingkat akurasi persentase atau menjamin kemunculan soal. Soal, pilihan, urutan, pembahasan, dan bobot opsi TKP dibuat untuk latihan, bukan materi/kunci resmi CAT. Bobot TKP per opsi adalah model belajar 1–5. Skor simulasi tidak menentukan kelulusan.

Antarmuka tryout menampilkan navigasi per kategori, status dijawab/belum dijawab/ditandai ragu, satu soal per tampilan, navigasi sebelumnya/berikutnya, hitung mundur, dan konfirmasi sebelum mengakhiri. Penanda dan jawaban hanya tersimpan di memori halaman. Indikator waktu per soal diberi label sebagai alat latihan tambahan, bukan fitur/statistik resmi CAT. Hasil menampilkan skor per kategori, jawaban, koreksi, pembahasan, dan perbandingan terhadap ambang umum CPNS (TWK 65, TIU 80, TKP 166); label menegaskan status tersebut hanya perbandingan latihan, bukan penetapan kelulusan. Tidak ada badge/piagam buatan yang diklaim sebagai kategori resmi. Pengguna dapat memilih 100 menit; opsi 130 menit baru aktif setelah pernyataan kelayakan non-persisten untuk pelamar penyandang disabilitas sensorik netra pada kebutuhan khusus disabilitas. Situs tidak meminta data pribadi untuk durasi khusus.

## Pencarian formasi

Pencarian interaktif memfilter data formasi 2026 dari API resmi SSCASN/BKN menurut event seleksi, CPNS/PPPK, program studi, instansi, lokasi, jenis formasi, dan jabatan. Kartu hasil memuat jumlah kebutuhan, pendidikan, uraian tugas, rentang usia/penghasilan bila tersedia, persyaratan, dan ID rekaman. Nilai yang tidak disediakan sumber ditandai “Tidak dicantumkan”; filter bekerja lokal di browser dan tidak mengirim kriteria.

Snapshot yang disertakan diambil **18 Desember 2026 pukul 18.14 WIB**: 30.695 rekaman dari tiga event resmi (28.683 Seleksi CASN Nasional, 258 Guru Agama Sekolah Rakyat, 1.754 Sekolah Rakyat). Angka tersebut adalah jumlah rekaman, bukan jumlah total lowongan. Data merupakan **snapshot bertanggal**, bukan feed langsung: API formasi hanya mengizinkan permintaan browser dari origin SSCASN dan halaman SSCASN menolak iframe. Header dan setiap hasil menaut ke [daftar formasi resmi SSCASN](https://sscasn.bkn.go.id/daftar-formasi/) untuk memeriksa perubahan, syarat, dan ketersediaan terkini. Snapshot dapat kedaluwarsa; tanggal pembaruan selalu ditampilkan.

Untuk memperbarui snapshot secara sengaja dari API BKN yang sama, jalankan `python scripts/update_formasi_snapshot.py`. Skrip meminta event 2026 dan seluruh rekaman terkait langsung dari `api-rekrutmen.bkn.go.id`, memvalidasi respons, lalu menulis snapshot terkompresi ke `formation-snapshot.js`; tidak memakai proxy atau sumber pihak ketiga. Periksa tanggal/data yang dihasilkan sebelum menerbitkan pembaruan.

Identitas instansi memakai ikon/emblem resmi lokal dari situs instansi; aset horizontal yang memiliki lambang terpisah memakai turunan crop persegi tanpa mengubah skala atau bentuk lambangnya. Pemetaan nama BKN, berkas tampilan, halaman/URL aset sumber asli, dan tanggal verifikasi ada di `formation-agency-logos.js`. Nama instansi tetap ditampilkan terpisah dari ikon, halaman hanya memuat gambar yang terlihat secara lazy, dan tidak menghubungi situs-situs tersebut saat pencarian. Pada snapshot ini, aset terverifikasi tersedia untuk 16 dari 24 nama instansi (18.129 dari 30.695 rekaman). Untuk instansi lain—termasuk Kementerian Kesehatan, Kementerian Sosial, Kementerian Koperasi, BIN, Kementerian Hukum, BPK, Kejaksaan, dan Mahkamah Agung—ditampilkan ikon gedung generik dengan keterangan “Logo resmi belum terverifikasi”; nama instansi tetap terlihat. Jika aset yang dipetakan gagal dimuat, hasil memakai fallback yang sama. Tambahkan logo hanya setelah URL asetnya dikonfirmasi pada situs resmi terkait; jangan memakai inisial atau logo pihak ketiga.

## Kabar CPNS

Bagian News/Kabar CPNS menggabungkan snapshot berita BKN melalui WordPress REST API (`www.bkn.go.id/wp-json/wp/v2/posts`) dengan item media yang dikurasi terpisah di `cpns-news-curated.js`. Feed BKN tidak bisa diambil langsung oleh browser situs statis: saat diperiksa, BKN mengirim header CORS `Access-Control-Allow-Origin: *.bkn.go.id`, yang bukan nilai wildcard origin yang valid. Untuk memperbarui snapshot BKN, jalankan `python scripts/update_cpns_news.py`; skrip mengambil berita langsung dari BKN, menyimpan waktu pemeriksaan dan tanggal terbit, serta hanya menerima tautan `www.bkn.go.id`. Item media perlu ditinjau dan diperbarui manual dengan sumber, tanggal publikasi, tautan langsung, dan batas waktu data yang dinyatakan jelas. Snapshot BKN dan kurasi media bukan feed real-time.

Contoh item media yang diperiksa 21 Desember 2026 adalah [laporan CNN Indonesia tentang pelamar CPNS](https://www.cnnindonesia.com/ekonomi/20261215104336-532-1438960/pendaftaran-cpns-2026-sisa-6-hari-ini-daftar-10-instansi-sepi-peminat), terbit 15 Desember dan merujuk data BKN per 14 Desember 2026 pukul 14.30 WIB: 1.478.338 pelamar dan 736.506 sudah submit. Angka itu ditampilkan sebagai laporan historis media, bukan rekap live atau jumlah terkini. BKN juga menyebut kebutuhan 154.052 CPNS dan proyeksi sekitar tiga juta peserta dalam berita 25 November 2026; proyeksi bukan data aktual. Portal SSCASN tetap menjadi rujukan untuk status dan angka terbaru.

Filter “Isu media sosial” menampilkan isu yang dijawab melalui klarifikasi resmi BKN, bukan mengklaim bahwa kartu tersebut adalah unggahan media sosial tertentu. Situs BKN menautkan akun publik X `@bkngoid` dan Instagram `@bkngoidofficial`; tautan tersebut tersedia bagi pembaca. Belum ada feed sosial langsung atau unggahan individual yang dimuat: platform tidak menyediakan metadata postingan yang dapat diverifikasi secara andal melalui situs statis ini. Postingan pengguna lain tidak dianggap fakta sampai dikonfirmasi sumber resmi atau media tepercaya. Jika snapshot BKN tidak ada/tidak valid, halaman menampilkan rujukan BKN tersimpan bersama item media bertanggal dan menandai status fallback.

## Status dan sumber yang diperiksa

Informasi resmi SKD ditinjau pada **16 Desember 2026**; halaman formasi SSCASN diperiksa pada **18 Desember 2026**:

- [KepmenPANRB No. 674 Tahun 2026 — detail JDIH](https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140) — berstatus berlaku; metadata JDIH mencatat 19 November 2026.
- [Salinan PDF KepmenPANRB No. 674 Tahun 2026](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf) — halaman 18–20 memuat materi, jumlah soal, durasi, dan bobot SKD; halaman 23–24 memuat ambang batas. Salinan menyatakan tanggal penetapan 20 November 2026.
- [Berita BKN, 25 November 2026: jadwal seleksi CASN 2026–2027](https://www.bkn.go.id/dimulai-27-november-bkn-siapkan-proses-pendaftaran-casn-2026-2027-yang-lebih-sederhana-mudah-dan-transparan/) — mengumumkan pendaftaran mulai 27 November 2026, seleksi administrasi pada minggu pertama Desember, serta SKD/SKB yang **direncanakan** Januari–Maret 2027. Rencana bukan pengganti jadwal/penyesuaian resmi terbaru.
- [Berita BKN, 15 Desember 2026: peringatan tentang bimbel dan janji kelulusan](https://www.bkn.go.id/bkn-tegaskan-tidak-ada-bimbel-cpns-yang-terkait-dengan-bkn-jangan-percaya-janji-kelulusan/) — menyatakan simulasi CAT resmi BKN tersedia di [cat.bkn.go.id](https://cat.bkn.go.id/) serta menegaskan tryout tidak berafiliasi dengan BKN. Saat diperiksa, simulasi BKN meminta login atau pendaftaran; akun tidak diperlukan untuk menggunakan situs latihan ini.
- [CNN Indonesia, 15 Desember 2026: laporan data pelamar CPNS](https://www.cnnindonesia.com/ekonomi/20261215104336-532-1438960/pendaftaran-cpns-2026-sisa-6-hari-ini-daftar-10-instansi-sepi-peminat) — mengutip data BKN per 14 Desember 2026 pukul 14.30 WIB; angka ditampilkan sebagai historis, bukan real-time.
- [Akun X BKN](https://x.com/bkngoid) dan [Instagram BKN](https://www.instagram.com/bkngoidofficial) — akun publik yang ditautkan dari situs resmi BKN; halaman ini tidak menyematkan unggahan tanpa metadata sumber/tanggal yang dapat diverifikasi.
- [Portal SSCASN BKN](https://sscasn.bkn.go.id/) — kanal seleksi dan informasi. Saat diperiksa, halaman [Dasar Hukum SSCASN](https://sscasn.bkn.go.id/dasar-hukum) menampilkan “Belum ada dasar hukum untuk seleksi ini”; karena itu aturan SKD di atas dirujuk langsung ke keputusan JDIH yang berstatus berlaku.
- [Daftar formasi SSCASN](https://sscasn.bkn.go.id/daftar-formasi/) — verifikasi resmi dan daftar lowongan terkini; situs latihan memakai snapshot bertanggal dari API BKN.

Jadwal BKN yang diumumkan 25 November menyebut SKD/SKB **direncanakan** Januari–Maret 2027. Jadwal sesi per peserta/instansi dan perubahan setelah pengumuman tersebut harus dicek pada SSCASN atau pengumuman instansi. Dokumen SKD menetapkan cakupan dan parameter, tetapi tidak menetapkan soal latihan orisinal situs ini atau kunci jawaban per soal. Situs latihan ini independen; simulasi CAT resmi BKN adalah layanan terpisah yang saat diperiksa meminta akun.

## Menjalankan

Buka `index.html` langsung di browser modern. Situs tidak memerlukan backend, akun, atau layanan eksternal selain tautan sumber resmi yang dibuka atas pilihan pengguna.
