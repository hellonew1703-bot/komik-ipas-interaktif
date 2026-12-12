# Komik IPAS Interaktif

Aplikasi mobile web untuk Bab 3 IPAS kelas V: magnet, listrik, dan teknologi.

Versi saat ini memiliki cover, peta petualangan, progres episode, pembaca komik, Sobat AI, quiz interaktif, dan menu QR/URL.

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

## Deploy ke Vercel

1. Import repository ini ke Vercel dan gunakan pengaturan build default.
2. Jika ingin mengaktifkan Tanya AI, tambahkan `GEMINI_API_KEY` atau `OPENAI_API_KEY` di Environment Variables proyek Vercel.
3. Setelah deployment berhasil, buka URL Vercel dan pilih menu QR Code. Endpoint di folder `api/` menangani Tanya AI dan pembuatan QR.

## QR Code

Menu QR Code membuat kode dari URL situs yang sedang dibuka. Cetak atau bagikan QR tersebut setelah aplikasi memiliki URL publik.

## Deploy gratis dengan GitHub Pages

Versi GitHub Pages sepenuhnya statis dan tidak menjalankan API Tanya AI:

1. Ubah repository menjadi publik.
2. Buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih Source **GitHub Actions**.
4. Jalankan workflow **Deploy GitHub Pages** atau push perubahan ke branch `main`.
5. URL situs akan berbentuk `https://hellonew1703-bot.github.io/komik-ipas-interaktif/`.
