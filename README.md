# Portfolio Nur Legia Erifadina

Website portofolio statis (HTML, CSS, JavaScript biasa). Tidak perlu install apa pun.

## Struktur folder

```
portfolio-nur-legia/
├── index.html                  Isi halaman (teks, proyek, organisasi, kontak)
├── README.md
└── assets/
    ├── css/
    │   └── style.css           Semua tampilan: warna, layout, animasi
    ├── js/
    │   └── main.js             Interaksi: menu pill, ganti foto, animasi saat scroll
    └── images/                 Format WebP
        ├── profile/            Foto diri (hero dan About)
        ├── projects/           Gambar tiap proyek
        └── organizations/
            ├── himit/
            ├── forkamp/
            └── turun-tangan/
```

## Menjalankan di komputer

Cara paling cepat: buka `index.html` dengan klik dua kali.

Atau lewat server lokal (hasilnya sama dengan saat online):

```
python -m http.server 8000
```

lalu buka http://localhost:8000

## Yang sering diubah

| Ingin mengubah | Edit di |
| --- | --- |
| Teks, proyek, link | `index.html` |
| Warna | bagian `:root` di paling atas `assets/css/style.css` |
| Foto atau gambar proyek | ganti file di subfolder `assets/images/` (nama file sama) |
| Menambah proyek | salin satu blok `<article class="card rv">` di bagian Projects |

## Ukuran gambar

- Foto organisasi selalu tampil utuh (tidak dipotong). Bingkai Turun Tangan mengikuti bentuk fotonya. Galeri HIMIT berbentuk kotak (1:1) dan Forkamp 4:5, jadi foto dengan bentuk lain diberi ruang kosong di tepinya.
- Gambar proyek paling pas dengan rasio 2:1 (SalesFlow sekitar 2,4:1). Rasio lain tetap utuh, dengan tepi putih.

## Deploy

Karena situsnya statis, semua cara di bawah gratis.

### Cara 1: Netlify Drop (paling mudah, tanpa akun GitHub)
1. Buka https://app.netlify.com/drop dan daftar atau login.
2. Seret seluruh folder `portfolio-nur-legia` ke halaman itu.
3. Link `.netlify.app` langsung jadi. Nama situs bisa diubah di Site settings.

### Cara 2: GitHub Pages
1. Buat repository baru di GitHub, misalnya `portfolio`.
2. Upload semua isi folder ini (`index.html`, `assets`, `README.md`) ke repository.
3. Buka Settings > Pages, pilih Source: `Deploy from a branch`, branch `main`, folder `/ (root)`, lalu Save.
4. Tunggu 1-2 menit. Alamatnya: `https://erifadina3.github.io/portfolio/`.
   Kalau repository diberi nama `erifadina3.github.io`, alamatnya jadi `https://erifadina3.github.io/`.

### Cara 3: Vercel atau Cloudflare Pages
Hubungkan repository GitHub, pilih framework `Other` atau `None`, kosongkan build command, dan isi output directory dengan `.`

## Domain sendiri (opsional)
Beli domain di registrar mana pun, lalu hubungkan lewat pengaturan Custom domain di Netlify, GitHub Pages, atau Vercel. Ketiganya memberi petunjuk DNS dan sertifikat HTTPS otomatis.

## Formulir kontak

Situs statis tidak bisa mengirim email sendiri. Formulir di bagian Contact bekerja dengan cara membuka aplikasi email pengunjung, dengan nama, email, dan pesan yang sudah terisi. Pengunjung tinggal menekan kirim.

Kalau ingin pesan masuk langsung ke emailmu tanpa membuka aplikasi email, pakai layanan formulir gratis:
- **Netlify Forms** (kalau deploy di Netlify): tambahkan `data-netlify="true"` dan `name="contact"` pada tag `<form>`, lalu hapus fungsi `initContactForm` di `assets/js/main.js`.
- **Formspree** atau **Web3Forms**: daftar, ambil alamat endpoint, lalu pasang sebagai `action` pada `<form>` dengan `method="POST"`.

## Ikon dan logo

Semua ikon ada di bagian `Icon sprite` paling bawah `index.html`. Logo brand berasal dari Simple Icons (lisensi CC0), sedangkan LinkedIn dan ikon umum dari Font Awesome Free (CC BY 4.0).

Dua logo belum resmi karena tidak tersedia di paket ikon: **Apidog** (sementara memakai ikon colokan) dan **Canva** (link Presentation memakai ikon layar). Untuk menggantinya, ganti isi `<symbol id="i-plug">` atau `<symbol id="i-display">` dengan path SVG logo resminya.

## Setelah online
- Buka di HP dan laptop, lalu klik semua link untuk memastikan tidak ada yang rusak.
- Pastikan folder Google Drive TB Finder diatur ke "Anyone with the link".
- Cantumkan link situs di CV, LinkedIn, dan GitHub.
