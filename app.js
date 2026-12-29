const mcq = (category, text, options, answer, explanation, tip) => ({
  category, text, options, answer, explanation, tip
});

const tkp = (domain, text, rankedOptions, explanation, tip, seed = 0) => {
  const options = new Array(5);
  const points = new Array(5);
  rankedOptions.forEach((option, rank) => {
    const position = (rank * 2 + seed) % 5;
    options[position] = option;
    points[position] = rank + 1;
  });
  return { category: "TKP", domain, text, options, points, answer: points.indexOf(5), explanation, tip };
};

const questions = [
  mcq("TWK","Contoh kebijakan yang paling langsung mewujudkan sila kelima Pancasila adalah...",["Menjamin akses layanan publik yang adil bagi seluruh warga","Membatasi bantuan hanya bagi kelompok tertentu","Mengutamakan kepentingan pribadi pejabat","Menyeragamkan seluruh budaya daerah","Mengutamakan warga yang dikenal petugas"],0,"Sila kelima menekankan keadilan sosial; akses layanan publik yang adil bagi seluruh warga paling langsung mencerminkannya.","Uji setiap opsi dengan prinsip keadilan bagi seluruh warga."),
  mcq("TWK","Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 telah mengalami perubahan atau amandemen sebanyak...",["Dua kali","Tiga kali","Empat kali","Lima kali","Enam kali"],2,"UUD 1945 diubah dalam empat rangkaian amandemen pada periode 1999–2002.","Ingat jumlah empat rangkaian perubahan UUD 1945."),
  mcq("TWK","Bela negara merupakan hak dan kewajiban warga negara yang dapat diwujudkan terutama melalui...",["Sikap pasif terhadap negara","Pengabdian sesuai profesi","Mengikuti satu kelompok saja","Menolak kerja sama lintas daerah","Menolak semua partisipasi masyarakat"],1,"Bela negara dapat dilakukan melalui berbagai cara, salah satunya pengabdian sesuai profesi.","Pilih kontribusi nyata yang sesuai peran dan tanggung jawab."),
  mcq("TWK","Bhinneka Tunggal Ika digunakan sebagai semboyan untuk menegaskan bahwa...",["Seluruh daerah harus seragam","Keberagaman tetap dalam satu Indonesia","Pemerintah menggantikan budaya daerah","Hanya satu agama yang diakui","Seluruh identitas budaya lokal dihapus"],1,"Semboyan Bhinneka Tunggal Ika menegaskan persatuan dalam keberagaman.","Persatuan tidak berarti menghapus perbedaan."),
  mcq("TWK","Bacaan: Pengumuman layanan menyebutkan bahwa permohonan dapat diajukan melalui loket atau portal daring. Dokumen yang diminta sama pada kedua kanal, dan petugas menyediakan panduan unggah berkas.\n\nSimpulan yang paling tepat adalah...",["Portal daring menghapus semua persyaratan dokumen","Kanal pengajuan berbeda, tetapi persyaratan tetap sama dan tersedia panduan","Pemohon wajib memakai portal daring","Petugas tidak lagi perlu membantu pemohon","Pengajuan melalui loket tidak lagi diterima"],1,"Bacaan menyatakan kedua kanal tersedia dengan dokumen yang sama; panduan hanya membantu proses unggah, bukan mengubah persyaratan.","Pisahkan informasi yang dinyatakan dari simpulan yang tidak didukung bacaan."),
  mcq("TWK","Sistem pemerintahan Indonesia berdasarkan UUD 1945 menempatkan Presiden sebagai...",["Ketua parlemen","Kepala negara sekaligus kepala pemerintahan","Pemimpin satu partai","Ketua mahkamah","Ketua lembaga peradilan"],1,"Dalam sistem presidensial Indonesia, Presiden memegang jabatan kepala negara sekaligus kepala pemerintahan.","Bedakan fungsi Presiden dengan lembaga legislatif dan yudikatif."),
  mcq("TWK","Perilaku yang paling sesuai dengan nilai nasionalisme saat bekerja di instansi adalah...",["Mengutamakan kepentingan unit di atas kepentingan umum","Memberi layanan secara adil kepada semua warga","Hanya membantu orang yang mengenal petugas","Mengabaikan aturan demi kelompok sendiri","Mendahulukan pemohon karena hubungan pribadi"],1,"Nasionalisme dan pelayanan publik menuntut perlakuan adil, inklusif, dan tidak diskriminatif.","Cari pilihan yang mengutamakan kepentingan bangsa dan melayani setara."),
  mcq("TWK","NKRI tetap mempertahankan prinsip bahwa kedaulatan berada di tangan rakyat dan dilaksanakan menurut...",["Keinginan pejabat","UUD 1945","Perintah satu daerah","Kesepakatan pribadi","Kesepakatan lisan pejabat"],1,"Pasal 1 UUD 1945 menegaskan kedaulatan rakyat dilaksanakan menurut Undang-Undang Dasar.","Ingat rumusan kedaulatan rakyat pada Pasal 1 ayat (2)."),
  mcq("TWK","Hubungan Pancasila dan NKRI menunjukkan bahwa Pancasila berfungsi sebagai...",["Dasar negara dan pandangan hidup","Alat kampanye politik","Aturan organisasi profesi","Lambang daerah","Alat kepentingan kelompok tertentu"],0,"Pancasila merupakan dasar negara sekaligus pandangan hidup bangsa Indonesia.","Bedakan kedudukan Pancasila dari lambang atau alat kelompok."),
  mcq("TWK","Pelaksanaan bela negara oleh seorang ASN paling tepat dilakukan melalui...",["Pengabdian profesional sesuai tugas","Penolakan terhadap warga yang berbeda","Pemusatan informasi pada satu kelompok","Pengabaian kode etik","Pengabdian hanya saat keadaan darurat"],0,"Bela negara dapat diwujudkan melalui pengabdian profesional dan pelaksanaan tugas secara bertanggung jawab.","Hubungkan bela negara dengan tugas yang sah dan bertanggung jawab."),
  mcq("TIU","Bacaan: Sebuah unit membuka kanal pengajuan daring. Pada pekan pertama, kunjungan loket berkurang, tetapi pertanyaan tentang cara mengunggah dokumen meningkat. Unit kemudian menerbitkan panduan langkah demi langkah tanpa mengubah persyaratan.\n\nPernyataan yang paling didukung bacaan adalah...",["Kanal daring membuat semua warga berhasil mengajukan berkas","Persyaratan baru diberlakukan setelah kanal daring dibuka","Panduan ditambahkan untuk mengatasi kesulitan penggunaan tanpa mengubah syarat","Kunjungan loket berkurang karena layanan loket ditutup","Pertanyaan warga membuktikan kanal daring harus dihentikan"],2,"Bacaan secara langsung mengaitkan panduan dengan pertanyaan tentang unggah dokumen dan menyatakan persyaratan tidak berubah.","Cari hubungan sebab dan tindak lanjut yang disebut eksplisit."),
  mcq("TIU","Lawan kata yang paling tepat untuk “konsisten” adalah...",["Berubah-ubah","Teratur","Tetap","Mantap","Tidak tetap"],0,"Konsisten berarti tetap atau taat asas, sehingga lawannya adalah berubah-ubah.","Tentukan makna kata lebih dulu, lalu pilih lawan makna langsung."),
  mcq("TIU","Semua ASN wajib menjaga integritas. Raka adalah ASN. Kesimpulan yang tepat adalah...",["Raka wajib menjaga integritas","Raka belum tentu ASN","Integritas hanya untuk Raka","Raka tidak perlu integritas","Raka tidak perlu menjaga aturan"],0,"Jika semua anggota kelompok memiliki sifat tertentu dan Raka termasuk kelompok itu, sifat tersebut berlaku bagi Raka.","Tuliskan premis sebagai aturan umum lalu terapkan pada Raka."),
  mcq("TIU","Lengkapi pola: 3, 6, 12, 24, ...",["30","36","48","52","46"],2,"Setiap angka dikalikan dua, sehingga setelah 24 adalah 48.","Uji rasio antarangka sebelum mencoba pola lain."),
  mcq("TIU","Jika A lebih tua dari B dan B lebih tua dari C, maka pernyataan yang benar adalah...",["C lebih tua dari A","A lebih tua dari C","B lebih muda dari C","A sebaya dengan C","A lebih muda dari C"],1,"Urutan A lebih tua daripada B dan B lebih tua daripada C menghasilkan A lebih tua daripada C.","Susun hubungan berantai dan ikuti arah tanda perbandingan."),
  mcq("TIU","Harga sebuah buku adalah Rp40.000 dan toko memberi diskon 15%. Harga setelah diskon adalah...",["Rp34.000","Rp35.000","Rp36.000","Rp38.000","Rp32.000"],0,"Diskon 15% adalah Rp6.000, sehingga harga setelah diskon Rp34.000.","Hitung 10% dan 5% dari harga awal, lalu kurangi."),
  mcq("TIU","Sinonim paling tepat untuk kata “adaptif” adalah...",["Mudah menyesuaikan","Sulit berubah","Tertutup","Pasif","Tidak dapat menyesuaikan"],0,"Adaptif berarti memiliki kemampuan menyesuaikan diri terhadap perubahan.","Gunakan konteks kalimat untuk memastikan makna kata."),
  mcq("TIU","Peserta luar kota yang lulus administrasi dapat mengikuti ujian. Nia berasal dari luar kota dan lulus administrasi. Kesimpulan yang tepat adalah...",["Nia dapat mengikuti ujian","Nia pasti lulus ujian","Semua peserta luar kota lulus administrasi","Nia tidak perlu mengikuti ujian","Nia pasti diterima sebagai pegawai"],0,"Nia memenuhi kedua syarat dalam premis sehingga dapat mengikuti ujian; premis tidak menyatakan hasil ujiannya.","Pastikan kesimpulan tidak melampaui informasi pada premis."),
  mcq("TIU","Lengkapi pola huruf: A, C, F, J, ...",["O","N","M","L","P"],0,"Selisih huruf berturut-turut +2, +3, +4, sehingga berikutnya +5 yaitu O.","Ubah huruf ke nomor alfabet dan hitung selisih bertahap."),
  mcq("TIU","Seorang pegawai bekerja 8 jam sehari selama 5 hari. Total jam kerjanya dalam 4 minggu adalah...",["160 jam","180 jam","200 jam","240 jam","120 jam"],0,"Satu minggu berisi 5 × 8 = 40 jam; empat minggu berarti 160 jam.","Selesaikan satu minggu dahulu, lalu kalikan jumlah minggu."),
  tkp("Jejaring kerja","Rekan kerja kesulitan menyelesaikan tugas mendesak yang berkaitan dengan pekerjaan Anda. Tindakan paling efektif adalah...",["Membiarkannya karena bukan tugas Anda","Menyebarkan kesulitannya kepada rekan lain","Mengambil alih seluruh tugas tanpa berdiskusi","Meminta atasan menentukan pembagian kerja","Menawarkan bantuan sesuai kapasitas dan menyepakati pembagian tugas"],"Kolaborasi yang efektif membantu rekan tanpa mengabaikan tanggung jawab sendiri atau membuka informasi secara tidak perlu.","Tawarkan bantuan yang terukur, koordinasikan pembagian tugas, dan jaga kerahasiaan.",0),
  tkp("Pelayanan publik","Warga mengeluhkan prosedur pelayanan yang berbelit-belit. Sebagai petugas, langkah utama yang tepat adalah...",["Mengabaikan keluhan","Menyalahkan warga karena tidak memahami prosedur","Meminta warga menunggu tanpa kepastian","Menjelaskan dengan sopan prosedur yang benar","Menggali kebutuhan, menjelaskan langkah, dan mencari solusi sesuai aturan"],"Respons terbaik tetap ramah, cepat, informatif, dan berorientasi pada penyelesaian yang sesuai prosedur.","Pahami kebutuhan warga, beri informasi jelas, lalu tawarkan langkah yang dapat dilakukan.",1),
  tkp("Adaptasi TIK","Anda ditugaskan memakai aplikasi baru yang belum dikuasai. Sikap paling adaptif adalah...",["Menolak tugas tersebut","Tetap memakai cara lama tanpa izin","Menunggu rekan menyelesaikannya","Meminta rekan mengoperasikan aplikasi setiap kali","Mempelajari panduan resmi dan berlatih pada lingkungan yang aman"],"Mempelajari alat baru secara bertanggung jawab menunjukkan adaptasi sekaligus menjaga keamanan pekerjaan.","Pelajari panduan yang sah dan praktikkan tanpa mengekspos data kerja.",2),
  tkp("Jejaring kerja","Tim berbeda pendapat menjelang tenggat kerja. Tindakan paling efektif adalah...",["Memutuskan sendiri tanpa diskusi","Menyalahkan pihak yang berbeda pendapat","Menunda pekerjaan sampai semua setuju sendiri","Membahas tujuan bersama dan mencari jalan tengah","Merangkum opsi, menyepakati tugas, dan menetapkan tenggat bersama"],"Dialog yang terarah menjaga kolaborasi dan mengubah perbedaan menjadi keputusan kerja yang jelas.","Samakan tujuan, ringkas pilihan, lalu tetapkan pemilik tugas dan tenggat.",3),
  tkp("Pelayanan publik","Antrean pelayanan panjang dan satu petugas belum datang. Tindakan paling responsif adalah...",["Mengabaikan keluhan warga","Menutup loket lebih awal","Meminta warga kembali besok","Mengatur antrean dan memberi informasi berkala","Mengatur ulang petugas sesuai kewenangan dan memberi estimasi yang jujur"],"Mengelola antrean dan memberi informasi menjaga layanan tetap tertib serta menghargai waktu warga.","Jaga alur, jelaskan estimasi secara jujur, dan gunakan sumber daya yang tersedia.",4),
  tkp("Profesionalisme","Anda menemukan kesalahan pada prosedur yang telah dibagikan kepada warga. Tindakan yang tepat adalah...",["Menyembunyikan kesalahan","Menyalahkan warga yang menggunakannya","Memperbaiki diam-diam tanpa memberi tahu penerima","Segera mengoreksi dan menyampaikan revisi","Mengoreksi, memberi tahu penerima, dan mencatat perubahan untuk mencegah pengulangan"],"Koreksi yang transparan mencegah warga memakai informasi keliru dan menjaga akuntabilitas.","Perbaiki sumber, beri tahu penerima, dan catat revisi yang berlaku.",5),
  tkp("Profesionalisme","Seseorang yang mengaku berasal dari instansi lain meminta data sensitif. Sikap paling tepat adalah...",["Memberikan data melalui pesan pribadi","Memublikasikan data agar semua dapat melihat","Mengabaikan prosedur verifikasi","Memastikan identitas dan kewenangan peminta","Memverifikasi kewenangan dan memakai kanal resmi dengan akses minimum"],"Data sensitif hanya boleh dibagikan kepada pihak berwenang melalui prosedur dan kanal yang sah.","Verifikasi identitas, kewenangan, tujuan, dan kanal sebelum berbagi data.",6),
  tkp("Profesionalisme","Rekan membuat kesalahan kerja yang perlu diperbaiki. Sikap profesional adalah...",["Menyebarkan kesalahannya","Mempermalukannya di depan tim","Mengabaikannya meski bisa berulang","Memberi umpan balik secara privat","Menyampaikan fakta dan dampak secara privat serta membantu rencana perbaikan"],"Umpan balik yang spesifik dan privat menjaga martabat rekan sekaligus memperbaiki proses.","Fokus pada fakta, dampak, dan langkah perbaikan, bukan menyalahkan pribadi.",7),
  tkp("Profesionalisme","Atasan meminta laporan rumit dengan tenggat singkat. Langkah paling efektif adalah...",["Menunda tanpa pemberitahuan","Menolak tanpa mencoba memahami prioritas","Mengerjakan cepat tanpa memeriksa data","Memprioritaskan bagian penting dan mengomunikasikan kendala","Menyepakati prioritas, memeriksa angka penting, dan memberi pembaruan progres"],"Prioritas yang jelas dan komunikasi dini membantu menjaga mutu serta mengelola risiko tenggat.","Bagi pekerjaan, cek fakta kritis, dan sampaikan risiko sebelum terlambat.",8),
  tkp("Adaptasi TIK","Anda melihat peluang memakai teknologi untuk mempercepat pekerjaan tim. Tindakan tepat adalah...",["Menguji pada seluruh data tanpa izin","Mengabaikan keamanan","Menggunakan alat tanpa pemeriksaan akses","Meminta persetujuan dan menguji secara terbatas","Memeriksa keamanan dan izin, lalu melakukan uji coba terbatas"],"Pemanfaatan TIK harus memberi manfaat tanpa mengabaikan izin, keamanan, dan etika data.","Mulai dari uji coba terbatas dengan persetujuan serta kontrol akses.",9),
  tkp("Pelayanan publik","Warga lanjut usia kesulitan memakai layanan digital. Apa yang sebaiknya Anda lakukan?",["Meminta warga mencari bantuan sendiri","Mengambil alih ponsel dan meminta kata sandi","Mengarahkan warga ke antrean tanpa penjelasan","Menjelaskan langkah dengan sabar tanpa meminta kredensial","Membantu melalui prosedur resmi, menjaga privasi, dan memastikan warga memahami langkahnya"],"Bantuan yang inklusif tetap melindungi kredensial dan kemandirian pengguna layanan.","Gunakan panduan resmi; jangan meminta atau menyimpan kata sandi warga.",0),
  tkp("Pelayanan publik","Seorang pemohon datang dengan dokumen yang belum lengkap. Respons terbaik adalah...",["Menolak tanpa penjelasan","Menyuruhnya bertanya kepada pemohon lain","Membiarkan pemohon menunggu","Menjelaskan kekurangan dokumen dan cara melengkapinya","Menjelaskan persyaratan, pilihan tindak lanjut, dan kanal informasi resmi"],"Kejelasan persyaratan mencegah kunjungan berulang dan membantu pemohon menyelesaikan proses.","Sebutkan kekurangan secara spesifik dan tunjukkan sumber persyaratan resmi.",1),
  tkp("Pelayanan publik","Keluhan tentang waktu tunggu berulang kali diterima di loket Anda. Tindakan yang tepat adalah...",["Menghapus catatan keluhan","Menyalahkan warga karena datang bersamaan","Meneruskan keluhan tanpa konteks","Mencatat pola keluhan dan melaporkannya","Mencatat waktu dan pola, lalu mengusulkan perbaikan alur yang dapat diukur"],"Catatan yang konsisten membantu organisasi menemukan penyebab dan mengevaluasi perbaikan.","Catat fakta berulang, bukan asumsi; usulkan perbaikan yang bisa diukur.",2),
  tkp("Jejaring kerja","Unit lain belum mengirim data yang dibutuhkan tim Anda. Anda sebaiknya...",["Menyalahkan unit itu di grup umum","Mengirim teguran tanpa konteks","Menunggu tanpa memberi kabar kepada tim","Menghubungi penanggung jawab dan menyepakati waktu","Menjelaskan kebutuhan, menyepakati tenggat, dan memberi tahu tim tentang risiko"],"Koordinasi langsung dengan kebutuhan dan tenggat yang jelas menjaga kerja lintas unit.","Hubungi pemilik data, jelaskan dampak, dan sepakati waktu tindak lanjut.",3),
  tkp("Jejaring kerja","Mitra kerja menawarkan cara pintas yang bertentangan dengan prosedur. Sikap terbaik adalah...",["Menyetujui agar hubungan tetap baik","Menerima secara lisan tanpa catatan","Menghentikan komunikasi tanpa penjelasan","Menjelaskan prosedur yang harus dipenuhi","Menolak dengan sopan, menjelaskan dasar prosedur, dan mencari opsi patuh"],"Kemitraan yang baik tetap harus menjaga kepatuhan dan transparansi.","Jelaskan batas aturan dan tawarkan jalur yang sah untuk mencapai tujuan.",4),
  tkp("Jejaring kerja","Rapat lintas unit berakhir tanpa keputusan yang jelas. Tindakan Anda berikutnya adalah...",["Membiarkan tiap unit menafsirkan hasil sendiri","Mengirim kritik kepada semua peserta","Menunggu rapat berikutnya","Merangkum keputusan sementara dan meminta konfirmasi","Mengirim ringkasan, pemilik tugas, tenggat, dan meminta koreksi bila ada"],"Dokumentasi yang terkonfirmasi mengurangi salah paham dan memperjelas tanggung jawab.","Catat keputusan, penanggung jawab, dan tenggat; minta konfirmasi singkat.",0),
  tkp("Jejaring kerja","Pengetahuan kerja penting hanya dipahami satu anggota tim yang akan pindah tugas. Anda sebaiknya...",["Membiarkan karena itu tanggung jawabnya","Meminta anggota tersebut tetap selalu tersedia","Menunggu pengganti belajar sendiri","Mengusulkan serah terima dan dokumentasi","Mengatur dokumentasi, demonstrasi, dan sesi tanya jawab untuk tim"],"Berbagi pengetahuan mengurangi ketergantungan dan menjaga kesinambungan layanan.","Ubah pengetahuan tacit menjadi catatan dan serah terima yang bisa dipakai.",1),
  tkp("Sosial budaya","Rekan dari latar budaya berbeda memiliki cara komunikasi yang tidak biasa bagi Anda. Sikap terbaik adalah...",["Menghindari rekan tersebut","Menganggap caranya tidak profesional","Meminta rekan menyesuaikan diri sepenuhnya","Bertanya dengan hormat tentang cara berkomunikasi yang nyaman","Membangun kesepahaman dengan bertanya, mendengarkan, dan menyepakati cara kerja bersama"],"Rasa ingin tahu yang hormat membantu membangun hubungan positif tanpa membuat stereotip.","Tanyakan kebutuhan komunikasi secara terbuka; jangan menyimpulkan dari identitas.",2),
  tkp("Sosial budaya","Anda mendengar lelucon yang merendahkan kelompok tertentu di lingkungan kerja. Respons yang tepat adalah...",["Ikut tertawa agar diterima","Menyebarkan lelucon itu","Membalas dengan hinaan lain","Menyatakan dengan tenang bahwa candaan itu tidak pantas","Menghentikan candaan dengan hormat dan mengingatkan standar saling menghargai"],"Menolak penghinaan secara proporsional mendukung lingkungan kerja yang aman dan menghormati keberagaman.","Tegur perilakunya dengan tenang, bukan menyerang identitas orangnya.",3),
  tkp("Sosial budaya","Jadwal kegiatan tim bertepatan dengan kebutuhan ibadah beberapa anggota. Anda sebaiknya...",["Menganggap kebutuhan itu tidak relevan","Membebankan seluruh penyesuaian kepada anggota tersebut","Membatalkan kegiatan tanpa berdiskusi","Mencari waktu alternatif yang memungkinkan","Mendiskusikan kendala secara setara dan memilih jadwal yang inklusif"],"Penyesuaian yang dibicarakan bersama menjaga partisipasi dan memperlakukan anggota secara adil.","Tanyakan kendala yang relevan dan pertimbangkan alternatif bagi seluruh tim.",4),
  tkp("Sosial budaya","Konflik tim dipengaruhi prasangka terhadap asal daerah seorang anggota. Tindakan terbaik adalah...",["Membiarkan agar mereda sendiri","Mendukung pihak yang paling senior","Membahas identitas orang tersebut di grup","Mengembalikan pembahasan pada fakta dan perilaku kerja","Menghentikan generalisasi, menilai fakta secara adil, dan menindaklanjuti sesuai prosedur"],"Penilaian harus berfokus pada bukti dan perilaku, bukan stereotip tentang kelompok.","Pisahkan fakta kerja dari prasangka; dokumentasikan dan tindak lanjuti secara adil.",0),
  tkp("Sosial budaya","Pemohon kurang memahami bahasa yang digunakan dalam formulir layanan. Respons paling membantu adalah...",["Menyuruhnya membaca ulang sendiri","Mengisi semua jawaban tanpa persetujuan","Meminta pemohon mencari penerjemah sendiri","Menjelaskan dengan bahasa sederhana","Menjelaskan secara sederhana dan mencari dukungan bahasa yang tersedia tanpa mengubah isi"],"Komunikasi yang mudah dipahami meningkatkan akses layanan tanpa mengubah informasi atau keputusan pemohon.","Gunakan bahasa sederhana dan pastikan pemohon memahami sebelum melanjutkan.",1),
  tkp("Sosial budaya","Dalam diskusi tim, anggota yang lebih junior jarang menyampaikan pendapat. Apa tindakan terbaik?",["Menganggap mereka tidak memiliki masukan","Memaksa mereka berbicara di depan semua orang","Memutuskan tanpa meminta pandangan","Memberi kesempatan berbicara secara terstruktur","Mengundang pandangan secara aman dan memberi waktu yang setara bagi tiap anggota"],"Partisipasi yang aman dan setara membantu tim memperoleh perspektif yang beragam.","Gunakan giliran atau kanal masukan yang memberi ruang setara.",2),
  tkp("Adaptasi TIK","Anda menerima surel tak terduga yang meminta membuka lampiran dan memasukkan kredensial. Tindakan tepat adalah...",["Membuka lampiran untuk melihat isinya","Meneruskan surel ke rekan agar dicoba","Memasukkan kredensial lalu mengganti nanti","Memeriksa pengirim dan melapor melalui kanal resmi","Tidak membuka tautan/lampiran, memverifikasi lewat kanal tepercaya, lalu melapor"],"Permintaan kredensial tak terduga berisiko; verifikasi dan pelaporan mengurangi dampak insiden.","Jangan klik atau memasukkan kredensial; gunakan kanal dukungan resmi.",3),
  tkp("Adaptasi TIK","Aplikasi layanan tidak dapat diakses saat warga sedang menunggu. Langkah terbaik adalah...",["Berpura-pura sistem berfungsi","Meminta warga mengulang semua data di perangkat pribadi","Menghapus catatan antrean","Mengikuti prosedur gangguan dan menjelaskan situasi","Menjalankan prosedur kontinuitas, menjaga catatan, dan memberi informasi yang akurat"],"Penanganan gangguan harus menjaga kesinambungan layanan, data, dan komunikasi yang jujur.","Ikuti prosedur downtime dan catat pekerjaan agar tidak hilang atau terduplikasi.",4),
  tkp("Adaptasi TIK","Sebuah alat berbasis AI menyarankan jawaban untuk surat dinas. Anda sebaiknya...",["Mengirim hasilnya tanpa membaca","Memasukkan data sensitif agar jawabannya lengkap","Menganggap semua rekomendasi benar","Memeriksa fakta dan menyunting hasil sebelum digunakan","Memverifikasi fakta, menjaga data, dan memastikan hasil sesuai kewenangan"],"Alat bantu tidak menggantikan verifikasi, pertimbangan profesional, atau perlindungan data.","Periksa sumber, akurasi, dan data sensitif sebelum memakai hasil otomatis.",0),
  tkp("Adaptasi TIK","Rekan meminta Anda berbagi akun aplikasi kerja agar ia dapat menyelesaikan tugas. Respons paling tepat adalah...",["Memberikan kata sandi untuk sementara","Mengirim kode verifikasi lewat pesan","Membuat akun bersama tanpa izin","Menolak berbagi kredensial dan menunjukkan jalur akses resmi","Menjaga akun pribadi dan membantu rekan meminta akses melalui prosedur resmi"],"Kredensial bersifat pribadi; akses harus diberikan melalui kontrol resmi agar dapat dipertanggungjawabkan.","Jangan berbagi kata sandi atau kode; minta akses melalui admin yang berwenang.",1),
  tkp("Profesionalisme","Anda menyadari angka yang Anda masukkan ke laporan tidak akurat setelah laporan dikirim. Langkah terbaik adalah...",["Menyembunyikan kesalahan","Menghapus file tanpa memberi tahu penerima","Menunggu sampai ada yang menyadarinya","Mengoreksi dan memberi tahu penerima laporan","Segera memberi tahu penerima, mengirim koreksi terverifikasi, dan mencatat perubahan"],"Koreksi segera dan transparan menjaga keandalan laporan serta akuntabilitas.","Jelaskan bagian yang salah, sediakan angka yang benar, dan simpan jejak revisi.",2),
  tkp("Profesionalisme","Kerabat meminta Anda mempercepat permohonannya di luar antrean. Anda sebaiknya...",["Membantu karena hubungan keluarga","Meminta imbalan agar risikonya sepadan","Menyuruh rekan lain mengurus diam-diam","Menjelaskan aturan antrean yang berlaku","Menolak perlakuan khusus dan mengarahkan ke prosedur yang sama bagi semua"],"Menghindari konflik kepentingan menjaga keadilan dan kepercayaan pada layanan.","Gunakan standar yang sama; ungkapkan konflik bila tugas Anda terpengaruh.",3),
  tkp("Profesionalisme","Anda tidak sependapat dengan instruksi atasan yang tampaknya bertentangan dengan prosedur. Tindakan tepat adalah...",["Menjalankan tanpa bertanya","Membantah di depan umum dengan nada tinggi","Mengabaikannya tanpa kabar","Meminta klarifikasi dengan menyebut aturan terkait","Menyampaikan kekhawatiran secara hormat, meminta klarifikasi, dan mengikuti jalur eskalasi bila perlu"],"Komunikasi profesional memberi kesempatan klarifikasi dan menjaga kepatuhan pada aturan.","Sampaikan fakta dan dasar prosedur, lalu gunakan jalur eskalasi yang tepat.",4),
  tkp("Profesionalisme","Anda mendapat tugas baru saat beberapa pekerjaan penting berjalan bersamaan. Bagaimana mengelolanya?",["Mengerjakan yang paling mudah saja","Menunda tugas baru tanpa memberi tahu","Mengerjakan semuanya sekaligus tanpa prioritas","Menyusun prioritas dan mengonfirmasi tenggat","Menyepakati prioritas, tenggat, dan pembaruan progres dengan pihak terkait"],"Perencanaan realistis membuat pekerjaan penting tertangani tanpa menyembunyikan risiko.","Tentukan urgensi dan dampak, lalu komunikasikan kapasitas lebih awal.",0),
  tkp("Anti radikalisme","Seseorang mengajak menggunakan kekerasan untuk memaksakan keyakinan politik. Sikap Anda adalah...",["Mendukung agar kelompok semakin kuat","Menyebarkan ajakan tersebut","Diam dan ikut menyimpan materi kekerasan","Menolak ajakan dan menyampaikan keberatan","Menolak kekerasan dan melaporkan ancaman nyata melalui mekanisme yang tepat"],"Menolak pemaksaan dan kekerasan sejalan dengan hidup damai serta aturan yang berlaku.","Bedakan perbedaan pendapat dari ancaman kekerasan; laporkan ancaman melalui jalur resmi.",1),
  tkp("Anti radikalisme","Diskusi politik di kantor mulai memanas. Sikap profesional yang paling tepat adalah...",["Menggunakan jabatan untuk mengarahkan pilihan politik rekan","Menyebarkan pesan kampanye di kanal kerja","Menghina rekan yang berbeda pandangan","Menjaga netralitas dan mengembalikan diskusi pada pekerjaan","Menghentikan tekanan politik dan menjaga suasana kerja yang netral serta saling menghormati"],"Netralitas dan penghormatan terhadap perbedaan menjaga lingkungan kerja profesional.","Jangan gunakan jabatan atau fasilitas kerja untuk menekan pilihan politik."),
  tkp("Anti radikalisme","Rekan menyampaikan pandangan yang berbeda, tetapi tidak mengajak kekerasan atau melanggar aturan. Respons terbaik adalah...",["Mengucilkan rekan tersebut","Melaporkannya hanya karena berbeda pendapat","Memaksa rekan mengikuti pandangan Anda","Mendengarkan dan menanggapi dengan hormat","Berdialog secara hormat sambil berpegang pada aturan dan nilai kebangsaan"],"Perbedaan pandangan yang damai perlu disikapi bijak; kekerasan dan pemaksaanlah yang ditolak.","Nilai perilaku dan dampaknya, bukan semata perbedaan pandangan."),
  tkp("Anti radikalisme","Anda melihat pesan yang menghasut kekerasan beredar di kanal kerja. Apa tindakan tepat?",["Menyebarkannya agar semua orang tahu","Membalas dengan ancaman","Membiarkannya tanpa menilai risikonya","Menyimpan bukti dan melaporkan melalui kanal resmi","Tidak meneruskan pesan, menyimpan bukti seperlunya, dan melapor kepada pihak berwenang"],"Pelaporan melalui jalur yang tepat membantu penanganan tanpa memperluas penyebaran konten berbahaya.","Jangan ikut menyebarkan; dokumentasikan seperlunya dan laporkan secara resmi."),
  tkp("Anti radikalisme","Dalam rapat, seseorang mengusulkan memaksa warga mengikuti keyakinan kelompok tertentu. Tindakan terbaik adalah...",["Mendukung agar rapat cepat selesai","Mengabaikan dampaknya pada warga","Menyetujui usulan tanpa pembahasan","Mengingatkan prinsip kebebasan dan aturan yang berlaku","Menolak pemaksaan dengan merujuk aturan dan mencari solusi yang menghormati hak warga"],"Pelayanan dan keputusan publik harus menolak pemaksaan serta tetap menghormati hak warga sesuai aturan.","Tegaskan batas pemaksaan dan arahkan diskusi pada opsi yang sah serta inklusif."),
  tkp("Pelayanan publik","Warga membutuhkan layanan mendesak, sementara antrean normal sedang padat. Anda sebaiknya...",["Mendahulukan warga yang dikenal","Menyuruh warga menunggu tanpa menilai kebutuhannya","Mengabaikan antrean dan memilih sendiri","Memeriksa kriteria prioritas yang berlaku","Menilai kebutuhan menurut kriteria resmi, menjelaskan keputusan, dan menjaga antrean lainnya"],"Prioritas harus didasarkan pada kriteria layanan yang berlaku, bukan kedekatan pribadi.","Gunakan kriteria resmi dan komunikasikan alasan secara jelas."),
  tkp("Jejaring kerja","Tim Anda menerima permintaan bantuan dari unit lain sementara tenggat tim sendiri dekat. Respons terbaik adalah...",["Menolak tanpa mencari tahu kebutuhan","Menerima semuanya tanpa mempertimbangkan kapasitas","Mengabaikan permintaan sampai diingatkan","Membahas kapasitas dan prioritas dengan penanggung jawab","Menyepakati bantuan yang realistis dan menyesuaikan prioritas dengan koordinasi"],"Kolaborasi yang sehat transparan tentang kapasitas dan tidak mengorbankan komitmen tanpa koordinasi.","Jelaskan kapasitas, dampak, dan opsi bantuan sebelum berkomitmen."),
  tkp("Sosial budaya","Warga menyampaikan keluhan dengan cara komunikasi yang berbeda dari kebiasaan Anda. Anda sebaiknya...",["Memotong pembicaraan dan menyuruhnya tenang","Meniru cara bicaranya untuk menyindir","Menganggap keluhannya tidak serius","Mendengarkan dan meminta klarifikasi dengan hormat","Mendengarkan tanpa prasangka, mengklarifikasi kebutuhan, lalu merespons sesuai prosedur"],"Mendengarkan secara hormat mencegah salah paham dan membantu menemukan kebutuhan sebenarnya.","Jangan menilai dari gaya bicara; klarifikasi isi dan kebutuhan warga."),
  tkp("Adaptasi TIK","Anda menemukan dokumen kerja dibagikan pada folder digital yang dapat diakses terlalu banyak orang. Tindakan tepat adalah...",["Membiarkannya karena sudah terunggah","Mengunduh semua dokumen untuk berjaga-jaga","Menghapus folder tanpa koordinasi","Melaporkan dan meminta pengaturan akses diperbaiki","Membatasi akses melalui prosedur, memberi tahu pengelola, dan memeriksa dampak paparan"],"Kontrol akses yang tepat melindungi informasi tanpa menghilangkan jejak penanganan.","Laporkan paparan, batasi akses sesuai kewenangan, dan ikuti prosedur insiden."),
  tkp("Profesionalisme","Anda menerima pujian atau hadiah dari pemohon setelah membantu proses layanan. Sikap terbaik adalah...",["Menerima tanpa mencatat","Meminta hadiah yang lebih sesuai","Menerima lalu membaginya dengan tim","Menolak dengan sopan sesuai ketentuan","Menolak atau melaporkan sesuai aturan gratifikasi yang berlaku"],"Penanganan yang sesuai aturan menghindari konflik kepentingan dan menjaga integritas layanan.","Jangan menerima manfaat pribadi; ikuti mekanisme pelaporan resmi."),
  tkp("Anti radikalisme","Anda diminta menggunakan akun resmi instansi untuk menyebarkan ajakan politik yang memecah warga. Tindakan yang tepat adalah...",["Mengirimnya karena diminta atasan","Menyunting agar terlihat netral lalu mengirim","Menggunakan akun pribadi sebagai gantinya","Menolak penggunaan akun untuk kepentingan tersebut","Menolak, menjelaskan netralitas kanal resmi, dan meminta arahan melalui prosedur"],"Kanal dan jabatan publik tidak boleh digunakan untuk memaksakan kepentingan politik pribadi.","Pisahkan kepentingan pribadi dari kanal resmi dan dokumentasikan arahan yang bermasalah."),
  tkp("Pelayanan publik","Seorang warga tidak puas dengan keputusan layanan yang sebenarnya sesuai prosedur. Respons paling tepat adalah...",["Mengakhiri percakapan tanpa penjelasan","Menyuruhnya menerima keputusan","Mengubah keputusan tanpa dasar","Menjelaskan dasar keputusan dan hak tindak lanjut","Menjelaskan alasan secara terbuka dan menunjukkan mekanisme keberatan resmi"],"Penjelasan dan jalur keberatan yang jelas menjaga transparansi tanpa menjanjikan perubahan yang tidak berwenang.","Jelaskan dasar keputusan dan kanal peninjauan yang sah."),
  tkp("Jejaring kerja","Dalam proyek, kontribusi anggota tim tidak seimbang dan mulai menimbulkan ketegangan. Anda sebaiknya...",["Menyalahkan anggota yang dianggap lambat","Mengambil semua pekerjaan sendiri","Membiarkan konflik berkembang","Membahas pembagian kerja berdasarkan kapasitas","Meninjau beban dan keterampilan bersama, lalu menyepakati pembagian serta pemantauan"],"Pembagian berbasis kapasitas dan kesepakatan memperbaiki hasil tanpa mempermalukan anggota.","Bicarakan beban kerja dengan data dan tetapkan pemilik tugas yang jelas."),
  tkp("Sosial budaya","Seorang pemohon memiliki kebutuhan aksesibilitas yang belum dipahami petugas. Tindakan terbaik adalah...",["Meminta pemohon menyesuaikan diri dengan proses biasa","Mengabaikan permintaan karena belum pernah ditemui","Menolak layanan sampai ada instruksi baru","Menanyakan bantuan yang dibutuhkan dan memeriksa prosedur","Bertanya langsung dengan hormat, mencari akomodasi yang tersedia, dan menjaga kesetaraan layanan"],"Bertanya kepada orang yang bersangkutan menghindari asumsi dan mendukung layanan yang inklusif.","Jangan menebak kebutuhan; tanyakan dan cari akomodasi yang tersedia."),
  tkp("Adaptasi TIK","Setelah pembaruan sistem, Anda belum memahami perubahan alur kerja. Sikap terbaik adalah...",["Mengabaikan pembaruan dan bekerja seperti biasa","Mencoba semua fitur pada data nyata","Meminta pengguna lain menanggung akibat kesalahan","Membaca panduan dan bertanya kepada pengelola","Mempelajari panduan, berlatih aman, dan mengonfirmasi langkah yang belum jelas"],"Belajar terarah mengurangi kesalahan saat beradaptasi dengan perubahan sistem.","Gunakan lingkungan latihan atau panduan resmi sebelum memproses data nyata."),
  tkp("Profesionalisme","Anda melihat data kinerja tim akan dipublikasikan, tetapi beberapa angka belum diverifikasi. Tindakan tepat adalah...",["Menyetujui agar publikasi tidak tertunda","Menghapus data yang belum pasti tanpa catatan","Membiarkan penerbit memutuskan sendiri","Menandai angka yang perlu diverifikasi","Menahan bagian yang belum valid, memverifikasi sumber, lalu memberi pembaruan yang akurat"],"Akurasi dan transparansi lebih penting daripada memublikasikan angka yang belum dapat dipertanggungjawabkan.","Tandai ketidakpastian, verifikasi sumber, dan komunikasikan dampak terhadap tenggat."),
  tkp("Anti radikalisme","Sebuah pesan mengajak menolak warga tertentu hanya karena identitas kelompoknya. Respons yang tepat adalah...",["Ikut menyebarkan pesan tersebut","Mendukungnya demi menjaga solidaritas kelompok","Membiarkan diskriminasi terjadi","Menolak perlakuan diskriminatif dan melaporkannya","Menegaskan layanan setara, menyimpan bukti seperlunya, dan melapor sesuai prosedur"],"Penghormatan terhadap keberagaman harus tercermin dalam perlakuan adil dan penolakan diskriminasi.","Terapkan standar yang sama; laporkan perilaku diskriminatif melalui jalur yang tepat."),
  tkp("Pelayanan publik","Warga meminta kepastian waktu selesai, tetapi Anda belum memiliki estimasi yang terverifikasi. Apa respons terbaik?",["Menjanjikan selesai hari ini agar warga tenang","Menghindari pertanyaan","Menyebut perkiraan acak","Menjelaskan status dan kapan informasi diperbarui","Memberi status yang diketahui, menghindari janji tanpa dasar, dan menetapkan waktu pembaruan"],"Informasi yang jujur membangun kepercayaan tanpa menyesatkan warga.","Sampaikan fakta yang diketahui dan kapan Anda dapat memberi kabar berikutnya."),
  tkp("Jejaring kerja","Tim akan memulai pekerjaan yang melibatkan beberapa instansi, tetapi peran tiap pihak belum jelas. Anda sebaiknya...",["Memulai pekerjaan tanpa pembagian peran","Menganggap instansi lain akan mengurus detailnya","Menunggu masalah muncul","Mengusulkan pemetaan peran dan kontak","Menyepakati tujuan, peran, alur komunikasi, dan penanggung jawab sejak awal"],"Kesepakatan peran sejak awal mengurangi duplikasi dan kekosongan tanggung jawab.","Tentukan pemilik tugas, batas keputusan, dan jalur eskalasi."),
  tkp("Sosial budaya","Rekan mengusulkan kegiatan tim yang hanya nyaman bagi sebagian anggota. Anda sebaiknya...",["Mendukung tanpa meminta masukan","Menganggap anggota lain harus menyesuaikan","Membatalkan kegiatan sepihak","Meminta masukan dari anggota yang terdampak","Mengumpulkan masukan setara dan memilih format yang lebih inklusif"],"Melibatkan pihak terdampak membantu tim memilih kegiatan yang lebih adil dan partisipatif.","Minta masukan secara aman sebelum memutuskan format kegiatan."),
  tkp("Adaptasi TIK","Anda perlu mengirim berkas kerja melalui layanan berbagi file. Langkah paling aman adalah...",["Memakai akun pribadi dan tautan publik","Mengirim semua data tanpa memeriksa penerima","Meminta penerima mengunduh dari perangkat Anda","Memakai kanal resmi dan membatasi akses","Memastikan klasifikasi, penerima, kanal resmi, dan batas akses sebelum mengirim"],"Berbagi berkas harus mempertimbangkan sensitivitas informasi dan prinsip akses minimum.","Periksa isi, penerima, izin, masa akses, dan kanal yang disetujui."),
  tkp("Profesionalisme","Anda diminta menandatangani dokumen yang belum Anda baca atau verifikasi. Tindakan paling tepat adalah...",["Menandatangani agar proses cepat","Meminta orang lain menandatangani atas nama Anda","Menandatangani lalu memeriksa belakangan","Meminta waktu untuk memeriksa bagian penting","Menjelaskan perlunya verifikasi dan menandatangani setelah memahami tanggung jawabnya"],"Tanda tangan mencerminkan pertanggungjawaban; pemeriksaan sebelum menyetujui adalah bagian profesionalisme.","Jangan menyetujui dokumen yang belum dipahami; verifikasi fakta dan kewenangan."),
  tkp("Anti radikalisme","Rekan mencoba menekan Anda agar mengucilkan anggota yang berbeda pandangan damai. Respons terbaik adalah...",["Mengikuti tekanan agar tidak dikucilkan","Mengucilkan anggota itu secara diam-diam","Menghindari rekan tersebut tanpa tindakan","Menolak pengucilan dan menjaga kerja profesional","Menolak tekanan, memperlakukan anggota secara setara, dan melaporkan intimidasi bila berlanjut"],"Perbedaan pandangan yang damai tidak membenarkan intimidasi atau pengucilan.","Tegaskan perilaku yang dapat diterima dan gunakan mekanisme perlindungan jika perlu."),
  mcq("TWK","Dalam pelayanan lintas daerah, kebijakan yang paling mencerminkan nasionalisme adalah...",["Menerapkan standar layanan yang adil bagi semua warga","Mendahulukan warga dari daerah tertentu","Membatasi informasi untuk daerah lain","Mengutamakan kepentingan kelompok sendiri","Menghapus seluruh kekhasan daerah"],0,"Nasionalisme mengutamakan kepentingan bersama dan persatuan, bukan perlakuan istimewa berdasarkan asal daerah.","Pilih perlakuan setara yang memperkuat persatuan."),
  mcq("TWK","Pejabat mengetahui keputusan yang disusunnya dapat menguntungkan usaha milik kerabat. Langkah berintegritas adalah...",["Tetap memutuskan tanpa mengungkap hubungan","Mengungkap potensi konflik dan mengikuti mekanisme penanganan","Meminta imbalan sebagai ganti keputusan","Menyembunyikan hubungan tersebut dari tim","Mengubah catatan agar hubungan itu tidak terlihat"],1,"Pengungkapan konflik kepentingan dan penggunaan mekanisme yang berlaku menjaga objektivitas keputusan.","Kenali konflik sejak awal, ungkapkan, dan ikuti prosedur penanganannya."),
  mcq("TWK","Anda mengetahui laporan layanan memuat angka yang keliru. Tindakan yang paling sesuai dengan integritas adalah...",["Membiarkan karena kesalahannya kecil","Mengubah angka tanpa memberi tahu siapa pun","Melaporkan dan mengoreksi melalui jalur yang dapat ditelusuri","Menyalahkan petugas sebelumnya","Menghapus laporan agar tidak diketahui"],2,"Koreksi yang dapat ditelusuri menjaga akurasi sekaligus pertanggungjawaban.","Koreksi sumber, beri tahu pihak terkait, dan simpan jejak perubahan."),
  mcq("TWK","Saat terjadi bencana, kontribusi bela negara yang paling tepat bagi pegawai sesuai tugasnya adalah...",["Menyebarkan kabar yang belum diperiksa","Mengabaikan penugasan yang sah","Mengutamakan kepentingan pribadi","Mendukung koordinasi dan menyebarkan informasi terverifikasi","Membuat keputusan di luar kewenangan"],3,"Pengabdian sesuai peran dan penyampaian informasi terverifikasi mendukung keselamatan serta kepentingan bangsa.","Bertindak sesuai kewenangan dan pastikan informasi sebelum membagikan."),
  mcq("TWK","Pasangan yang tepat untuk empat konsensus kebangsaan adalah...",["Pancasila—dasar negara; UUD 1945—hukum dasar; NKRI—bentuk negara; Bhinneka Tunggal Ika—semboyan","Pancasila—semboyan; UUD 1945—bentuk negara; NKRI—dasar negara; Bhinneka—hukum dasar","Pancasila—hukum dasar; UUD 1945—semboyan; NKRI—ideologi; Bhinneka—bentuk negara","Pancasila—bentuk negara; UUD 1945—ideologi; NKRI—semboyan; Bhinneka—hukum dasar","Pancasila—lembaga; UUD 1945—daerah; NKRI—semboyan; Bhinneka—peraturan"],0,"Empat konsensus mencakup Pancasila, UUD 1945, NKRI, serta Bhinneka Tunggal Ika dengan kedudukan masing-masing.","Pasangkan tiap konsensus dengan kedudukan konstitusional atau kebangsaannya."),
  mcq("TWK","Dalam dokumen kedinasan untuk pelayanan nasional, penggunaan Bahasa Indonesia yang tepat berarti...",["Memakai istilah asing sebanyak mungkin","Menggunakan bahasa baku, jelas, dan sesuai konteks","Menghindari penjelasan agar dokumen singkat","Menggunakan istilah yang hanya dipahami pegawai","Mengubah makna aturan agar mudah diterima"],1,"Bahasa Indonesia sebagai bahasa negara digunakan dengan baik dan benar; kejelasan membantu pemahaman publik.","Utamakan bahasa baku dan kalimat yang mudah dipahami tanpa mengubah makna."),
  mcq("TWK","Cara menjaga persatuan sekaligus menghargai budaya daerah adalah...",["Melarang seluruh ekspresi budaya lokal","Mengutamakan satu budaya sebagai budaya semua warga","Memberi ruang pada budaya lokal dalam bingkai kebangsaan","Menganggap perbedaan budaya sebagai ancaman","Mewajibkan warga meninggalkan identitas daerah"],2,"Persatuan dalam keberagaman menghormati identitas budaya selama kehidupan berbangsa tetap berlandaskan aturan bersama.","Bedakan persatuan dari penyeragaman."),
  mcq("TWK","Penerapan Pancasila dalam keputusan pelayanan publik paling terlihat ketika keputusan...",["Menguntungkan kelompok yang paling kuat","Mengikuti kepentingan pribadi pengambil keputusan","Mengabaikan kelompok yang sulit menjangkau layanan","Mempertimbangkan keadilan, kemanusiaan, dan kepentingan umum","Mengutamakan kedekatan dengan pejabat"],3,"Nilai Pancasila dalam pelayanan menuntun keputusan yang adil, manusiawi, dan berorientasi pada kepentingan umum.","Uji dampak keputusan pada keadilan dan martabat seluruh warga."),
  mcq("TWK","UUD Negara Republik Indonesia Tahun 1945 paling tepat dipahami sebagai...",["Hukum dasar tertulis negara","Aturan organisasi profesi","Program kerja pemerintah daerah","Semboyan persatuan","Kesepakatan informal warga"],0,"UUD 1945 merupakan hukum dasar tertulis yang menjadi landasan penyelenggaraan negara.","Ingat fungsi UUD sebagai hukum dasar tertulis."),
  mcq("TWK","Pelaksanaan otonomi daerah dalam kerangka NKRI berarti...",["Daerah menjadi negara yang berdiri sendiri","Kewenangan daerah berjalan dalam negara kesatuan sesuai UUD dan undang-undang","Pemerintah pusat tidak memiliki kewenangan","Setiap daerah dapat membuat hukum yang bertentangan dengan UUD","Persatuan nasional tidak lagi diperlukan"],1,"Otonomi daerah dilaksanakan dalam kerangka negara kesatuan dan tetap tunduk pada konstitusi serta peraturan.","Kaitkan otonomi dengan batas konstitusi dan keutuhan NKRI."),
  mcq("TWK","Sikap yang mendukung identitas nasional di tengah arus informasi global adalah...",["Menolak semua pengetahuan dari luar","Menyebarkan informasi tanpa memeriksa sumber","Memilih dan menggunakan informasi secara kritis sambil menjaga nilai kebangsaan","Menganggap budaya Indonesia tidak relevan","Menghindari komunikasi dengan masyarakat dunia"],2,"Identitas nasional dapat dijaga dengan keterbukaan yang kritis dan komitmen pada nilai kebangsaan.","Terbuka pada pengetahuan, tetap kritis terhadap sumber dan dampaknya."),
  mcq("TWK","Perlakuan yang sesuai dengan penghargaan terhadap keberagaman adalah...",["Memberi layanan berbeda karena agama pemohon","Menolak pemohon yang berbeda suku","Membatasi akses berdasarkan bahasa ibu","Menerapkan standar layanan setara tanpa diskriminasi","Meminta pemohon mengubah identitasnya"],3,"Penghargaan terhadap keberagaman tercermin dalam layanan setara dan bebas diskriminasi.","Cari pilihan yang menerapkan standar sama bagi setiap warga."),
  mcq("TWK","Untuk menjaga integritas informasi publik, pegawai sebaiknya...",["Menyampaikan data yang sudah diverifikasi dan mengoreksi kekeliruan","Mengubah angka agar hasil terlihat baik","Menyembunyikan ketidakpastian data","Membagikan kabar yang belum jelas sumbernya","Menghapus kritik tanpa pemeriksaan"],0,"Informasi yang akurat, terverifikasi, dan dikoreksi secara terbuka mencerminkan integritas.","Periksa sumber dan nyatakan ketidakpastian, jangan menebak."),
  mcq("TWK","Seorang pemohon menawarkan hadiah agar urusannya dipercepat. Respons berintegritas adalah...",["Menerima karena tidak diminta","Menolak dan mengikuti ketentuan pelaporan yang berlaku","Menerima lalu membaginya dengan rekan","Menyimpan hadiah tanpa memberi tahu","Mempercepat proses tanpa mencatat"],1,"Menolak gratifikasi dan mengikuti mekanisme pelaporan menjaga objektivitas dan kepercayaan.","Tolak manfaat pribadi dan gunakan mekanisme resmi."),
  mcq("TWK","Saat terjadi perbedaan pendapat antarkelompok, tindakan yang menjaga persatuan adalah...",["Menyebarkan stereotip tentang kelompok lain","Memaksakan kehendak kelompok mayoritas","Membuka dialog dengan menghormati hak dan aturan bersama","Membatasi komunikasi antarkelompok","Meniadakan seluruh perbedaan"],2,"Dialog yang menghormati hak dan aturan bersama menjaga persatuan tanpa menghapus keberagaman.","Pilih dialog, penghormatan, dan aturan bersama—bukan pemaksaan."),
  mcq("TWK","Petugas menjelaskan syarat layanan kepada warga yang belum memahami istilah teknis. Cara paling tepat adalah...",["Mengulang istilah teknis dengan suara lebih keras","Meminta warga mencari arti sendiri","Menyalahkan warga karena tidak memahami","Menggunakan bahasa sederhana tanpa mengubah makna ketentuan","Menghilangkan syarat yang dianggap sulit"],3,"Bahasa yang jelas memperluas pemahaman tanpa mengubah isi aturan.","Sederhanakan kalimat, bukan substansi persyaratannya."),
  mcq("TWK","Menurut prinsip kedaulatan rakyat dalam UUD 1945, kedaulatan dilaksanakan...",["Menurut Undang-Undang Dasar","Menurut kehendak satu pejabat","Tanpa batas hukum","Menurut keputusan kelompok tertentu","Hanya melalui pemerintah daerah"],0,"UUD 1945 menetapkan bahwa kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.","Ingat frasa kunci: dilaksanakan menurut UUD."),
  mcq("TWK","Bentuk bela negara yang sesuai bagi warga sipil dalam kehidupan sehari-hari adalah...",["Menyebarkan kabar yang belum diperiksa","Mematuhi hukum dan berkontribusi sesuai peran","Mengabaikan kepentingan umum","Memaksakan pendapat dengan kekerasan","Menolak membantu masyarakat"],1,"Bela negara dapat diwujudkan melalui sikap dan tindakan yang bertanggung jawab sesuai peran serta hukum.","Pilih tindakan sipil yang sah, bertanggung jawab, dan bermanfaat."),
  mcq("TWK","Dalam merancang kebijakan, nilai konstitusional paling kuat tercermin ketika prosesnya...",["Mengabaikan hak warga yang terdampak","Tidak memiliki dasar kewenangan","Terbuka pada kepentingan pribadi pejabat","Memiliki dasar hukum dan menghormati hak serta prosedur","Menghindari pertanggungjawaban"],3,"Kebijakan negara harus memiliki dasar kewenangan dan menghormati hak serta prosedur hukum.","Periksa dasar kewenangan, hak warga, dan proses yang diwajibkan."),
  mcq("TWK","Kebijakan yang inklusif terhadap warga dengan kebutuhan berbeda sejalan dengan nilai kebangsaan karena...",["Memastikan perlakuan adil dan partisipasi tanpa menghilangkan persatuan","Memberi keistimewaan tanpa dasar kepada kelompok tertentu","Menghapus semua standar pelayanan","Mengabaikan kondisi warga","Memisahkan warga dari kehidupan masyarakat"],0,"Penghargaan terhadap martabat dan keberagaman mendukung keadilan sosial serta persatuan.","Cari akomodasi yang adil dalam kerangka aturan bersama."),
  mcq("TIU","Semua laporan yang telah diverifikasi dapat dipublikasikan. Laporan R telah diverifikasi. Kesimpulan yang pasti adalah...",["Laporan R dapat dipublikasikan","Laporan R pasti benar selamanya","Semua laporan telah diverifikasi","Laporan R tidak perlu diperiksa","Laporan lain tidak dapat dipublikasikan"],0,"Laporan R memenuhi syarat dalam premis, sehingga termasuk laporan yang dapat dipublikasikan.","Terapkan aturan umum hanya pada objek yang memenuhi syarat."),
  mcq("TIU","Semua petugas loket melayani warga. Sebagian ASN adalah petugas loket. Kesimpulan yang tepat adalah...",["Semua ASN adalah petugas loket","Sebagian ASN melayani warga","Tidak ada ASN yang melayani warga","Semua yang melayani warga adalah ASN","Petugas loket bukan ASN"],1,"Sebagian ASN termasuk petugas loket, dan semua petugas loket melayani warga; maka sebagian ASN melayani warga.","Hubungkan himpunan bagian secara bertahap; jangan membalik implikasi."),
  mcq("TIU","Lengkapi deret: 2, 5, 11, 23, ...",["43","45","47","48","49"],2,"Setiap suku dikali dua lalu ditambah satu: 2→5→11→23→47.","Uji pola operasi berulang pada semua pasangan suku."),
  mcq("TIU","D harus dikerjakan sebelum A, A sebelum B, dan C sesudah B. Urutan yang memenuhi semua syarat adalah...",["A, D, B, C","D, B, A, C","A, B, C, D","D, A, B, C","B, D, A, C"],3,"Urutan D-A-B-C memenuhi D sebelum A, A sebelum B, dan C setelah B.","Ubah tiap syarat menjadi hubungan urutan lalu cek semua sekaligus."),
  mcq("TIU","Termometer berhubungan dengan suhu sebagaimana kompas berhubungan dengan...",["Waktu","Arah","Jarak","Berat","Kecepatan"],1,"Termometer digunakan untuk mengetahui suhu; kompas digunakan untuk menunjukkan arah.","Tentukan fungsi alat pertama lalu cari fungsi yang sepadan."),
  mcq("TIU","Berapakah 18% dari 250?",["35","40","45","50","55"],2,"10% dari 250 adalah 25 dan 8% adalah 20; jumlahnya 45.","Pecah persentase menjadi bagian yang mudah dihitung."),
  mcq("TIU","Dua belas pegawai menyelesaikan 360 berkas dengan produktivitas sama. Berapa berkas yang diselesaikan delapan pegawai?",["180","210","240","270","300"],2,"Satu pegawai menyelesaikan 360 ÷ 12 = 30 berkas; delapan pegawai menyelesaikan 240.","Cari hasil per orang dahulu, lalu kalikan jumlah orang."),
  mcq("TIU","Perbandingan dua kelompok adalah 3 : 5 dan jumlah anggotanya 64. Banyak anggota kelompok yang lebih kecil adalah...",["18","20","24","32","40"],2,"Total bagian adalah 8; satu bagian 64 ÷ 8 = 8, sehingga kelompok kecil 3 × 8 = 24.","Jumlahkan bagian rasio sebelum menentukan nilai satu bagian."),
  mcq("TIU","Bacaan: Pada triwulan I, unit menyelesaikan 80% berkas tepat waktu. Pada triwulan II, jumlah berkas masuk naik 25% sementara jumlah petugas tetap. Unit mulai mengelompokkan berkas menurut jenis dan meninjau antrean setiap hari.\n\nSimpulan paling tepat adalah...",["Ketepatan waktu triwulan II pasti tetap 80%","Unit mengubah alur kerja untuk merespons kenaikan beban berkas","Jumlah petugas bertambah pada triwulan II","Semua berkas triwulan II selesai tepat waktu","Pengelompokan berkas menghapus kebutuhan meninjau antrean"],1,"Bacaan menyebut beban berkas meningkat dan unit merespons dengan pengelompokan serta tinjauan antrean; hasil akhirnya belum diberikan.","Jangan menganggap tindakan yang dilakukan sebagai bukti hasil yang belum disebut."),
  mcq("TIU","Lengkapi deret: 2, 6, 12, 20, 30, ...",["38","40","42","44","46"],2,"Selisihnya 4, 6, 8, 10; selisih berikutnya 12, sehingga suku selanjutnya 42.","Periksa selisih berurutan ketika rasio tidak tetap."),
  mcq("TIU","Nilai sebuah barang naik dari Rp80.000 menjadi Rp100.000. Persentase kenaikannya adalah...",["20%","25%","30%","35%","40%"],1,"Kenaikan Rp20.000 dibanding harga awal Rp80.000 adalah 20.000 ÷ 80.000 = 25%.","Persentase perubahan selalu dibandingkan dengan nilai awal."),
  mcq("TIU","Kendaraan menempuh 72 km dalam 1,5 jam. Kecepatan rata-ratanya adalah...",["42 km/jam","45 km/jam","48 km/jam","50 km/jam","54 km/jam"],2,"Kecepatan rata-rata adalah jarak dibagi waktu: 72 ÷ 1,5 = 48 km/jam.","Samakan satuan waktu lalu gunakan jarak ÷ waktu."),
  mcq("TIU","Anggaran A adalah 3/5 dari Rp500 juta. Anggaran B adalah 5/8 dari Rp500 juta. Pernyataan yang benar adalah...",["A lebih besar daripada B","B lebih besar daripada A","A dan B sama","Keduanya tidak dapat dibandingkan","Nilainya bergantung pada jumlah pegawai"],1,"A = Rp300 juta, sedangkan B = Rp312,5 juta; jadi B lebih besar.","Ubah pecahan ke nilai dengan basis yang sama."),
  mcq("TIU","Untuk setiap 2 bagian konsentrat diperlukan 5 bagian air. Jika digunakan 4 bagian konsentrat, air yang diperlukan adalah...",["5 bagian","8 bagian","10 bagian","12 bagian","14 bagian"],2,"Rasio konsentrat menjadi dua kali lipat dari 2 ke 4, sehingga air juga 5 × 2 = 10 bagian.","Skalakan kedua sisi rasio dengan faktor yang sama."),
  mcq("TIU","Lengkapi deret huruf: A, D, H, M, S, ...",["X","Y","Z","A","B"],2,"Kenaikan huruf adalah +3, +4, +5, +6; berikutnya +7 dari S menghasilkan Z.","Ubah huruf menjadi nomor alfabet dan ikuti pertambahan selisih."),
  mcq("TIU","Semua petugas yang menyetujui laporan telah memeriksa sumbernya. Dina menyetujui laporan. Kesimpulan yang tepat adalah...",["Dina telah memeriksa sumber laporan","Dina tidak pernah memeriksa sumber","Semua orang memeriksa laporan Dina","Laporan pasti bebas kesalahan","Dina menulis laporan tersebut"],0,"Dina termasuk kelompok yang menyetujui laporan, sehingga memenuhi sifat pada premis.","Jangan menambah kesimpulan yang tidak disebut dalam premis."),
  mcq("TIU","Semua anggota tim X mengikuti pelatihan. Sebagian pegawai adalah anggota tim X. Kesimpulan yang tepat adalah...",["Semua pegawai mengikuti pelatihan","Sebagian pegawai mengikuti pelatihan","Tidak ada pegawai mengikuti pelatihan","Semua peserta pelatihan adalah pegawai","Sebagian anggota tim X bukan pegawai"],1,"Sebagian pegawai merupakan anggota tim X, dan semua anggota tim X mengikuti pelatihan.","Perhatikan kata “sebagian”; kesimpulan tidak boleh berubah menjadi “semua”."),
  mcq("TIU","Buku berhubungan dengan pengetahuan sebagaimana peta berhubungan dengan...",["Arah","Waktu","Suhu","Bunyi","Berat"],0,"Buku menjadi sumber pengetahuan; peta membantu menunjukkan arah atau letak.","Cari fungsi utama dari setiap pasangan, bukan hubungan sampingan."),
  mcq("TIU","Arah panah berputar 90° searah jarum jam: ↑, →, ↓, ... Arah berikutnya adalah...",["↑","←","→","↗","↓"],1,"Setiap langkah memutar panah 90° searah jarum jam; setelah ↓ adalah ←.","Lacak rotasi dengan sudut dan arah yang sama setiap langkah."),
  mcq("TIU","Lingkaran kosong berubah menjadi lingkaran bertitik di tengah. Dengan aturan sama, persegi kosong berubah menjadi...",["Lingkaran bertitik","Persegi bertitik di tengah","Segitiga bertitik","Persegi kosong lebih besar","Persegi berwarna tanpa titik"],1,"Transformasi menambahkan titik tengah pada bentuk; bentuk awal persegi tetap dipertahankan.","Pisahkan perubahan bentuk dari bagian yang tetap."),
  mcq("TIU","Pola bentuk: ○, ●, □, ■, △, ... Bentuk berikutnya adalah...",["△","▲","■","●","□"],1,"Pola bergantian antara bentuk kosong dan bentuk terisi; setelah segitiga kosong adalah segitiga terisi.","Cari aturan bergantian dan terapkan pada bentuk terakhir."),
  mcq("TIU","Matriks pola: baris 1 ○ | ○○; baris 2 □ | □□; baris 3 △ | ?. Isian yang tepat adalah...",["○○","□□","△△","▲","△"],2,"Kolom kedua menggandakan bentuk pada kolom pertama; karena itu isinya dua segitiga kosong.","Bandingkan hubungan kolom pada tiap baris."),
  mcq("TIU","Diketahui X lebih besar daripada Y dan Z lebih kecil daripada Y. Kesimpulan yang pasti benar adalah...",["Z lebih besar daripada X","X lebih besar daripada Z","X sama dengan Z","Y lebih besar daripada X","Tidak ada hubungan antara X dan Z"],1,"Karena X > Y dan Y > Z, sifat transitif menghasilkan X > Z.","Rangkai pertidaksamaan searah sebelum menilai opsi."),
  mcq("TIU","Sebuah tim menyelesaikan 45 berkas pada tiga hari pertama dan 60 berkas pada dua hari berikutnya. Rata-rata berkas per hari selama lima hari adalah...",["18","20","21","22","25"],2,"Total berkas 105; rata-rata selama lima hari adalah 105 ÷ 5 = 21.","Jumlahkan seluruh keluaran sebelum membaginya dengan jumlah hari."),
  mcq("TIU","Jika 4 printer mencetak 240 halaman dalam 6 menit dengan kecepatan sama, berapa halaman dicetak 2 printer dalam 9 menit?",["120","150","180","200","240"],2,"Satu printer mencetak 240 ÷ (4 × 6) = 10 halaman per menit; dua printer selama 9 menit mencetak 180.","Hitung laju per printer per menit, kemudian skalakan."),
  mcq("TIU","Urutan rapat: Rapat B berlangsung setelah A. Rapat C berlangsung sebelum A. Urutan yang mungkin adalah...",["A, C, B","B, A, C","C, A, B","A, B, C","B, C, A"],2,"C harus sebelum A dan B harus setelah A; urutan C-A-B memenuhi keduanya.","Terjemahkan “sebelum” dan “sesudah” menjadi batas urutan."),
  mcq("TIU","Empat nilai memiliki rata-rata 15. Tiga nilainya adalah 12, 14, dan 18. Nilai keempat adalah...",["14","15","16","17","18"],2,"Jumlah empat nilai harus 4 × 15 = 60; tiga nilai berjumlah 44, sehingga nilai keempat 16.","Temukan total dari rata-rata × banyak data, lalu kurangi nilai yang diketahui."),
  tkp("Pelayanan publik","Warga lanjut usia kesulitan menggunakan layanan digital. Apa yang sebaiknya Anda lakukan?",["Meminta warga mencari bantuan sendiri","Mengambil alih ponsel dan meminta kata sandi","Mengarahkan ke antrean tanpa penjelasan","Menjelaskan langkah dengan sabar tanpa meminta kredensial","Membantu lewat prosedur resmi, menjaga privasi, dan memastikan warga memahami"],"Bantuan inklusif harus tetap melindungi kredensial dan kemandirian pengguna layanan.","Gunakan panduan resmi; jangan meminta atau menyimpan kata sandi warga.",0),
  tkp("Pelayanan publik","Pemohon datang dengan dokumen yang belum lengkap. Respons terbaik adalah...",["Menolak tanpa penjelasan","Menyuruh bertanya kepada pemohon lain","Membiarkan pemohon menunggu","Menjelaskan kekurangan dan cara melengkapinya","Menjelaskan persyaratan, tindak lanjut, dan kanal informasi resmi"],"Informasi yang jelas mencegah kunjungan berulang dan membantu pemohon menyelesaikan proses.","Sebutkan kekurangan secara spesifik dan tunjukkan sumber persyaratan resmi.",1),
  tkp("Pelayanan publik","Keluhan tentang waktu tunggu berulang kali diterima di loket Anda. Tindakan yang tepat adalah...",["Menghapus catatan keluhan","Menyalahkan warga karena datang bersamaan","Meneruskan keluhan tanpa konteks","Mencatat pola keluhan dan melaporkannya","Mencatat data, mengidentifikasi pola, dan mengusulkan perbaikan terukur"],"Catatan faktual membantu organisasi menemukan penyebab dan mengevaluasi perbaikan.","Catat fakta yang berulang dan usulkan perbaikan yang dapat diukur.",2),
  tkp("Pelayanan publik","Seorang pemohon meminta prioritas layanan karena kebutuhan mendesak. Anda sebaiknya...",["Mendahulukan warga yang dikenal","Mengabaikan antrean tanpa menilai kondisi","Menjanjikan prioritas tanpa dasar","Memeriksa kriteria prioritas yang berlaku","Menilai menurut kriteria resmi, menjelaskan keputusan, dan menjaga antrean lain"],"Prioritas harus didasarkan pada kriteria layanan, bukan kedekatan atau tekanan.","Gunakan kriteria resmi dan komunikasikan alasan secara jelas.",3),
  tkp("Pelayanan publik","Warga belum memahami istilah teknis pada formulir. Cara paling tepat membantu adalah...",["Mengulang istilah teknis lebih keras","Meminta warga mencari arti sendiri","Mengisi semua jawaban tanpa persetujuan","Menjelaskan dengan bahasa sederhana","Menjelaskan sederhana dan memastikan warga memahami sebelum melanjutkan"],"Bahasa yang mudah dipahami memperluas akses tanpa mengubah keputusan pemohon.","Sederhanakan kalimat, bukan isi atau persyaratan layanan.",4),
  tkp("Pelayanan publik","Warga tidak puas dengan keputusan layanan yang sesuai prosedur. Respons paling tepat adalah...",["Mengakhiri percakapan","Menyuruh warga menerima keputusan","Mengubah keputusan tanpa dasar","Menjelaskan dasar keputusan","Menjelaskan alasan dan menunjukkan mekanisme keberatan resmi"],"Penjelasan dan jalur keberatan yang jelas menjaga transparansi tanpa melampaui kewenangan.","Jelaskan dasar keputusan dan kanal peninjauan yang sah.",0),
  tkp("Jejaring kerja","Unit lain belum mengirim data yang dibutuhkan tim Anda. Anda sebaiknya...",["Menyalahkan unit itu di grup umum","Mengirim teguran tanpa konteks","Menunggu tanpa memberi kabar","Menghubungi penanggung jawab dan menyepakati waktu","Menjelaskan kebutuhan, menyepakati tenggat, dan memberi tahu tim tentang risiko"],"Koordinasi dengan kebutuhan dan tenggat jelas menjaga kerja lintas unit.","Hubungi pemilik data, jelaskan dampak, dan sepakati tindak lanjut.",1),
  tkp("Jejaring kerja","Mitra menawarkan cara pintas yang bertentangan dengan prosedur. Sikap terbaik adalah...",["Menyetujui agar hubungan tetap baik","Menerima tanpa catatan","Menghentikan komunikasi tanpa penjelasan","Menjelaskan prosedur yang harus dipenuhi","Menolak dengan sopan, menjelaskan dasar aturan, dan mencari opsi patuh"],"Kemitraan yang baik tetap menjaga kepatuhan dan transparansi.","Jelaskan batas aturan dan tawarkan jalur yang sah."),
  tkp("Jejaring kerja","Rapat lintas unit berakhir tanpa keputusan yang jelas. Tindakan Anda berikutnya adalah...",["Membiarkan tiap unit menafsirkan sendiri","Mengirim kritik kepada semua peserta","Menunggu rapat berikutnya","Merangkum keputusan sementara","Mengirim ringkasan, pemilik tugas, tenggat, dan meminta konfirmasi"],"Dokumentasi terkonfirmasi mengurangi salah paham dan memperjelas tanggung jawab.","Catat keputusan, penanggung jawab, dan tenggat; minta konfirmasi.",3),
  tkp("Jejaring kerja","Pengetahuan penting hanya dikuasai satu anggota tim yang akan pindah tugas. Anda sebaiknya...",["Membiarkan karena tanggung jawabnya sendiri","Meminta anggota itu selalu tersedia","Menunggu pengganti belajar sendiri","Mengusulkan serah terima dan dokumentasi","Mengatur dokumentasi, demonstrasi, dan sesi tanya jawab untuk tim"],"Berbagi pengetahuan mengurangi ketergantungan dan menjaga kesinambungan layanan.","Ubah pengetahuan kerja menjadi catatan dan serah terima yang dapat dipakai.",4),
  tkp("Jejaring kerja","Unit Anda menerima permintaan bantuan saat beberapa tenggat internal dekat. Respons terbaik adalah...",["Menolak tanpa mencari tahu kebutuhan","Menerima semua permintaan tanpa menilai kapasitas","Mengabaikan sampai diingatkan","Membahas kapasitas dan prioritas dengan penanggung jawab","Menyepakati bantuan realistis dan menyesuaikan prioritas secara terkoordinasi"],"Kolaborasi sehat transparan tentang kapasitas dan tidak mengorbankan komitmen tanpa koordinasi.","Jelaskan kapasitas, dampak, dan opsi bantuan sebelum berkomitmen.",0),
  tkp("Jejaring kerja","Proyek lintas instansi akan dimulai, tetapi peran tiap pihak belum jelas. Anda sebaiknya...",["Memulai tanpa pembagian peran","Menganggap instansi lain mengurus semuanya","Menunggu masalah muncul","Mengusulkan pemetaan peran dan kontak","Menyepakati tujuan, peran, alur komunikasi, dan penanggung jawab sejak awal"],"Kesepakatan sejak awal mengurangi duplikasi dan kekosongan tanggung jawab.","Tentukan pemilik tugas, batas keputusan, dan jalur eskalasi.",1),
  tkp("Sosial budaya","Rekan dari latar budaya berbeda memiliki cara komunikasi yang tidak biasa bagi Anda. Sikap terbaik adalah...",["Menghindari rekan tersebut","Menganggap caranya tidak profesional","Meminta rekan menyesuaikan diri sepenuhnya","Bertanya dengan hormat tentang cara komunikasi yang nyaman","Membangun kesepahaman dengan bertanya, mendengarkan, dan menyepakati cara kerja"],"Rasa ingin tahu yang hormat membantu membangun hubungan tanpa membuat stereotip.","Tanyakan kebutuhan komunikasi; jangan menyimpulkan dari identitas.",2),
  tkp("Sosial budaya","Anda mendengar lelucon yang merendahkan kelompok tertentu di lingkungan kerja. Respons tepat adalah...",["Ikut tertawa agar diterima","Menyebarkan lelucon itu","Membalas dengan hinaan lain","Menyatakan dengan tenang bahwa candaan itu tidak pantas","Menghentikan candaan dengan hormat dan mengingatkan standar saling menghargai"],"Menolak penghinaan secara proporsional mendukung lingkungan yang aman dan menghormati keberagaman.","Tegur perilakunya dengan tenang, bukan menyerang identitas orangnya.",3),
  tkp("Sosial budaya","Jadwal kegiatan tim bertepatan dengan kebutuhan ibadah beberapa anggota. Anda sebaiknya...",["Menganggap kebutuhan itu tidak relevan","Membebankan seluruh penyesuaian kepada anggota itu","Membatalkan tanpa berdiskusi","Mencari waktu alternatif","Mendiskusikan kendala secara setara dan memilih jadwal yang inklusif"],"Penyesuaian yang dibicarakan bersama menjaga partisipasi dan perlakuan adil.","Tanyakan kendala yang relevan dan pertimbangkan alternatif bagi seluruh tim.",4),
  tkp("Sosial budaya","Konflik tim dipengaruhi prasangka terhadap asal daerah seorang anggota. Tindakan terbaik adalah...",["Membiarkan agar mereda","Mendukung pihak paling senior","Membahas identitas anggota itu di grup","Mengembalikan pembahasan pada fakta kerja","Menghentikan generalisasi, menilai fakta secara adil, dan menindaklanjuti sesuai prosedur"],"Penilaian harus berfokus pada bukti dan perilaku, bukan stereotip kelompok.","Pisahkan fakta kerja dari prasangka; dokumentasikan dan tindak lanjuti adil.",0),
  tkp("Sosial budaya","Warga kurang memahami bahasa pada formulir layanan. Respons paling membantu adalah...",["Menyuruhnya membaca ulang sendiri","Mengisi semua jawaban tanpa persetujuan","Meminta warga mencari penerjemah sendiri","Menjelaskan dengan bahasa sederhana","Menjelaskan sederhana dan mencari dukungan bahasa tanpa mengubah isi"],"Komunikasi yang mudah dipahami meningkatkan akses tanpa mengganti informasi atau keputusan pemohon.","Gunakan bahasa sederhana dan pastikan pemohon memahami langkahnya.",1),
  tkp("Sosial budaya","Anggota yang lebih junior jarang menyampaikan pendapat dalam diskusi tim. Tindakan terbaik adalah...",["Menganggap mereka tidak punya masukan","Memaksa mereka berbicara di depan semua orang","Memutuskan tanpa meminta pandangan","Memberi kesempatan bicara secara terstruktur","Mengundang pandangan secara aman dan memberi waktu yang setara"],"Partisipasi yang aman dan setara membantu tim memperoleh perspektif beragam.","Gunakan giliran atau kanal masukan yang memberi ruang setara.",2),
  tkp("Sosial budaya","Pemohon memiliki kebutuhan aksesibilitas yang belum dipahami petugas. Tindakan terbaik adalah...",["Meminta pemohon menyesuaikan diri dengan proses biasa","Mengabaikan permintaan karena belum pernah ditemui","Menolak layanan sampai ada instruksi","Menanyakan bantuan yang dibutuhkan","Bertanya dengan hormat, mencari akomodasi tersedia, dan menjaga kesetaraan layanan"],"Bertanya langsung menghindari asumsi dan mendukung layanan inklusif.","Jangan menebak kebutuhan; tanyakan dan cari akomodasi yang tersedia.",3),
  tkp("Adaptasi TIK","Anda menerima surel tak terduga yang meminta membuka lampiran dan memasukkan kredensial. Tindakan tepat adalah...",["Membuka lampiran untuk melihat isinya","Meneruskan surel agar rekan mencobanya","Memasukkan kredensial lalu menggantinya nanti","Memeriksa pengirim dan melapor","Tidak membuka tautan, verifikasi melalui kanal tepercaya, lalu laporkan"],"Permintaan kredensial tak terduga berisiko; verifikasi dan pelaporan mengurangi dampak insiden.","Jangan klik atau masukkan kredensial; gunakan kanal dukungan resmi.",4),
  tkp("Adaptasi TIK","Aplikasi layanan tidak dapat diakses saat warga sedang menunggu. Langkah terbaik adalah...",["Berpura-pura sistem berfungsi","Meminta warga mengulang data di perangkat pribadi","Menghapus catatan antrean","Mengikuti prosedur gangguan dan menjelaskan situasi","Menjalankan prosedur kontinuitas, menjaga catatan, dan memberi informasi akurat"],"Penanganan gangguan harus menjaga kesinambungan layanan, data, dan komunikasi jujur.","Ikuti prosedur downtime dan catat pekerjaan agar tidak hilang atau terduplikasi.",0),
  tkp("Adaptasi TIK","Alat berbasis AI menyarankan jawaban untuk surat dinas. Anda sebaiknya...",["Mengirim hasil tanpa membaca","Memasukkan data sensitif agar lengkap","Menganggap semua rekomendasi benar","Memeriksa fakta dan menyunting hasil","Memverifikasi fakta, menjaga data, dan memastikan hasil sesuai kewenangan"],"Alat bantu tidak menggantikan verifikasi, pertimbangan profesional, atau perlindungan data.","Periksa sumber, akurasi, dan data sensitif sebelum memakai hasil otomatis.",1),
  tkp("Adaptasi TIK","Rekan meminta Anda berbagi akun aplikasi kerja agar ia dapat menyelesaikan tugas. Respons paling tepat adalah...",["Memberikan kata sandi sementara","Mengirim kode verifikasi lewat pesan","Membuat akun bersama tanpa izin","Menolak berbagi dan menunjukkan jalur akses","Menjaga kredensial dan membantu rekan meminta akses melalui prosedur resmi"],"Kredensial bersifat pribadi; akses harus diberikan melalui kontrol resmi.","Jangan berbagi kata sandi atau kode; minta akses melalui admin berwenang.",2),
  tkp("Adaptasi TIK","Dokumen kerja ditemukan di folder digital yang dapat diakses terlalu banyak orang. Tindakan tepat adalah...",["Membiarkan karena sudah terunggah","Mengunduh semua dokumen untuk berjaga-jaga","Menghapus folder tanpa koordinasi","Melaporkan dan meminta akses diperbaiki","Membatasi akses sesuai kewenangan dan mengikuti prosedur insiden"],"Kontrol akses melindungi informasi tanpa menghilangkan jejak penanganan.","Laporkan paparan, batasi akses sesuai kewenangan, dan ikuti prosedur.",3),
  tkp("Adaptasi TIK","Setelah pembaruan sistem, Anda belum memahami perubahan alur kerja. Sikap terbaik adalah...",["Mengabaikan pembaruan","Mencoba semua fitur pada data nyata","Meminta pengguna menanggung akibat kesalahan","Membaca panduan dan bertanya kepada pengelola","Mempelajari panduan, berlatih aman, dan mengonfirmasi langkah yang belum jelas"],"Belajar terarah mengurangi kesalahan saat beradaptasi dengan perubahan sistem.","Gunakan panduan atau lingkungan latihan sebelum memproses data nyata.",4),
  tkp("Adaptasi TIK","Anda perlu mengirim berkas kerja melalui layanan berbagi file. Langkah paling aman adalah...",["Memakai akun pribadi dan tautan publik","Mengirim data tanpa memeriksa penerima","Meminta penerima mengunduh dari perangkat Anda","Memakai kanal resmi dan membatasi akses","Memeriksa sensitivitas, penerima, kanal resmi, dan batas akses"],"Berbagi berkas harus mempertimbangkan sensitivitas informasi dan prinsip akses minimum.","Periksa isi, penerima, izin, dan kanal yang disetujui.",0),
  tkp("Profesionalisme","Anda menyadari angka dalam laporan yang sudah dikirim tidak akurat. Langkah terbaik adalah...",["Menyembunyikan kesalahan","Menghapus file tanpa memberi tahu penerima","Menunggu sampai ada yang menyadarinya","Mengoreksi dan memberi tahu penerima","Mengirim koreksi terverifikasi segera dan mencatat perubahan"],"Koreksi transparan menjaga keandalan laporan dan akuntabilitas.","Jelaskan bagian yang salah, sediakan angka benar, dan simpan jejak revisi.",1),
  tkp("Profesionalisme","Kerabat meminta Anda mempercepat permohonannya di luar antrean. Anda sebaiknya...",["Membantu karena hubungan keluarga","Meminta imbalan agar risikonya sepadan","Meminta rekan mengurus diam-diam","Menjelaskan aturan antrean","Menolak perlakuan khusus dan mengarahkan ke prosedur setara"],"Menghindari konflik kepentingan menjaga keadilan dan kepercayaan pada layanan.","Gunakan standar sama; ungkapkan konflik bila tugas Anda terdampak.",2),
  tkp("Profesionalisme","Instruksi atasan tampaknya bertentangan dengan prosedur. Tindakan tepat adalah...",["Menjalankan tanpa bertanya","Membantah keras di depan umum","Mengabaikannya tanpa kabar","Meminta klarifikasi dengan merujuk aturan","Menyampaikan kekhawatiran secara hormat dan memakai jalur eskalasi bila perlu"],"Komunikasi profesional memberi ruang klarifikasi serta menjaga kepatuhan.","Sampaikan fakta dan dasar prosedur, lalu gunakan jalur eskalasi yang tepat.",3),
  tkp("Profesionalisme","Anda menerima tugas baru saat beberapa pekerjaan penting sedang berjalan. Bagaimana mengelolanya?",["Mengerjakan yang paling mudah saja","Menunda tanpa memberi tahu","Mengerjakan semua sekaligus tanpa prioritas","Menyusun prioritas dan mengonfirmasi tenggat","Menyepakati prioritas, tenggat, dan pembaruan progres"],"Perencanaan realistis menjaga pekerjaan penting dan mengelola risiko tenggat.","Tentukan urgensi dan dampak, lalu komunikasikan kapasitas lebih awal.",4),
  tkp("Profesionalisme","Anda diminta menandatangani dokumen yang belum dibaca atau diverifikasi. Tindakan tepat adalah...",["Menandatangani agar cepat","Meminta orang lain menandatangani atas nama Anda","Menandatangani lalu memeriksa belakangan","Meminta waktu memeriksa bagian penting","Menjelaskan perlunya verifikasi dan menandatangani setelah memahami tanggung jawab"],"Tanda tangan mencerminkan pertanggungjawaban; pemeriksaan sebelumnya bagian dari profesionalisme.","Jangan menyetujui dokumen yang belum dipahami; verifikasi fakta dan kewenangan.",0),
  tkp("Anti radikalisme","Seseorang mengajak menggunakan kekerasan untuk memaksakan keyakinan politik. Sikap Anda adalah...",["Mendukung agar kelompok semakin kuat","Menyebarkan ajakan itu","Menyimpan materi kekerasan tanpa tindakan","Menolak ajakan dan menyampaikan keberatan","Menolak kekerasan dan melaporkan ancaman nyata melalui mekanisme tepat"],"Menolak pemaksaan dan kekerasan sejalan dengan hidup damai serta aturan.","Bedakan perbedaan pendapat dari ancaman; laporkan ancaman lewat jalur resmi.",1),
  tkp("Anti radikalisme","Diskusi politik di kantor mulai memanas. Sikap profesional yang tepat adalah...",["Menggunakan jabatan untuk mengarahkan pilihan rekan","Menyebarkan kampanye di kanal kerja","Menghina rekan yang berbeda pandangan","Menjaga netralitas dan mengembalikan diskusi ke pekerjaan","Menghentikan tekanan politik dan menjaga suasana kerja netral"],"Netralitas dan penghormatan terhadap perbedaan menjaga lingkungan kerja profesional.","Jangan gunakan jabatan atau fasilitas kerja untuk menekan pilihan politik.",2),
  tkp("Anti radikalisme","Rekan menyampaikan pandangan berbeda, tetapi tidak mengajak kekerasan atau melanggar aturan. Respons terbaik adalah...",["Mengucilkannya","Melaporkannya hanya karena berbeda pendapat","Memaksanya mengikuti pandangan Anda","Mendengarkan dan menanggapi dengan hormat","Berdialog hormat sambil berpegang pada aturan dan nilai kebangsaan"],"Perbedaan pandangan yang damai disikapi bijak; kekerasan dan pemaksaan yang ditolak.","Nilai perilaku dan dampaknya, bukan semata perbedaan pandangan.",3),
  tkp("Anti radikalisme","Pesan yang menghasut kekerasan beredar di kanal kerja. Apa tindakan tepat?",["Menyebarkannya agar semua tahu","Membalas dengan ancaman","Membiarkannya tanpa menilai risiko","Menyimpan bukti dan melapor resmi","Tidak meneruskan, menyimpan bukti seperlunya, dan melapor kepada pihak berwenang"],"Pelaporan melalui jalur tepat membantu penanganan tanpa memperluas penyebaran.","Jangan ikut menyebarkan; dokumentasikan seperlunya dan laporkan resmi.",4),
  tkp("Anti radikalisme","Dalam rapat, seseorang mengusulkan memaksa warga mengikuti keyakinan kelompok tertentu. Tindakan terbaik adalah...",["Mendukung agar rapat cepat selesai","Mengabaikan dampaknya","Menyetujui tanpa pembahasan","Mengingatkan prinsip kebebasan dan aturan","Menolak pemaksaan dengan merujuk aturan dan mencari solusi yang menghormati hak"],"Keputusan publik harus menolak pemaksaan dan menghormati hak warga sesuai aturan.","Tegaskan batas pemaksaan dan arahkan diskusi pada opsi yang sah dan inklusif.",0)
];

