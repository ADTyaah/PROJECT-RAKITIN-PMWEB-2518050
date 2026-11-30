# Rakitin - Sewa Alat

Website penyewaan alat (proyektor, speaker, alat kerja, dan lainnya) yang dibuat untuk tugas praktikum web.
Dibangun dengan HTML, CSS, dan JavaScript murni. Data disimpan di `localStorage` browser, tanpa backend.

## Fitur

- **Register dan login** dengan validasi input. Password disimpan sebagai hash SHA-256 + salt.
- **Proteksi dashboard**: halaman dashboard hanya bisa dibuka setelah login.
- **CRUD** (Create, Read, Update, Delete) pada dashboard:
  - Data Barang
  - Data Pesanan
  - Data Pengguna (khusus admin)
- Notifikasi toast, mode gelap, dan pencarian layanan di halaman utama.

## Cara Menjalankan

1. Clone atau unduh repository ini.
2. Buka `index.html` di browser (atau gunakan ekstensi Live Server di VS Code).
3. Daftar akun di halaman **Daftar**, lalu login.

Akun admin bawaan untuk demo:

| Username | Password |
|---|---|
| `admin` | `admin123` |

## Struktur File

| File | Keterangan |
|---|---|
| `index.html`, `landing.js` | Halaman utama dan interaksi DOM |
| `login.html`, `register.html` | Halaman login dan registrasi |
| `auth.js` | Logika register, login, logout, proteksi halaman, toast |
| `dashboard.html`, `dashboard.js` | Dashboard dan 3 fitur CRUD |
| `style.css` | Seluruh tampilan |

## Catatan

Akun dan data tersimpan di browser (`localStorage`), sehingga cocok untuk pembelajaran tetapi tidak aman untuk
aplikasi sungguhan. Untuk penggunaan nyata dibutuhkan server dan database.
