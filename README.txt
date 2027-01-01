SKB TRYOUT — STATISTISI AHLI PERTAMA BPS
20 paket dengan tingkat kesulitan bertahap — 2.000 soal tryout, 100 soal per paket.

CARA MENJALANKAN
- Ekstrak seluruh ZIP ke folder yang sama.
- Buka index.html di browser modern (Chrome/Edge/Firefox).
- Untuk GitHub Pages: unggah seluruh file ZIP yang telah diekstrak ke root repositori baru (jangan menimpa aplikasi SKD). Aktifkan Pages dari branch yang dipilih.
- Tidak perlu backend atau instalasi library. Riwayat, sesi aktif, penanda, dan tema disimpan di localStorage pada browser/perangkat masing-masing. Menghapus data browser akan menghapus progres. Sesi CAT memakai jam akhir sehingga waktu tetap berjalan jika berpindah halaman/refresh.
- Preview HTML mandiri adalah salinan seluruh aplikasi dalam satu file, bukan file untuk maintenance jika menggunakan versi terpisah.

FILE
index.html : struktur halaman.
styles.css : tema, responsive layout dan panel scroll.
app.js : logika sesi, timer, skor, riwayat, drill, custom, bank, materi dan progres belajar.
materi-skb.js : materi 14 bab, 34 pertanyaan pemahaman, ringkasan rumus dan referensi resmi. Progres materi disimpan pada browser/perangkat yang sama; menu Materi dapat membuka drill per bab.
bank-skb.js : 2.000 soal simulasi (20 paket), setiap paket merupakan blok 100 soal. Komposisi tingkat kesulitan per paket dijelaskan di bawah.
bank-drill-skb.js : 42 soal drill terpisah, 3 soal per 14 bab.
Struktur bank: array JS; id unik, chapter 1..14, question, options (5 string), answer (indeks 0..4), explanation.

FORMAT LATIHAN
Setiap paket: 100 soal, 90 menit, benar +5, salah/kosong 0. Nilai persentase dinormalisasi ke 100. Latihan kustom dapat memilih bank, bab, jumlah, mode, durasi.
Ini format latihan yang ditentukan untuk aplikasi, tidak menyatakan bobot, durasi, jumlah soal, atau ambang batas resmi SKB.

REFERENSI MATERI
Acuan pokok: Surat Menteri PANRB B/5457/M.SM.01.00/2024 (4 November 2024), jabatan Statistisi Ahli Pertama; enam pokok kompetensi.
Referensi pendalaman: kisi-kisi Uji Kompetensi Statistisi BPS B-917/02000/KP.320/2024 (6 November 2024); bukan dokumen SKB CPNS.
14 bab adalah silabus latihan yang dipetakan ke enam kompetensi. Soal merupakan latihan orisinal, bukan soal resmi/soal bocoran.

KOMPOSISI SETIAP PAKET
Statistik Dasar 24; Persiapan Kegiatan Statistik 14; Pengumpulan Data 18; Pengolahan Data 12; Analisis Data Statistik 22; Diseminasi 10. Setiap paket: 20 posisi kunci A, B, C, D, E. Soal Paket 02–20 mengikuti keluarga kompetensi yang sama dengan variasi numerik dan profil kasus; struktur/metode dapat berulang antar paket.

PEMBARUAN MENU MATERI
Jika sudah menggunakan versi 20 Paket, unggah/ganti index.html, app.js, styles.css, dan tambahkan materi-skb.js. File bank tryout serta drill identik dengan versi 20 Paket.
Materi menggunakan acuan SKB CAT 2024 dan pendalaman kompetensi BPS; bukan kisi-kisi resmi baru.

REVISI TINGKAT KESULITAN
Paket 01–05: 75 soal fondasi lama + 25 soal menengah baru.
Paket 06–10: 40 soal fondasi lama + 50 soal menengah baru + 10 soal sulit baru.
Paket 11–15: 10 soal fondasi lama + 70 soal menengah baru + 20 soal sulit baru.
Paket 16–20: 5 soal fondasi lama + 65 soal menengah baru + 30 soal sulit baru.
Jumlah 2.000 soal CAT aktif, 1.350 soal ditulis ulang. Level adalah kategori desain, belum dikalibrasi empiris dan bukan distribusi resmi BPS. Variasi soal numerik berbasis keluarga metode, sehingga beberapa pola dapat berulang dengan data atau pengambilan keputusan berbeda. Drill terpisah berisi 42 soal lama.
Materi 14 bab dan ringkasan menggunakan pecahan vertikal HTML/CSS (tanpa CDN). Rumus aritmetika pada soal dan pembahasan juga dirapikan. Tanda garis miring pada tanggal, nama perangkat, rujukan dan pilihan kata bukan pembagian.
bank-legacy-skb.js menyimpan soal versi terdahulu yang diganti agar sesi/riwayat lama tetap dapat ditampilkan; bukan bagian bank CAT baru atau sumber latihan kustom.
Untuk GitHub Pages: ganti semua file dalam ZIP (termasuk file arsip bank-legacy-skb.js yang baru). Buka index.html; progress tersimpan di browser pada origin yang sama. Tidak perlu mengganti repo atau membuat basis data baru.

PEMBARUAN MATERI VARIABEL
Bab 1 diperluas (jenis, skala, peran X/Y/mediator/moderator/perancu/kontrol, definisi operasional, dummy, missing, pemilihan analisis). Ringkasan turut diperbarui dengan 6 pertanyaan pemahaman baru dalam Bab 1. Untuk memperbarui website yang sudah menjalankan versi revisi 20 paket, cukup ganti materi-skb.js. Bank tryout, drill, CSS, struktur halaman, dan logika sesi tidak diubah.

PEMBARUAN POPUP AWAL
Popup berdoa menggunakan desain, teks, dan alur dua langkah dari web SKD. Popup tampil setiap kali halaman dibuka atau dimuat ulang. Jika ingin foto penyemangat yang sama, salin couple-sticker.png dari repository SKD ke folder yang sama dengan index.html. Jika file tidak tersedia, area foto otomatis disembunyikan. Untuk update dari versi revisi sebelumnya, ganti index.html, styles.css, dan app.js. Materi dan bank soal tidak berubah.