const expectedCounts = { TWK: 30, TIU: 35, TKP: 45 };
const selectedQuestions = ["TWK", "TIU", "TKP"].flatMap(category =>
  questions.filter(question => question.category === category).slice(0, expectedCounts[category])
);
questions.splice(0, questions.length, ...selectedQuestions);

const questionTags = {
  TWK: [
    ["Empat konsensus kebangsaan", "Penerapan nilai Pancasila", "Menengah"],
    ["Empat konsensus kebangsaan", "Pengetahuan konstitusi", "Dasar"],
    ["Bela negara", "Penerapan bela negara", "Dasar"],
    ["Empat konsensus kebangsaan", "Makna Bhinneka Tunggal Ika", "Dasar"],
    ["Bahasa Indonesia", "Pemahaman bacaan", "Menengah"],
    ["Empat konsensus kebangsaan", "Sistem ketatanegaraan", "Menengah"],
    ["Nasionalisme", "Penerapan pelayanan setara", "Dasar"],
    ["Empat konsensus kebangsaan", "Kedaulatan rakyat", "Menengah"],
    ["Empat konsensus kebangsaan", "Kedudukan Pancasila", "Dasar"],
    ["Bela negara", "Pengabdian sesuai profesi", "Dasar"],
    ["Nasionalisme", "Kepentingan umum", "Menengah"],
    ["Integritas", "Konflik kepentingan", "Menengah"],
    ["Integritas", "Akuntabilitas informasi", "Menengah"],
    ["Bela negara", "Tanggung jawab saat bencana", "Menengah"],
    ["Empat konsensus kebangsaan", "Kedudukan empat konsensus", "Menengah"],
    ["Bahasa Indonesia", "Bahasa baku dan jelas", "Dasar"],
    ["Nasionalisme", "Persatuan dalam keberagaman", "Menengah"],
    ["Empat konsensus kebangsaan", "Penerapan nilai Pancasila", "Menengah"],
    ["Empat konsensus kebangsaan", "Kedudukan UUD 1945", "Dasar"],
    ["Empat konsensus kebangsaan", "Otonomi dalam NKRI", "Menengah"],
    ["Nasionalisme", "Identitas nasional", "Menengah"],
    ["Nasionalisme", "Perlakuan nondiskriminatif", "Dasar"],
    ["Integritas", "Kejujuran informasi", "Menengah"],
    ["Integritas", "Penanganan gratifikasi", "Menengah"],
    ["Nasionalisme", "Dialog dan persatuan", "Menengah"],
    ["Bahasa Indonesia", "Penyampaian informasi publik", "Dasar"],
    ["Empat konsensus kebangsaan", "Kedaulatan menurut UUD", "Dasar"],
    ["Bela negara", "Tanggung jawab warga negara", "Dasar"],
    ["Empat konsensus kebangsaan", "Konstitusi dan hak warga", "Lanjut"],
    ["Nasionalisme", "Keadilan dan partisipasi", "Menengah"]
  ],
  TIU: [
    ["Verbal", "Pemahaman bacaan", "Menengah"],
    ["Verbal", "Lawan kata", "Dasar"],
    ["Verbal", "Silogisme", "Menengah"],
    ["Numerik", "Deret angka", "Dasar"],
    ["Verbal", "Penalaran perbandingan", "Dasar"],
    ["Numerik", "Persentase dan diskon", "Dasar"],
    ["Verbal", "Persamaan kata", "Dasar"],
    ["Verbal", "Penalaran bersyarat", "Menengah"],
    ["Numerik", "Deret huruf", "Menengah"],
    ["Numerik", "Laju kerja", "Menengah"],
    ["Verbal", "Silogisme bersyarat", "Menengah"],
    ["Verbal", "Penalaran himpunan", "Lanjut"],
    ["Numerik", "Deret dengan pola operasi", "Menengah"],
    ["Verbal", "Penalaran urutan", "Menengah"],
    ["Verbal", "Analogi fungsi", "Dasar"],
    ["Numerik", "Persentase", "Dasar"],
    ["Numerik", "Perbandingan senilai", "Menengah"],
    ["Numerik", "Rasio", "Dasar"],
    ["Verbal", "Inferensi bacaan", "Menengah"],
    ["Numerik", "Deret selisih", "Menengah"],
    ["Numerik", "Persentase perubahan", "Menengah"],
    ["Numerik", "Jarak, waktu, kecepatan", "Dasar"],
    ["Numerik", "Perbandingan pecahan", "Lanjut"],
    ["Numerik", "Rasio campuran", "Dasar"],
    ["Verbal", "Pola huruf", "Lanjut"],
    ["Verbal", "Silogisme", "Menengah"],
    ["Verbal", "Penalaran himpunan", "Menengah"],
    ["Verbal", "Analogi fungsi", "Dasar"],
    ["Figural", "Rotasi arah", "Dasar"],
    ["Figural", "Transformasi bentuk", "Dasar"],
    ["Figural", "Pola bentuk", "Menengah"],
    ["Figural", "Matriks bentuk", "Menengah"],
    ["Verbal", "Penalaran perbandingan", "Menengah"],
    ["Numerik", "Rata-rata", "Dasar"],
    ["Numerik", "Laju gabungan", "Lanjut"]
  ]
};

