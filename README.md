# Komik IPAS Interaktif

Aplikasi mobile web untuk Bab 3 IPAS kelas V: magnet, listrik, dan teknologi.

## Menjalankan

```bash
npm install
npm start
```

Buka `http://localhost:3000`.

Komik terdiri dari lima episode dengan lima halaman gambar per episode. Gambar disimpan di `public/images/episode-1` sampai `public/images/episode-5`; urutan halaman mengikuti nomor berkas.

Untuk mengaktifkan AI, salin `.env.example` ke `.env`, isi salah satu API key, lalu jalankan dengan variabel lingkungan:

```bash
set -a && source .env && set +a
npm start
```

Pada server publik, tambahkan API key sebagai environment variable hosting—jangan menaruhnya di JavaScript browser.

## QR Code

1. Jalankan aplikasi dan unggah ke hosting dengan HTTPS.
2. Buka menu QR Code pada aplikasi.
3. Cetak atau tampilkan QR yang dibuat dari URL publik.
