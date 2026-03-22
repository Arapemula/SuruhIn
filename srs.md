📄 Software Requirements Specification (SRS) untuk SuruhIn

Proyek: SuruhIn (Platform Jasa Suruh Lokal)
Versi: 1.1
Status: Draft Arsitektur Web-First (PWA) - Expanded Edition

1. Pendahuluan

1.1 Tujuan

Dokumen ini merinci persyaratan fungsional dan non-fungsional untuk platform "SuruhIn". Dokumen ini ditujukan bagi pengembang perangkat lunak, desainer UI/UX, dan manajer proyek sebagai panduan tunggal dalam membangun sistem penengah jasa suruh yang aman, transparan, dan inklusif.

1.2 Latar Belakang

Di lingkungan perkantoran dan perumahan padat, terdapat kesenjangan antara orang yang memiliki keterbatasan waktu (Tasker) dan orang yang membutuhkan penghasilan tambahan (Runner). SuruhIn hadir untuk menutup celah tersebut dengan memanfaatkan teknologi geofencing guna meminimalkan biaya logistik.

1.3 Lingkup Produk

SuruhIn adalah platform berbasis Web (PWA) yang memfasilitasi transaksi jasa harian dalam radius terbatas (1-3 km). Platform ini menangani:

Pencocokan lokasi real-time.

Penguncian dana (Escrow) berbasis IDR.

Verifikasi penyelesaian tugas melalui bukti visual dan koordinat.

Manajemen reputasi berbasis data transparan.

1.4 Definisi dan Singkatan

PWA (Progressive Web App): Aplikasi web yang dioptimalkan untuk performa mobile, dapat diinstal di home screen, dan mendukung notifikasi push.

Runner: Pelaksana tugas yang mencari penghasilan tambahan.

Tasker: Peminta jasa yang memposting tugas.

Escrow: Mekanisme penahanan dana oleh sistem untuk menjamin keamanan kedua belah pihak.

Connects: Token digital yang berfungsi sebagai "biaya pendaftaran" bagi Runner untuk melamar tugas tertentu.

2. Deskripsi Keseluruhan

2.1 Perspektif Produk

SuruhIn beroperasi sebagai sistem penengah independen (marketplace) yang mengintegrasikan layanan peta (Geolocation) dan gerbang pembayaran (Payment Gateway) untuk menciptakan ekonomi mikro yang terpercaya.

2.2 Karakteristik Pengguna

Peminta (Tasker): Masyarakat umum, pekerja kantoran, atau penghuni perumahan.

Pelaksana (Runner): Individu usia 15+ (Pelajar dengan izin/Kartu Pelajar, Mahasiswa, atau Umum).

Admin: Tim operasional yang menangani verifikasi identitas tingkat lanjut dan sengketa transaksi.

2.3 Lingkungan Pengoperasian

Client: Browser modern (Chrome, Safari, Edge) pada perangkat Android dan iOS.

Server: Ubuntu Server dengan Docker orchestration.

Database: PostgreSQL dengan ekstensi PostGIS.

3. Persyaratan Fungsional

3.1 Manajemen Pengguna (User Management)

3.1.1 Registrasi: Mendukung integrasi OAuth 2.0 (Google) dan validasi nomor WhatsApp (OTP).

3.1.2 Profil: Pemisahan dashboard antara Tasker dan Runner dalam satu akun (toggle mode).

3.1.3 Verifikasi (KYC): - Runner wajib mengunggah foto KTP (atau Kartu Pelajar untuk usia <17).

Verifikasi wajah (Liveness detection) sederhana untuk mencocokkan wajah dengan dokumen.

3.1.4 Reputasi: Sistem rating (1-5 bintang) dan kolom komentar wajib setelah tugas selesai.

3.2 Manajemen Tugas (Task Lifecycle)

3.2.1 Pembuatan Tugas: Tasker memasukkan judul, deskripsi, foto referensi (opsional), koordinat lokasi, dan nominal upah.

3.2.2 Geofencing Broadcast: Sistem hanya menampilkan tugas kepada Runner yang berada dalam radius maksimal 3 km.

3.2.3 Bidding: Runner melamar dengan "Connects". Satu lamaran memotong 1-2 Connects.

3.2.4 Pemilihan Runner: Tasker memilih satu Runner berdasarkan profil dan rating.

3.3 Transaksi dan Keuangan

3.3.1 Inbound Payment: Setelah Runner dipilih, Tasker wajib membayar total upah + biaya admin via QRIS.

3.3.2 Escrow Locking: Dana berstatus LOCKED di sistem dan tidak dapat ditarik oleh siapapun selama tugas berjalan.

3.3.3 Dispute Handling: Tombol "Komplain" tersedia jika tugas tidak selesai sesuai deskripsi, yang akan membekukan dana untuk ditinjau Admin.

3.3.4 Payout: Saldo Runner yang terkumpul dapat dicairkan ke bank lokal atau e-wallet (Gopay/OVO/Dana) melalui API Disbursement.

3.4 Pelacakan Real-time dan Validasi

3.4.1 Live Tracking: Menggunakan navigator.geolocation.watchPosition untuk memperbarui posisi Runner di peta Tasker setiap 10-30 detik.

3.4.2 Proof of Work: Runner wajib mengambil foto di lokasi tujuan. Sistem mengecek metadata GPS foto tersebut untuk memastikan Runner benar-benar berada di lokasi.

4. Persyaratan Antarmuka Eksternal

4.1 Antarmuka Pengguna (UI)

Desain mobile-first menggunakan Tailwind CSS.



4.2 Antarmuka Perangkat Lunak (API Integration)

Payment: Xendit atau Midtrans (QRIS & Disbursement API).

Maps: Leaflet.js dengan TileLayer OpenStreetMap (hemat biaya) atau Google Maps API.

Notification: Firebase Cloud Messaging (FCM) untuk push notification PWA.

5. Persyaratan Non-Fungsional

5.1 Keamanan (Security)

Data Privacy: Enkripsi kolom NIK dan alamat di database menggunakan AES-256.

Authenticity: Implementasi CSRF protection dan Rate Limiting untuk mencegah brute force pada API.

5.2 Performa (Performance)

Load Time: LCP (Largest Contentful Paint) harus di bawah 2.5 detik.

Concurrency: Mendukung hingga 500 koneksi WebSocket secara bersamaan pada satu server node.

5.3 Ketersediaan dan Pemeliharaan

Uptime: Minimal 99.9%.

Backup: Backup database otomatis setiap 6 jam ke storage terpisah.

6. Persyaratan Teknis (Technical Requirements)

6.1 Backend

Framework: Node.js dengan NestJS (TypeScript) untuk struktur kode yang modular.

Engine: WebSocket (Socket.io) untuk sinkronisasi koordinat Runner.

6.2 Database

Primary: PostgreSQL 15+.

Extension: PostGIS untuk kueri spasial (misal: ST_DWithin untuk mencari Runner terdekat).

Cache: Redis untuk menyimpan koordinat sementara Runner (TTL 60 detik).