// Keep these tags aligned with the selected bank order: TWK, TIU, then TKP.
const tkpDifficulties = [
  "Menengah", "Menengah", "Dasar", "Menengah", "Menengah",
  "Menengah", "Lanjut", "Menengah", "Menengah", "Lanjut",
  "Menengah", "Dasar", "Menengah", "Menengah", "Menengah",
  "Dasar", "Menengah", "Menengah", "Menengah", "Menengah",
  "Lanjut", "Dasar", "Menengah", "Menengah", "Lanjut",
  "Menengah", "Dasar", "Menengah", "Menengah", "Lanjut",
  "Menengah", "Lanjut", "Menengah", "Dasar", "Lanjut",
  "Lanjut", "Lanjut", "Menengah", "Dasar", "Lanjut",
  "Menengah", "Lanjut", "Menengah", "Menengah", "Menengah"
];
const tagIndexes = { TWK: 0, TIU: 0, TKP: 0 };
questions.forEach(question => {
  const index = tagIndexes[question.category]++;
  const tag = question.category === "TKP"
    ? [question.domain === "Anti radikalisme" ? "Anti-radikalisme" : question.domain, "Penilaian situasional", tkpDifficulties[index]]
    : questionTags[question.category][index];
  if (!tag) throw new Error(`Tag kisi-kisi tidak tersedia untuk ${question.category} soal ${index + 1}.`);
  [question.area, question.format, question.difficulty] = tag;
  question.source = "KepmenPANRB No. 674 Tahun 2026";
  question.sourceUrl = "https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140";
});
if (tagIndexes.TWK !== questionTags.TWK.length || tagIndexes.TIU !== questionTags.TIU.length || tagIndexes.TKP !== tkpDifficulties.length) {
  throw new Error("Tag kisi-kisi harus memiliki satu entri untuk setiap soal aktif.");
}

