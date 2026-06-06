# 🛍️ MarketplaceApp - Redux & API Integration

MarketplaceApp adalah aplikasi _e-commerce_ berskala _intermediate_ yang mengonsumsi REST API eksternal dan menggunakan arsitektur Global State Management. Aplikasi ini menyimulasikan siklus penuh sebuah _marketplace_ mulai dari memuat daftar produk, manajemen keranjang, hingga proses _checkout_.

## 🚀 Fitur Utama

- **Konsumsi REST API:** Menarik data produk secara asinkron dari _FakeStoreAPI_ menggunakan Axios, lengkap dengan status _loading_ dan penanganan _error_.
- **Global State Management:** Menggunakan Redux Toolkit (RTK) untuk memastikan data produk, status keranjang, dan riwayat pesanan tersinkronisasi di semua layar tanpa _prop-drilling_.
- **Dynamic Routing:** Halaman detail produk yang dirender secara dinamis berdasarkan parameter `[id]` dari URL.
- **Manajemen Keranjang (Cart):** Fitur penambahan barang, pengurangan kuantitas, penghapusan _item_, dan kalkulasi total harga secara otomatis.
- **Checkout & Riwayat Pesanan (Order History):** Memindahkan data keranjang yang sukses dibayar ke dalam daftar riwayat pesanan (sebagai fondasi awal _database_ transaksi).

## 🛠️ Teknologi yang Digunakan

- **Framework:** React Native / Expo
- **Bahasa:** TypeScript (`.tsx`)
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **HTTP Client:** Axios
- **Routing:** Expo Router (Stack & Bottom Tabs)

## 📂 Struktur Folder Utama

- `/app`: Berisi aturan _routing_ UI, navigasi _Bottom Tabs_ `(tabs)`, dan rute dinamis `detail/[id].tsx`.
- `/src/store`: Pusat konfigurasi Redux Store.
- `/src/features`: Pemisahan logika _business/state_ (_Slice_) seperti `productSlice`, `cartSlice`, dan `orderSlice`.

## 📦 Cara Instalasi dan Menjalankan Proyek

1. **Clone repositori ini:**
   ```bash
   git clone [https://github.com/username-kamu/MarketplaceApp.git](https://github.com/username-kamu/MarketplaceApp.git)
   cd MarketplaceApp
   ```
