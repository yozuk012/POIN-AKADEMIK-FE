# Poin Akademik Frontend

Frontend aplikasi Sistem Poin Akademik Mahasiswa  
Dibangun menggunakan **Next.js** dan **Tailwind CSS**.

## Mode Tampilan

Aplikasi ini berjalan sebagai **demo frontend publik tanpa koneksi backend**. Pengunjung dapat membuka panel admin maupun mahasiswa tanpa login melalui tombol **Coba sebagai Admin** dan **Coba sebagai Mahasiswa** di `/auth`, atau berpindah panel melalui navbar.

| Panel | Email demo | Password |
| --- | --- | --- |
| Admin | `admin@gmail.com` | `demo123` |
| Mahasiswa | `demo@gmail.com` | `demo123` |

Alamat `/admin` dan `/mahasiswa` mengarah ke dashboard masing-masing. Semua halaman kedua panel dapat diakses langsung tanpa sesi login. Pilihan peran di browser hanya digunakan untuk demo, bukan otorisasi produksi.

Data dummy terpusat di `src/data/demoData.js`, berisi 12 mahasiswa, 12 master poin, dan 30 klaim dengan variasi status. Dashboard, grafik, biodata, daftar klaim, dan pencapaian memakai data yang saling terhubung. Total poin dihitung hanya dari klaim yang disetujui. Panel mahasiswa menggunakan Aditya Pratama sebagai profil demo dan hanya menampilkan klaim miliknya.

Data seluruhnya fiktif. CRUD, impor, ekspor, pengajuan klaim, dan perubahan status belum tersedia; berkas bukti dan CV juga belum disertakan. Tidak ada perubahan yang disimpan atau dikirim ke server. Untuk penggunaan produksi, tambahkan autentikasi dan pemeriksaan hak akses di backend.

## Getting Started

Jalankan development server:

```bash
npm run dev
```

Build produksi:

```bash
npm run build
```

Pemeriksaan data dan akses demo (Node.js 22.7+):

```bash
node --test tests/demo.test.mjs
```