const actualCounts = questions.reduce((counts, question) => {
  counts[question.category] = (counts[question.category] || 0) + 1;
  return counts;
}, {});
if (questions.length !== 110 || Object.keys(expectedCounts).some(key => actualCounts[key] !== expectedCounts[key])) {
  throw new Error("Bank latihan harus berisi 30 TWK, 35 TIU, dan 45 TKP.");
}
if (questions.some(question =>
  question.options.length !== 5 ||
  new Set(question.options).size !== 5 ||
  !Number.isInteger(question.answer) ||
  question.answer < 0 ||
  question.answer >= 5 ||
  !question.area ||
  !question.format ||
  !question.difficulty ||
  !question.source ||
  !question.sourceUrl ||
  !question.explanation.trim() ||
  !question.tip.trim() ||
  (question.category === "TKP" && (question.points.length !== 5 || new Set(question.points).size !== 5 || question.points.some(point => !Number.isInteger(point) || point < 1 || point > 5)))
)) {
  throw new Error("Setiap soal harus memiliki lima pilihan dan kunci/model jawaban yang valid.");
}
const requiredAreas = {
  TWK: ["Nasionalisme", "Integritas", "Bela negara", "Empat konsensus kebangsaan", "Bahasa Indonesia"],
  TIU: ["Verbal", "Numerik", "Figural"],
  TKP: ["Pelayanan publik", "Jejaring kerja", "Adaptasi TIK", "Profesionalisme", "Sosial budaya", "Anti-radikalisme"]
};
const minimumAreaCounts = {
  TWK: { "Nasionalisme": 5, "Integritas": 3, "Bela negara": 3, "Empat konsensus kebangsaan": 8, "Bahasa Indonesia": 2 },
  TIU: { "Verbal": 5, "Numerik": 10, "Figural": 4 },
  TKP: { "Pelayanan publik": 4, "Jejaring kerja": 4, "Adaptasi TIK": 4, "Profesionalisme": 4, "Sosial budaya": 4, "Anti-radikalisme": 4 }
};
Object.entries(requiredAreas).forEach(([category, areas]) => {
  const questionsInCategory = questions.filter(question => question.category === category);
  areas.forEach(area => {
    const areaCount = questionsInCategory.filter(question => question.area === area).length;
    if (areaCount < minimumAreaCounts[category][area]) {
      throw new Error(`Area ${area} tidak tercakup dalam bank ${category}.`);
    }
  });
});
if (new Set(questions.map(question => question.text.trim().toLocaleLowerCase("id-ID"))).size !== questions.length) {
  throw new Error("Bank latihan tidak boleh memuat teks soal yang duplikat.");
}
if (new Set(questions.map(question => question.difficulty)).size !== 3) {
  throw new Error("Bank latihan harus mencakup tiga tingkat kesulitan editorial.");
}

