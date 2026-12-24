# QQ Family Album

Versi sementara 24 Desember 2026. Jalankan `npm run build && npm test` dengan Node.js 22 atau lebih baru. Tidak perlu menginstal dependensi.

## Komponen

- https://qq-family-album.mahardikaihsan.workers.dev melayani halaman depan dan tautan tamu. Edit public.mjs lalu jalankan build. Unggah hasil cloudflare.mjs sebagai modul ES ke Worker qq-family-album. Tidak ada kunci akses di modul publik.
- https://qq-family-album.maher-8896.chatgpt.site tetap menjadi layanan utama untuk login, pengelolaan album, berkas dan validasi tautan. Worker publik meneruskan hanya permintaan baca /a/{token} dan foto bernomor ke layanan tersebut. Jika layanan gagal merespons, pengunjung dapat diarahkan ke alamat asli.
- worker/index.js membutuhkan runtime Sites, binding BUCKET, variabel rahasia ALBUM_OWNER, dan identitas terverifikasi dari Sites. Jangan menerbitkan modul ini langsung di Workers publik. Header identitas dari browser tidak boleh dipercaya.
- QIF 2026 memakai Heyzine. Font utama dari Fontshare. Paket ini memuat kode, logo, dan ilustrasi contoh. Tidak memuat foto unggahan, tautan privat aktif, atau salinan isi Heyzine.
- Tidak ada sinkronisasi otomatis antara repositori dan hosting.

## Saat memindahkan hosting

1. Pertahankan layanan lama selama pemindahan. Minta akses ekspor penyimpanan Sites atau buat ekspor khusus pemilik. Simpan salinan terpisah untuk foto asli dan publikasi sumber Heyzine.
2. Salin objek foto, metadata album termasuk customMetadata.info, dan pemetaan tautan dua arah ke penyimpanan privat. Jangan masukkan data tersebut ke Git. Cocokkan jumlah dan ukuran file, urutan foto, tanggal serta sampul.
3. Pasang autentikasi pemilik pada backend tujuan. Gunakan identitas stabil atau petakan ulang prefiks penyimpanan dan referensi link pemilik. Uji akses tamu, pencabutan link, unggahan, penghapusan, dan pembatasan akses pemilik.
4. Ganti origin pada public.mjs dan alamat tautan berbagi di worker/index.js jika domain berubah. Bangun ulang, uji, lalu terbitkan. Pertahankan domain lama untuk tautan WhatsApp yang sudah beredar.

Untuk privasi, versi GitHub menggunakan variabel server QIF_CODE untuk ID 10 karakter dari URL Heyzine. Isi di lingkungan backend saat memindahkan arsip. Jangan mengunggah nilainya ke repositori. Situs yang sedang aktif tidak perlu diubah.
