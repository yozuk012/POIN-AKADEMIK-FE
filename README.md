Berikut adalah draf final `README.md` siap pakai untuk repositori `POIN-AKADEMIK-FE` yang telah dilengkapi kredensial akun demo dan akses cepat sesuai tampilan halaman login pratinjau:

```markdown
# Poin Akademik Frontend — STIKOM Banyuwangi

Antarmuka pengguna (*frontend*) untuk **Sistem Manajemen Poin Kegiatan Mahasiswa STIKOM Banyuwangi**, yang dibangun menggunakan **Next.js** dan **Tailwind CSS**. Aplikasi ini dirancang untuk mendigitalisasi proses pencatatan, pengajuan, pemantauan progres, hingga validasi poin aktivitas akademik maupun non-akademik mahasiswa.

**Live Demo:** [poin-akademik.demo.achmadaldino.my.id/auth](https://poin-akademik.demo.achmadaldino.my.id/auth)

---

## Status Sistem & Catatan Demo

> **Pemberitahuan Kepemilikan:** Sistem produksi utama telah diserahkan sepenuhnya dan dikelola secara resmi oleh pihak institusi kampus STIKOM Banyuwangi (termasuk pengelolaan layanan *backend* dan *database* oleh tim pengelola terkait).
> 
> Untuk kebutuhan pratinjau portofolio pada repositori dan tautan *live demo* ini, koneksi ke *backend* produksi telah diputus dan seluruh alur antarmuka berjalan menggunakan **data simulasi/fiktif (*dummy data*)**—perubahan data yang dilakukan selama sesi pratinjau tidak akan disimpan secara permanen.

---

## Akses Akun Demo (Pratinjau)

Pengunjung dapat menjelajahi kedua panel secara langsung melalui tombol akses cepat (**Coba sebagai Admin** / **Coba sebagai Mahasiswa**) atau masuk menggunakan kredensial simulasi berikut:

| Peran (*Role*) | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@gmail.com` | `demo123` |
| **Mahasiswa** | `demo@gmail.com` | `demo123` |

---

## Fitur Utama

- **Dashboard Pemantauan Mahasiswa:** Menampilkan akumulasi poin akademik dan non-akademik secara terstruktur beserta indikator pemenuhan syarat kelulusan.
- **Pengajuan Poin Aktivitas:** Formulir pengajuan kegiatan beserta unggah bukti pendukung untuk diverifikasi oleh pihak pengelola.
- **Panel Validasi & Rekapitulasi Pengelola:** Antarmuka peninjauan pengajuan poin mahasiswa, grafik statistik keaktifan per angkatan, serta rekapitulasi persentase jenis kegiatan.
- **Autentikasi & Manajemen Peran:** Pemisahan hak akses tampilan antara mahasiswa dan pihak pengelola/admin.

---

## Tech Stack

- **Framework:** Next.js
- **Styling & UI Components:** Tailwind CSS, DaisyUI
- **Visualisasi Data:** Chart / Grafik Statistik Interaktif
- **Deployment:** Vercel

---

## Menjalankan Secara Lokal

1. **Clone repositori ini:**
   ```bash
   git clone [https://github.com/yozuk012/POIN-AKADEMIK-FE.git](https://github.com/yozuk012/POIN-AKADEMIK-FE.git)
   cd POIN-AKADEMIK-FE

```

2. **Install dependencies:**
```bash
npm install

```


3. **Jalankan server pengembangan:**
```bash
npm run dev

```


Akses aplikasi melalui [http://localhost:3000](http://localhost:3000).