const themeToggle = document.querySelector("#themeToggle");
const setupPanel = document.querySelector("#setupPanel");
const durationSelect = document.querySelector("#durationSelect");
const duration130Eligibility = document.querySelector("#duration130Eligibility");
const quizShell = document.querySelector("#quizShell");
const resultShell = document.querySelector("#resultShell");
const questionMap = document.querySelector("#questionMap");
const optionsEl = document.querySelector("#options");
const timerDisplay = document.querySelector("#timerDisplay");
const finishConfirmDialog = document.querySelector("#finishConfirmDialog");
const pageViews = [...document.querySelectorAll("main > [data-page]")];
const pageLinks = [...document.querySelectorAll("[data-page-link]")];
const generalSkdThresholds = { TWK: 65, TIU: 80, TKP: 166 };
const totalQuestionCount = questions.length;
let currentIndex = 0;
let answers = [];
let questionFlags = [];
let questionElapsedMs = [];
let questionStartedAt = null;
let quizDeadline = 0;
let timerInterval = null;
let quizFinished = false;
let activeDurationMinutes = 100;

function showPageFromLocation() {
  const requestedId = window.location.hash.slice(1);
  const requestedPage = pageViews.find((page) => page.id === requestedId);
  let activePage = requestedPage ? requestedPage.dataset.page : "beranda";
  if (!quizShell.hidden && !quizFinished && activePage !== "simulasi") {
    activePage = "simulasi";
    window.history.replaceState(null, "", "#simulasi");
  }

  pageViews.forEach((page) => {
    const isActive = page.dataset.page === activePage;
    page.hidden = !isActive;
    page.classList.toggle("is-active", isActive);
  });
  pageLinks.forEach((link) => {
    if (link.dataset.pageLink === activePage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.querySelector("main").dataset.currentPage = activePage;
  const titles = {
    beranda: "Persiapan CPNS",
    kabar: "Berita CPNS",
    formasi: "Cari Formasi",
    simulasi: "Tryout SKD",
    sumber: "Sumber Resmi",
  };
  document.title = `${titles[activePage]} · CPNS 2026`;
}

if (!window.location.hash) window.history.replaceState(null, "", "#beranda");
showPageFromLocation();
window.addEventListener("hashchange", () => {
  showPageFromLocation();
  window.scrollTo(0, 0);
});

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  const label = isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
  if (timerInterval !== null) updateTimer();
  updateCategoryProgressColors();
});

duration130Eligibility.addEventListener("change", () => {
  const extendedOption = durationSelect.querySelector('option[value="130"]');
  extendedOption.disabled = !duration130Eligibility.checked;
  if (!duration130Eligibility.checked && durationSelect.value === "130") durationSelect.value = "100";
});

function formatTime(totalSeconds) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

const progressColorStops = {
  light: [
    [0, [112, 23, 25]], [10, [112, 23, 25]], [30, [172, 62, 31]],
    [50, [130, 98, 0]], [75, [93, 118, 32]], [100, [35, 116, 68]]
  ],
  dark: [
    [0, [255, 101, 91]], [10, [255, 101, 91]], [30, [240, 119, 76]],
    [50, [239, 195, 72]], [75, [188, 210, 99]], [100, [103, 205, 137]]
  ]
};

function getProgressColor(remainingPercent) {
  const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const stops = progressColorStops[theme];
  for (let index = 1; index < stops.length; index++) {
    const [upperPercent, upperColor] = stops[index];
    if (remainingPercent <= upperPercent) {
      const [lowerPercent, lowerColor] = stops[index - 1];
      const position = (remainingPercent - lowerPercent) / (upperPercent - lowerPercent);
      const color = lowerColor.map((channel, channelIndex) =>
        Math.round(channel + (upperColor[channelIndex] - channel) * position)
      );
      return `rgb(${color.join(", ")})`;
    }
  }
  const finalColor = stops[stops.length - 1][1];
  return `rgb(${finalColor.join(", ")})`;
}

function updateCategoryProgressColors() {
  document.querySelectorAll(".breakdown-card").forEach(card => {
    card.style.setProperty("--category-color", getProgressColor(card.dataset.thresholdMet === "true" ? 100 : 0));
  });
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function recordQuestionTime() {
  if (questionStartedAt === null) return;
  questionElapsedMs[currentIndex] += performance.now() - questionStartedAt;
  questionStartedAt = null;
}

function updateMapButton(index) {
  const button = questionMap.querySelector(`[data-question-index="${index}"]`);
  if (!button) return;
  const isCurrent = index === currentIndex;
  const answered = answers[index] !== null;
  const flagged = questionFlags[index];
  button.classList.toggle("active", isCurrent);
  button.classList.toggle("answered", answered);
  button.classList.toggle("flagged", flagged);
  button.setAttribute("aria-current", isCurrent ? "step" : "false");
  button.setAttribute("aria-label", `Ke soal ${index + 1}${answered ? ", sudah dijawab" : ", belum dijawab"}${flagged ? ", ditandai ragu" : ""}${isCurrent ? ", sedang dibuka" : ""}`);
  const group = button.closest(".question-map-group");
  const answeredCount = group.querySelectorAll("button.answered").length;
  group.querySelector(".question-map-group-count").textContent = `${answeredCount} dari ${group.querySelectorAll("button").length} dijawab`;
}

function renderMap() {
  questionMap.innerHTML = "";
  ["TWK", "TIU", "TKP"].forEach(category => {
    const indexes = questions
      .map((question, index) => question.category === category ? index : -1)
      .filter(index => index !== -1);
    const group = document.createElement("section");
    group.className = "question-map-group";
    group.dataset.category = category;
    const heading = document.createElement("h4");
    heading.className = "question-map-group-heading";
    const range = document.createElement("span");
    range.textContent = `${indexes[0] + 1}–${indexes[indexes.length - 1] + 1} · ${category}`;
    const count = document.createElement("span");
    count.className = "question-map-group-count";
    heading.append(range, count);
    const grid = document.createElement("div");
    grid.className = "question-map-group-grid";
    group.append(heading, grid);
    questionMap.appendChild(group);
    indexes.forEach(index => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = String(index + 1);
      button.dataset.questionIndex = String(index);
      button.addEventListener("click", () => enterQuestion(index, true));
      grid.appendChild(button);
      updateMapButton(index);
    });
  });
}

function renderQuestion() {
  const question = questions[currentIndex];
  document.querySelector("#questionNumber").textContent = `Soal ${currentIndex + 1} dari ${totalQuestionCount}`;
  document.querySelector("#questionCategory").textContent = question.category;
  const flagButton = document.querySelector("#toggleQuestionFlag");
  flagButton.setAttribute("aria-pressed", String(questionFlags[currentIndex]));
  flagButton.textContent = questionFlags[currentIndex] ? "Hapus tanda ragu" : "Tandai ragu";
  document.querySelector("#questionTopic").textContent = `Acuan area: ${question.area} · Bentuk latihan: ${question.format} · Tingkat: ${question.difficulty}`;
  document.querySelector("#questionText").textContent = question.text;
  const progress = document.querySelector(".progress");
  progress.setAttribute("aria-valuemax", String(totalQuestionCount));
  progress.setAttribute("aria-valuenow", String(currentIndex + 1));
  document.querySelector("#progressBar").style.width = `${((currentIndex + 1) / totalQuestionCount) * 100}%`;
  optionsEl.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `option${answers[currentIndex] === index ? " selected" : ""}`;
    button.setAttribute("aria-pressed", String(answers[currentIndex] === index));
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("span");
    label.textContent = option;
    button.append(letter, label);
    button.addEventListener("click", () => {
      answers[currentIndex] = index;
      optionsEl.querySelectorAll(".option").forEach((choice, choiceIndex) => {
        const selected = choiceIndex === index;
        choice.classList.toggle("selected", selected);
        choice.setAttribute("aria-pressed", String(selected));
      });
      updateMapButton(currentIndex);
    });
    optionsEl.appendChild(button);
  });

  document.querySelector("#prevQuestion").disabled = currentIndex === 0;
  document.querySelector("#nextQuestion").innerHTML = currentIndex === totalQuestionCount - 1
    ? "Selesaikan simulasi"
    : "Berikutnya <span aria-hidden=\"true\">→</span>";
}

