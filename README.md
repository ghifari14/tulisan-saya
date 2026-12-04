# Website Karya Tulis

Website statis (HTML + CSS + JavaScript) untuk menerbitkan puisi, cerpen, esai, dan tulisan lainnya.
Tidak perlu instal apa pun.

## Membuka di VS Code

1. Ekstrak folder ini, lalu di VS Code pilih **File → Open Folder…** dan pilih folder `situs-tulisan`.
2. Pasang ekstensi **Live Server** (oleh Ritwick Dey) lewat panel Extensions (Ctrl+Shift+X).
3. Klik kanan `index.html` → **Open with Live Server**. Situs terbuka di browser dan otomatis
   dimuat ulang setiap kali Anda menyimpan perubahan.

(Tanpa Live Server pun bisa: cukup klik dua kali `index.html`.)

## Struktur folder

```
index.html        Beranda (menampilkan 5 karya terbaru)
karya.html        Semua karya, dengan pencarian dan filter jenis
tentang.html      Profil penulis dan kontak
css/style.css     Warna, font, dan tata letak
js/karya.js       DAFTAR semua karya (edit file ini saat menambah karya)
js/main.js        Nama situs/tagline dan logika tampilan
karya/            Satu file HTML per karya
karya/_template.html   Cetakan untuk karya baru
```

## Menambah karya baru

1. Salin `karya/_template.html` menjadi file baru, misalnya `karya/senja-di-pelabuhan.html`.
2. Ganti judul, jenis, tanggal, dan isi tulisan. Satu paragraf = satu `<p>...</p>`.
   Untuk puisi, bungkus bait dengan `<div class="puisi">` seperti di `karya/contoh-puisi.html`.
3. Buka `js/karya.js` dan tambahkan blok baru di bagian paling atas daftar:

```js
{
  judul: "Senja di Pelabuhan",
  jenis: "Puisi",
  tanggal: "2026-12-04",
  ringkasan: "Satu atau dua kalimat pengantar.",
  file: "karya/senja-di-pelabuhan.html"
},
```

Karya otomatis muncul di Beranda dan halaman Karya.

## Yang perlu Anda ganti lebih dulu

- `js/main.js`: `nama` dan `tagline` di bagian atas.
- `tentang.html`: perkenalan diri dan tautan kontak.
- Hapus dua karya contoh (`karya/contoh-*.html`) dan entri-nya di `js/karya.js`.
- Warna dan font: ubah variabel di bagian atas `css/style.css`.

## Menerbitkan ke internet (gratis)

Pilih salah satu. Semuanya cocok untuk situs statis:

- **Netlify Drop** (paling mudah): buka app.netlify.com/drop, lalu seret folder `situs-tulisan` ke halaman itu.
- **GitHub Pages**: unggah folder ke repositori GitHub, lalu aktifkan Pages di Settings → Pages.
- **Cloudflare Pages**: hubungkan repositori GitHub atau unggah langsung.

Anda bisa memakai domain sendiri (misalnya namaanda.com) dengan menghubungkannya di pengaturan layanan di atas.
