# Burgers Bangers

Website menu dan pemesanan burger online dengan tampilan responsif.

## Identitas
- Nama: [Siti Nurjanah]
- NIM: [241091700027]
- Nomor absensi: [22]
- Tema: Website Menu dan Pemesanan Makanan Online (Burgers Bangers)

## Deskripsi
Burgers Bangers merupakan website restoran burger yang menyajikan informasi menu, kategori, harga, detail produk, keranjang belanja, dan formulir pemesanan.

## Fitur
- Menampilkan menu dari file JSON menggunakan AJAX jQuery.
- Filter kategori dan pencarian menu.
- Detail produk.
- Keranjang: tambah, kurangi, dan hapus item.
- Form pemesanan dengan validasi nama, nomor WhatsApp, alamat, metode pesanan, dan pembayaran.
- Riwayat pesanan dapat dilihat dan dihapus.
- Penyimpanan keranjang dan riwayat pesanan menggunakan localStorage.
- Layout responsif untuk desktop, tablet, dan smartphone.

## Teknologi
HTML5, CSS3, JavaScript, DOM, jQuery 3.7.1, AJAX (`$.getJSON()`), JSON, dan localStorage.

## Struktur Folder
```text
burgers-bangers/
├── index.html
├── style.css
├── script.js
├── menu.json
├── assets/                 # Semua gambar lokal website menggunakan beberapa format termasuk (JPG,AVIF,webp,png )
│   ├── hero-burger.png
│   ├── bangers-classic.avif
│   ├── double-trouble.avif
│   ├── crispy-chicken.jpg
│   ├── bbq-smokehouse.jpg
|   ├── bbq-smokehouse(2).jpg
│   ├── cheese-volcano.jpg
│   ├── classic-fries.avif
│   ├── onion-rings.jpg
│   ├── iced-lemon-tea.jpg
│   └── classic-milkshake.jpg
└── README.md
```

## Cara Menjalankan
1. Ekstrak folder project.
2. Buka folder menggunakan Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server.
4. Alternatif: jalankan server lokal dari folder project, misalnya `python -m http.server 8000`, lalu buka `http://localhost:8000`.
5. Pastikan koneksi internet tersedia untuk CDN jQuery, Google Fonts, dan gambar menu.

Catatan: AJAX membaca `menu.json`, sehingga sebaiknya website dijalankan melalui Live Server atau server lokal, bukan dengan membuka file HTML langsung (`file://`).

## Publikasi
- Repository GitHub: [Isi tautan repository]
- Website: [Isi tautan GitHub Pages jika sudah dipublikasikan]
- Video tutorial: [https://youtu.be/CFqSxCLuciA]

## Dokumentasi
Berikut merupakan dokumentasi hasil implementasi website Burgers Bangers yang mencakup tampilan halaman utama, menu, fitur pemesanan, dan tampilan responsif.

### 1. Tampilan Halaman Utama

![Halaman Utama Desktop](dokumentasi/home-desktop.png)

### 2. Tampilan Smartphone

![Halaman Utama Smartphone](dokumentasi/home-mobile.png)

### 3. Tampilan Menu

![Daftar Menu](dokumentasi/menu.png)

### 4. Filter dan Pencarian Menu

![Filter dan Pencarian](dokumentasi/filter-search.png)

### 5. Detail Produk

![Detail Produk](dokumentasi/detail-produk.png)

### 6. Keranjang Belanja

![Keranjang Belanja](dokumentasi/keranjang.png)

### 7. Validasi Formulir Pemesanan

![Validasi Formulir](dokumentasi/validasi-form.png)

### 8. Pesanan Berhasil

![Pesanan Berhasil](dokumentasi/pesanan-berhasil.png)

### 9. Riwayat Pesanan

![Riwayat Pesanan](dokumentasi/riwayat-pesanan.png)


## Aset Gambar Lokal
Semua gambar visual disimpan di folder `assets/` dan dipanggil menggunakan path relatif. Website tidak lagi mengambil gambar menu dari URL gambar eksternal. Aset yang disertakan saat ini berupa ilustrasi jpg, avif, png lokal; jika ingin menggunakan foto produk asli, file foto dapat menggantikan jpg, avif, png, lokal dengan nama/path yang sama atau path pada `menu.json` dan `index.html` disesuaikan.


## Menu Tambahan
Kategori minuman mencakup Coca-Cola, jus jeruk, dan lemonade. Kategori Sides mencakup chicken nuggets, BBQ chicken wings, dan chili cheese fries. Seluruh ilustrasi menu disimpan secara lokal di folder `assets/`.