function enterQuestion(index, focusMap = false) {
  if (index < 0 || index >= totalQuestionCount || index === currentIndex || quizFinished) return;
  recordQuestionTime();
  currentIndex = index;
  questionStartedAt = performance.now();
  renderMap();
  renderQuestion();
  updateTimer();
  if (focusMap) questionMap.querySelector(`[data-question-index="${index}"]`)?.focus();
}

function updateTimer() {
  if (quizFinished) return;
  const now = performance.now();
  const remainingMs = quizDeadline - now;
  timerDisplay.textContent = formatTime(Math.ceil(Math.max(0, remainingMs) / 1000));
  const currentElapsed = questionElapsedMs[currentIndex] + (questionStartedAt === null ? 0 : now - questionStartedAt);
  document.querySelector("#currentQuestionTime").textContent = formatTime(currentElapsed / 1000);
  if (remainingMs <= 0) finishQuiz();
}

function startQuiz() {
  if (durationSelect.value === "130" && !duration130Eligibility.checked) {
    durationSelect.value = "100";
  }
  stopTimer();
  currentIndex = 0;
  answers = new Array(totalQuestionCount).fill(null);
  questionFlags = new Array(totalQuestionCount).fill(false);
  questionElapsedMs = new Array(totalQuestionCount).fill(0);
  quizFinished = false;
  activeDurationMinutes = Number(durationSelect.value);
  const startTime = performance.now();
  quizDeadline = startTime + activeDurationMinutes * 60 * 1000;
  questionStartedAt = startTime;
  document.body.classList.add("focus-mode");
  setupPanel.hidden = true;
  resultShell.hidden = true;
  quizShell.hidden = false;
  timerDisplay.textContent = formatTime(activeDurationMinutes * 60);
  renderMap();
  questionMap.scrollTop = 0;
  renderQuestion();
  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);
  document.querySelector("#questionText").focus();
  quizShell.scrollIntoView({ behavior: "smooth", block: "start" });
}

function addReviewLine(container, label, value) {
  const line = document.createElement("p");
  const heading = document.createElement("strong");
  heading.textContent = `${label}: `;
  line.append(heading, document.createTextNode(value));
  container.appendChild(line);
}

function renderResults() {
  const totals = {
    TWK: { score: 0, max: 150, answered: 0, correct: 0 },
    TIU: { score: 0, max: 175, answered: 0, correct: 0 },
    TKP: { score: 0, max: 225, answered: 0, correct: 0 }
  };
  let totalScore = 0;
  let unanswered = 0;

  questions.forEach((question, index) => {
    const selected = answers[index];
    const result = totals[question.category];
    if (selected === null) {
      unanswered++;
      return;
    }
    result.answered++;
    if (question.category === "TKP") {
      result.score += question.points[selected];
    } else if (selected === question.answer) {
      result.correct++;
      result.score += 5;
    }
  });

  Object.values(totals).forEach(result => { totalScore += result.score; });
  const elapsedSeconds = Math.round(questionElapsedMs.reduce((sum, value) => sum + value, 0) / 1000);
  const scorePercent = totalScore / 550 * 100;
  const displayedPercent = scorePercent.toLocaleString("id-ID", { maximumFractionDigits: 1 });
  const scorePanel = document.querySelector("#resultScorePanel");
  const scoreRing = document.querySelector("#scoreRing");
  scorePanel.dataset.band = "practice";
  scoreRing.style.setProperty("--score-progress", `${scorePercent}%`);
  scoreRing.setAttribute("aria-label", `Persentase skor ${displayedPercent}%`);
  document.querySelector("#scorePercent").textContent = `${displayedPercent}%`;
  document.querySelector("#resultBadge").textContent = "Skor latihan";
  document.querySelector("#resultSupport").textContent = "Persentase keseluruhan, bukan ambang kelulusan CPNS.";
  document.querySelector("#scoreValue").textContent = `${totalScore} / 550`;
  document.querySelector("#resultSummary").textContent = `Waktu terpakai ${formatTime(elapsedSeconds)} · ${unanswered} soal belum dijawab.`;

  const breakdown = document.querySelector("#resultBreakdown");
  breakdown.innerHTML = "";
  ["TWK", "TIU", "TKP"].forEach(category => {
    const result = totals[category];
    const card = document.createElement("article");
    card.className = "breakdown-card";
    const categoryPercent = result.score / result.max * 100;
    const displayedCategoryPercent = categoryPercent.toLocaleString("id-ID", { maximumFractionDigits: 1 });
    const threshold = generalSkdThresholds[category];
    const categoryStatus = result.score >= threshold
      ? "Ambang batas umum tercapai · latihan"
      : "Belum mencapai ambang batas umum · latihan";
    card.dataset.scorePercent = String(categoryPercent);
    card.dataset.thresholdMet = String(result.score >= threshold);
    card.style.setProperty("--category-color", getProgressColor(result.score >= threshold ? 100 : 0));
    const title = document.createElement("span");
    title.className = "breakdown-title";
    title.textContent = `${category} · ${result.answered} dari ${expectedCounts[category]} dijawab`;
    const scoreLine = document.createElement("div");
    scoreLine.className = "breakdown-score";
    const score = document.createElement("b");
    score.textContent = `${result.score} / ${result.max}`;
    const percent = document.createElement("span");
    percent.className = "breakdown-percent";
    percent.textContent = `${displayedCategoryPercent}%`;
    scoreLine.append(score, percent);
    const progress = document.createElement("div");
    progress.className = "category-progress";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", `Skor kategori ${category}`);
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");
    progress.setAttribute("aria-valuenow", String(Math.round(categoryPercent * 10) / 10));
    progress.setAttribute("aria-valuetext", `${displayedCategoryPercent}% · ${categoryStatus}`);
    const fill = document.createElement("i");
    fill.className = "category-progress-fill";
    fill.style.width = `${Math.min(100, Math.max(0, categoryPercent))}%`;
    progress.appendChild(fill);
    const status = document.createElement("span");
    status.className = "breakdown-status";
    status.textContent = categoryStatus;
    const thresholdNote = document.createElement("span");
    thresholdNote.className = "breakdown-threshold";
    thresholdNote.textContent = `Ambang batas umum CPNS: ${threshold}`;
    card.append(title, scoreLine, progress, status, thresholdNote);
    breakdown.appendChild(card);
  });

  const review = document.querySelector("#reviewList");
  review.innerHTML = "";
  questions.forEach((question, index) => {
    const selectedIndex = answers[index];
    const isTkp = question.category === "TKP";
    const isCorrect = !isTkp && selectedIndex === question.answer;
    const item = document.createElement("article");
    item.className = `review-item ${isTkp ? "tkp" : isCorrect ? "correct" : selectedIndex === null ? "" : "wrong"}`;
    const heading = document.createElement("div");
    heading.className = "review-item-heading";
    const title = document.createElement("b");
    const status = isTkp
      ? "model latihan"
      : selectedIndex === null ? "kosong" : isCorrect ? "benar" : "perlu koreksi";
    title.textContent = `Soal ${index + 1} · ${question.category} · ${status}`;
    const time = document.createElement("span");
    time.className = "review-time";
    time.textContent = `Waktu ${formatTime(questionElapsedMs[index] / 1000)}`;
    heading.append(title, time);
    item.appendChild(heading);
    if (isTkp) {
      addReviewLine(item, "Pilihan Anda", selectedIndex === null ? "Belum dijawab" : `${question.options[selectedIndex]} · ${question.points[selectedIndex]}/5 poin latihan`);
      addReviewLine(item, "Respons bernilai tertinggi · model latihan", question.options[question.answer]);
    } else {
      addReviewLine(item, "Jawaban Anda", selectedIndex === null ? "Belum dijawab" : question.options[selectedIndex]);
      if (!isCorrect) addReviewLine(item, "Jawaban benar", question.options[question.answer]);
    }
    addReviewLine(item, "Cara cepat", question.explanation);
    const tip = document.createElement("p");
    tip.className = "review-tip";
    const tipLabel = document.createElement("strong");
    tipLabel.textContent = "Tip kilat: ";
    tip.append(tipLabel, document.createTextNode(question.tip));
    item.appendChild(tip);
    review.appendChild(item);
  });
}

function finishQuiz() {
  if (quizFinished) return;
  stopTimer();
  if (finishConfirmDialog.open) finishConfirmDialog.close();
  recordQuestionTime();
  quizFinished = true;
  document.body.classList.remove("focus-mode");
  quizShell.hidden = true;
  resultShell.hidden = false;
  renderResults();
  resultShell.scrollIntoView({ behavior: "smooth", block: "start" });
  document.querySelector("#resultTitle").focus?.();
}

let finishDialogTrigger = null;
function requestFinish() {
  if (quizFinished || finishConfirmDialog.open) return;
  const unanswered = answers.filter(answer => answer === null).length;
  document.querySelector("#finishConfirmMessage").textContent = unanswered
    ? `Masih ada ${unanswered} soal yang belum dijawab. Anda dapat kembali untuk memeriksa jawaban dan tanda ragu.`
    : "Semua soal sudah dijawab. Pastikan Anda siap mengakhiri simulasi.";
  finishDialogTrigger = document.activeElement;
  finishConfirmDialog.showModal();
}

document.querySelector("#toggleQuestionFlag").addEventListener("click", () => {
  questionFlags[currentIndex] = !questionFlags[currentIndex];
  renderQuestion();
  updateMapButton(currentIndex);
  document.querySelector("#toggleQuestionFlag").focus();
});
document.querySelector("#startQuiz").addEventListener("click", startQuiz);
document.querySelector("#prevQuestion").addEventListener("click", () => enterQuestion(currentIndex - 1));
document.querySelector("#nextQuestion").addEventListener("click", () => {
  if (currentIndex < totalQuestionCount - 1) enterQuestion(currentIndex + 1);
  else requestFinish();
});
document.querySelector("#finishEarly").addEventListener("click", requestFinish);
document.querySelector("#cancelFinish").addEventListener("click", () => {
  finishConfirmDialog.close();
  finishDialogTrigger?.focus();
});
document.querySelector("#confirmFinish").addEventListener("click", () => {
  finishConfirmDialog.close();
  finishQuiz();
});
document.querySelector("#retryQuiz").addEventListener("click", startQuiz);
document.querySelector("#backToSetup").addEventListener("click", () => {
  document.body.classList.remove("focus-mode");
  resultShell.hidden = true;
  setupPanel.hidden = false;
  setupPanel.scrollIntoView({ behavior: "smooth", block: "center" });
});

const formationFilters = document.querySelector("#formationFilters");
const formationResults = document.querySelector("#formationResults");
const formationResultsSummary = document.querySelector("#formationResultsSummary");
const formationEmpty = document.querySelector("#formationEmpty");
const loadMoreFormations = document.querySelector("#loadMoreFormations");
const formationSnapshotLabel = document.querySelector("#formationSnapshotLabel");
const formationEventFilter = document.querySelector("#formationEventFilter");
const formationKindFilter = document.querySelector("#formationKindFilter");
const formationSortOrder = document.querySelector("#formationSortOrder");
const formationProgramFilter = document.querySelector("#formationProgramFilter");
const formationProgramSuggestions = document.querySelector("#formationProgramSuggestions");
const formationEducationLevelFilter = document.querySelector("#formationEducationLevelFilter");
const formationResultsLayout = document.querySelector("#formationResultsLayout");
const formationDetailBackdrop = document.querySelector("#formationDetailBackdrop");
const formationDetailHeading = document.querySelector("#formationDetailHeading");
const formationDetailContent = document.querySelector("#formationDetailContent");
const closeFormationDetailButton = document.querySelector("#closeFormationDetail");
const formationSortCollator = new Intl.Collator("id-ID", { numeric: true, sensitivity: "base" });
const formationPageSize = 20;
let formationRecords = [];
let formationRecordOrder = new Map();
let matchingFormations = [];
let shownFormationCount = formationPageSize;
let formationRecordFieldIndexes = {};
let formationStringFieldIndexes = new Set();
let formationStringTable = [];
let formationProgramOptions = [];
let selectedFormationRecord = null;
let formationDetailTrigger = null;
let previousBodyOverflow = "";
let formationBodyScrollLocked = false;

function normalizeFormationText(value) {
  return String(value || "").normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase("id-ID");
}

const formationAgencyLogos = new Map(
  Object.entries(window.CPNS_FORMATION_AGENCY_LOGOS || {})
    .map(([name, logo]) => [normalizeFormationText(name), logo]),
);

function getFormationSortNumber(record, field) {
  const value = getFormationField(record, field);
  if (value == null || String(value).trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function compareFormationSortText(leftRecord, rightRecord, field) {
  const left = String(getFormationField(leftRecord, field) || "").trim();
  const right = String(getFormationField(rightRecord, field) || "").trim();
  if (!left || !right) return !left ? (!right ? 0 : 1) : -1;
  return formationSortCollator.compare(left, right);
}

function sortFormationResults(records) {
  const sortedRecords = records.slice();
  const sortMode = formationSortOrder.value;
  if (sortMode === "source") return sortedRecords;

  const textFields = {
    "agency-asc": "instansi",
    "location-asc": "lokasi_formasi",
    "job-asc": "nama_jabatan",
  };
  sortedRecords.sort((left, right) => {
    let comparison = 0;
    if (sortMode === "quota-desc" || sortMode === "quota-asc") {
      const leftQuota = getFormationSortNumber(left, "jumlah");
      const rightQuota = getFormationSortNumber(right, "jumlah");
      comparison = leftQuota == null || rightQuota == null
        ? leftQuota == null ? (rightQuota == null ? 0 : 1) : -1
        : (sortMode === "quota-desc" ? rightQuota - leftQuota : leftQuota - rightQuota);
    } else if (textFields[sortMode]) {
      comparison = compareFormationSortText(left, right, textFields[sortMode]);
    }
    return comparison || formationRecordOrder.get(left) - formationRecordOrder.get(right);
  });
  return sortedRecords;
}

function getFormationField(record, field) {
  const index = formationRecordFieldIndexes[field];
  if (index == null) return null;
  const value = record[index];
  return formationStringFieldIndexes.has(index) && value != null ? formationStringTable[value] : value;
}

function expandFormationRecord(record) {
  const expanded = {};
  Object.entries(formationRecordFieldIndexes).forEach(([field, index]) => {
    if (field !== "persyaratan") {
      const value = record[index];
      expanded[field] = formationStringFieldIndexes.has(index) && value != null ? formationStringTable[value] : value;
    }
  });
  const requirementIndex = formationRecordFieldIndexes.persyaratan;
  expanded.persyaratan = (record[requirementIndex] || []).map(([nameIndex, mandatory, formationTypeIndex]) => ({
    nama: nameIndex == null ? null : formationStringTable[nameIndex],
    mandatory,
    jenis_formasi_nama: formationTypeIndex == null ? null : formationStringTable[formationTypeIndex],
  }));
  return expanded;
}

function formatFormationNumber(value) {
  return value != null && value !== "" && Number.isFinite(Number(value))
    ? new Intl.NumberFormat("id-ID").format(Number(value))
    : "Tidak dicantumkan";
}

function formatFormationCurrency(value) {
  return value != null && value !== "" && Number.isFinite(Number(value))
    ? new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(value))
    : "Tidak dicantumkan pada data formasi";
}

function appendFormationText(parent, tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  parent.appendChild(element);
  return element;
}

function createFormationAgencyFallbackIcon() {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  icon.classList.add("formation-agency-fallback-icon");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "1.6");
  icon.setAttribute("stroke-linecap", "round");
  icon.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS(namespace, "path");
  path.setAttribute("d", "M3 21h18M5 21V8l7-5 7 5v13M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-4h4v4");
  icon.appendChild(path);
  return icon;
}

function createFormationAgencyIdentity(name) {
  const agencyName = name || "Instansi tidak dicantumkan";
  const row = document.createElement("div");
  row.className = "formation-agency-row";
  const mark = document.createElement("span");
  mark.className = "formation-agency-logo-frame";
  mark.setAttribute("aria-hidden", "true");
  const agencyCopy = document.createElement("div");
  agencyCopy.className = "formation-agency-copy";
  appendFormationText(agencyCopy, "span", "formation-agency", agencyName);
  const status = appendFormationText(agencyCopy, "span", "formation-agency-logo-status", "Logo resmi belum terverifikasi");
  const logo = formationAgencyLogos.get(normalizeFormationText(name));
  const useFallback = () => {
    mark.classList.add("is-fallback");
    mark.replaceChildren(createFormationAgencyFallbackIcon());
    status.hidden = false;
  };
  if (logo && logo.src) {
    const image = document.createElement("img");
    image.className = "formation-agency-logo";
    image.src = logo.src;
    image.alt = "";
    image.width = 42;
    image.height = 42;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", useFallback, { once: true });
    mark.appendChild(image);
    status.hidden = true;
  } else {
    useFallback();
  }
  row.append(mark, agencyCopy);
  return row;
}

function appendFormationDetail(parent, label, value) {
  const wrapper = document.createElement("div");
  wrapper.className = "formation-detail";
  appendFormationText(wrapper, "dt", "", label);
  appendFormationText(wrapper, "dd", "", value != null && value !== "" ? value : "Tidak dicantumkan pada data formasi.");
  parent.appendChild(wrapper);
}

function getFormationRecordKey(record) {
  return `${record.event_id || ""}:${record.id || ""}`;
}

function renderSelectedFormationDetails(record) {
  formationDetailHeading.textContent = record.nama_jabatan || "Nama jabatan tidak dicantumkan";
  formationDetailContent.replaceChildren();

  const identity = document.createElement("div");
  identity.className = "formation-detail-identity";
  identity.appendChild(createFormationAgencyIdentity(record.instansi));
  const tags = document.createElement("div");
  tags.className = "formation-tags";
  [record.nama_event, record.jenis_pengadaan, record.jenis_formasi].filter(Boolean).forEach((value) => {
    appendFormationText(tags, "span", "formation-tag", value);
  });
  identity.appendChild(tags);
  const quota = document.createElement("p");
  quota.className = "formation-detail-quota";
  appendFormationText(quota, "strong", "", formatFormationNumber(record.jumlah));
  quota.appendChild(document.createTextNode(" kebutuhan"));
  identity.appendChild(quota);
  formationDetailContent.appendChild(identity);

  const detailGrid = document.createElement("dl");
  detailGrid.className = "formation-detail-grid";
  appendFormationDetail(detailGrid, "Lokasi penempatan", record.lokasi_formasi);
  appendFormationDetail(detailGrid, "Program pendidikan", record.nama_pendidikan);
  appendFormationDetail(detailGrid, "Kelompok pendidikan", record.group_pendidikan);
  appendFormationDetail(detailGrid, "Deskripsi pekerjaan", record.jobdesc);
  appendFormationDetail(detailGrid, "Rentang usia", record.usia_min != null || record.usia_max != null
    ? `${record.usia_min ?? "Tidak dicantumkan"}–${record.usia_max ?? "Tidak dicantumkan"} tahun`
    : null);
  appendFormationDetail(detailGrid, "Kisaran penghasilan yang tercantum", record.penghasilan_min != null || record.penghasilan_max != null
    ? `${formatFormationCurrency(record.penghasilan_min)} – ${formatFormationCurrency(record.penghasilan_max)}`
    : null);
  appendFormationDetail(detailGrid, "Kebutuhan disabilitas", record.is_disabilitas === "1" || record.is_disabilitas === 1 ? "Ya" : record.is_disabilitas === "0" || record.is_disabilitas === 0 ? "Tidak" : null);
  appendFormationDetail(detailGrid, "Persyaratan STR", record.is_butuh_str === "1" || record.is_butuh_str === 1 ? "Dibutuhkan" : record.is_butuh_str === "0" || record.is_butuh_str === 0 ? "Tidak dibutuhkan" : null);

  const requirements = Array.isArray(record.persyaratan) ? record.persyaratan : [];
  const requirementSection = document.createElement("div");
  requirementSection.className = "formation-detail";
  appendFormationText(requirementSection, "dt", "", `Persyaratan administrasi (${requirements.length})`);
  if (requirements.length) {
    const list = document.createElement("ul");
    list.className = "formation-requirements";
    requirements.forEach((requirement) => {
      const item = document.createElement("li");
      item.textContent = requirement.nama || "Persyaratan tanpa keterangan";
      if (requirement.mandatory === 1 || requirement.mandatory === "1") {
        item.appendChild(document.createTextNode(" (wajib)"));
      } else if (requirement.mandatory === 0 || requirement.mandatory === "0") {
        item.appendChild(document.createTextNode(" (opsional)"));
      }
      if (requirement.jenis_formasi_nama) {
        item.appendChild(document.createTextNode(` — ${requirement.jenis_formasi_nama}`));
      }
      list.appendChild(item);
    });
    requirementSection.appendChild(list);
  } else {
    appendFormationText(requirementSection, "dd", "", "Tidak ada rincian persyaratan pada rekaman snapshot.");
  }
  detailGrid.appendChild(requirementSection);
  formationDetailContent.appendChild(detailGrid);

  const footer = document.createElement("div");
  footer.className = "formation-card-footer";
  appendFormationText(footer, "span", "formation-record-id", `ID formasi: ${record.id || "Tidak tersedia"}`);
  const sourceLink = document.createElement("a");
  sourceLink.className = "formation-record-link";
  sourceLink.href = "https://sscasn.bkn.go.id/daftar-formasi/";
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.textContent = "Verifikasi di SSCASN ↗";
  footer.appendChild(sourceLink);
  formationDetailContent.appendChild(footer);
}

function isMobileFormationDetail() {
  return window.matchMedia("(max-width: 760px)").matches;
}

function updateFormationDetailPresentation() {
  const mobile = isMobileFormationDetail();
  const open = Boolean(selectedFormationRecord);
  const modal = mobile && open;
  formationDetailBackdrop.classList.toggle("is-open", modal);
  formationDetailBackdrop.setAttribute("aria-hidden", mobile && !open ? "true" : "false");
  formationDetailBackdrop.setAttribute("role", modal ? "dialog" : "region");
  if (modal) {
    formationDetailBackdrop.setAttribute("aria-modal", "true");
    if (!formationBodyScrollLocked) {
      previousBodyOverflow = document.body.style.overflow;
      formationBodyScrollLocked = true;
    }
    document.body.style.overflow = "hidden";
  } else {
    formationDetailBackdrop.removeAttribute("aria-modal");
    if (formationBodyScrollLocked) {
      document.body.style.overflow = previousBodyOverflow;
      previousBodyOverflow = "";
      formationBodyScrollLocked = false;
    }
  }
}

function openFormationDetail(record, trigger) {
  selectedFormationRecord = record;
  formationDetailTrigger = trigger;
  renderSelectedFormationDetails(record);
  updateFormationDetailPresentation();
  formationDetailHeading.focus();
}

function closeFormationDetail(restoreFocus) {
  if (!selectedFormationRecord) return;
  const trigger = formationDetailTrigger;
  selectedFormationRecord = null;
  formationDetailTrigger = null;
  formationDetailHeading.textContent = "Pilih formasi";
  formationDetailContent.replaceChildren();
  appendFormationText(formationDetailContent, "p", "formation-detail-placeholder", "Pilih hasil di daftar untuk melihat seluruh rincian dan persyaratan formasi.");
  document.querySelectorAll(".formation-card[aria-expanded='true']").forEach((card) => {
    card.setAttribute("aria-expanded", "false");
    card.classList.remove("selected");
  });
  updateFormationDetailPresentation();
  if (restoreFocus && trigger && trigger.isConnected) trigger.focus();
}

function createFormationCard(record) {
  const card = document.createElement("article");
  card.className = "formation-card";
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-controls", "formationDetailPanel");
  card.setAttribute("aria-expanded", selectedFormationRecord && getFormationRecordKey(selectedFormationRecord) === getFormationRecordKey(record) ? "true" : "false");
  if (card.getAttribute("aria-expanded") === "true") card.classList.add("selected");
  card.setAttribute("aria-label", `Lihat rincian ${record.nama_jabatan || "formasi"} di ${record.instansi || "instansi tidak dicantumkan"}, ${formatFormationNumber(record.jumlah)} kebutuhan`);
  const selectRecord = () => openFormationDetail(record, card);
  card.addEventListener("click", selectRecord);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectRecord();
    }
  });

  const header = document.createElement("div");
  header.className = "formation-card-top";
  const heading = document.createElement("div");
  appendFormationText(heading, "h3", "", record.nama_jabatan || "Nama jabatan tidak dicantumkan");
  heading.appendChild(createFormationAgencyIdentity(record.instansi));
  header.appendChild(heading);
  const quota = document.createElement("span");
  quota.className = "formation-quota";
  quota.setAttribute("aria-label", `Kebutuhan ${formatFormationNumber(record.jumlah)} orang`);
  appendFormationText(quota, "strong", "", formatFormationNumber(record.jumlah));
  quota.appendChild(document.createTextNode(" orang"));
  header.appendChild(quota);
  card.appendChild(header);

  const tags = document.createElement("div");
  tags.className = "formation-tags";
  [record.nama_event, record.jenis_pengadaan, record.jenis_formasi].filter(Boolean).forEach((value) => {
    appendFormationText(tags, "span", "formation-tag", value);
  });
  card.appendChild(tags);

  appendFormationText(card, "p", "formation-card-location", `Lokasi penempatan: ${record.lokasi_formasi || "Tidak dicantumkan"}`);
  if (record.nama_pendidikan) {
    appendFormationText(card, "p", "formation-card-education", `Kualifikasi: ${record.nama_pendidikan}`);
  } else {
    appendFormationText(card, "p", "formation-card-education", "Kualifikasi pendidikan: tidak dicantumkan pada data formasi.");
  }
  return card;
}

function updateFormationProgramSuggestions(query) {
  const normalizedQuery = normalizeFormationText(query);
  formationProgramSuggestions.replaceChildren();
  if (normalizedQuery.length < 2) return;
  formationProgramOptions
    .filter((program) => normalizeFormationText(program).includes(normalizedQuery))
    .slice(0, 12)
    .forEach((program) => {
      const option = document.createElement("option");
      option.value = program;
      formationProgramSuggestions.appendChild(option);
    });
}

function renderFormationResults(resetCount) {
  if (resetCount) shownFormationCount = formationPageSize;
  const selectedEvent = formationEventFilter.value;
  const selectedKind = formationKindFilter.value;
  const programQuery = normalizeFormationText(formationProgramFilter.value);
  const educationLevelQuery = normalizeFormationText(formationEducationLevelFilter.value);
  const agencyQuery = normalizeFormationText(document.querySelector("#formationAgencyFilter").value);
  const locationQuery = normalizeFormationText(document.querySelector("#formationLocationFilter").value);
  const typeQuery = normalizeFormationText(document.querySelector("#formationTypeFilter").value);
  const jobQuery = normalizeFormationText(document.querySelector("#formationJobFilter").value);

  const filteredFormations = formationRecords.filter((record) =>
    (!selectedEvent || getFormationField(record, "event_id") === selectedEvent)
    && (!selectedKind || normalizeFormationText(getFormationField(record, "jenis_pengadaan")) === selectedKind)
    && (!programQuery || normalizeFormationText(getFormationField(record, "nama_pendidikan")).includes(programQuery))
    && (!educationLevelQuery || normalizeFormationText(getFormationField(record, "group_pendidikan")).includes(educationLevelQuery))
    && (!agencyQuery || normalizeFormationText(getFormationField(record, "instansi")).includes(agencyQuery))
    && (!locationQuery || normalizeFormationText(getFormationField(record, "lokasi_formasi")).includes(locationQuery))
    && (!typeQuery || normalizeFormationText(getFormationField(record, "jenis_formasi")).includes(typeQuery))
    && (!jobQuery || normalizeFormationText(getFormationField(record, "nama_jabatan")).includes(jobQuery))
  );
  matchingFormations = sortFormationResults(filteredFormations);

  const recordsToShow = matchingFormations.slice(0, shownFormationCount).map(expandFormationRecord);
  if (selectedFormationRecord && !recordsToShow.some((record) => getFormationRecordKey(record) === getFormationRecordKey(selectedFormationRecord))) {
    closeFormationDetail(false);
  }
  const fragment = document.createDocumentFragment();
  recordsToShow.forEach((record) => fragment.appendChild(createFormationCard(record)));
  formationResults.replaceChildren(fragment);
  formationResultsSummary.textContent = `Menampilkan ${formatFormationNumber(recordsToShow.length)} dari ${formatFormationNumber(matchingFormations.length)} formasi yang cocok`;
  formationEmpty.hidden = matchingFormations.length !== 0;
  loadMoreFormations.hidden = shownFormationCount >= matchingFormations.length;
  loadMoreFormations.textContent = `Muat ${formatFormationNumber(Math.min(formationPageSize, matchingFormations.length - shownFormationCount))} formasi berikutnya`;
}

function populateFormationFilters(events, records) {
  events.forEach((event) => {
    const option = document.createElement("option");
    option.value = event.id;
    option.textContent = event.name;
    formationEventFilter.appendChild(option);
  });
  [...new Set(records.map((record) => getFormationField(record, "jenis_pengadaan")).filter(Boolean))]
    .sort((left, right) => left.localeCompare(right, "id"))
    .forEach((kind) => {
      const option = document.createElement("option");
      option.value = normalizeFormationText(kind);
      option.textContent = kind;
      formationKindFilter.appendChild(option);
    });
  formationProgramOptions = [...new Set(records
    .map((record) => getFormationField(record, "nama_pendidikan"))
    .filter(Boolean)
    .flatMap((value) => value.split(/\s*[|;,]\s*/))
    .map((value) => value.trim())
    .filter(Boolean))]
    .sort((left, right) => left.localeCompare(right, "id"));
  const educationLevels = [...new Set(records
    .map((record) => getFormationField(record, "group_pendidikan"))
    .filter(Boolean)
    .flatMap((value) => value.split(/\s*[|;,]\s*/))
    .map((value) => value.trim())
    .filter(Boolean))]
    .sort((left, right) => left.localeCompare(right, "id"));
  educationLevels.forEach((level) => {
    const option = document.createElement("option");
    option.value = normalizeFormationText(level);
    option.textContent = level;
    formationEducationLevelFilter.appendChild(option);
  });
}

async function loadFormationSnapshot() {
  const encoded = window.CPNS_FORMASI_SNAPSHOT_GZIP;
  if (!encoded || typeof DecompressionStream !== "function") {
    throw new Error("Browser ini belum mendukung pembacaan snapshot formasi. Buka daftar resmi SSCASN untuk data terbaru.");
  }
  const binary = atob(encoded);
  const compressedBytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) compressedBytes[index] = binary.charCodeAt(index);
  const stream = new Blob([compressedBytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  const snapshot = JSON.parse(await new Response(stream).text());
  if (!Array.isArray(snapshot.fields) || !Array.isArray(snapshot.string_fields) || !Array.isArray(snapshot.strings)
    || !Array.isArray(snapshot.events) || !Array.isArray(snapshot.formations) || !snapshot.formations.length) {
    throw new Error("Snapshot formasi tidak lengkap.");
  }

  formationRecordFieldIndexes = Object.fromEntries(snapshot.fields.map((field, index) => [field, index]));
  formationStringFieldIndexes = new Set(snapshot.string_fields);
  formationStringTable = snapshot.strings;
  formationRecords = snapshot.formations;
  formationRecordOrder = new Map(formationRecords.map((record, index) => [record, index]));
  const events = snapshot.events.map(([idIndex, nameIndex]) => ({
    id: formationStringTable[idIndex],
    name: formationStringTable[nameIndex],
  }));
  populateFormationFilters(events, formationRecords);
  if ([...formationKindFilter.options].some((option) => option.value === "cpns")) {
    formationKindFilter.value = "cpns";
  }
  const updated = new Date(snapshot.retrieved_at);
  const updatedLabel = Number.isNaN(updated.getTime())
    ? "tanggal pembaruan tidak tersedia"
    : new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(updated) + " WIB";
  formationSnapshotLabel.textContent = `${formatFormationNumber(formationRecords.length)} rekaman formasi · data resmi diambil ${updatedLabel}`;
  renderFormationResults(true);
}

formationFilters.addEventListener("input", (event) => {
  if (event.target === formationProgramFilter) updateFormationProgramSuggestions(formationProgramFilter.value);
  renderFormationResults(true);
});
formationFilters.addEventListener("change", () => renderFormationResults(true));
formationFilters.addEventListener("reset", () => window.setTimeout(() => {
  formationSortOrder.value = "source";
  updateFormationProgramSuggestions("");
  renderFormationResults(true);
}, 0));
formationSortOrder.addEventListener("change", () => renderFormationResults(true));
loadMoreFormations.addEventListener("click", () => {
  shownFormationCount += formationPageSize;
  renderFormationResults(false);
});
closeFormationDetailButton.addEventListener("click", () => closeFormationDetail(true));
formationDetailBackdrop.addEventListener("click", (event) => {
  if (event.target === formationDetailBackdrop && isMobileFormationDetail()) closeFormationDetail(true);
});
document.addEventListener("keydown", (event) => {
  if (!selectedFormationRecord) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeFormationDetail(true);
    return;
  }
  if (event.key !== "Tab" || !isMobileFormationDetail()) return;
  const focusable = [...formationDetailBackdrop.querySelectorAll("button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])")];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
window.addEventListener("resize", updateFormationDetailPresentation);
updateFormationDetailPresentation();

loadFormationSnapshot().catch((error) => {
  formationSnapshotLabel.textContent = "Data formasi tidak dapat dimuat.";
  formationResultsSummary.textContent = "Pencarian formasi tidak tersedia.";
  formationEmpty.textContent = error.message;
  formationEmpty.hidden = false;
});
