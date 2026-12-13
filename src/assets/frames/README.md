# Screenshot asli aplikasi

Taruh screenshot asli di folder ini. File akan otomatis dipakai oleh website
dan menggantikan mock HTML yang sekarang. Kalau file belum ada, website tetap
menampilkan mock lama sebagai fallback.

Format yang didukung: **PNG, JPG/JPEG, WebP, AVIF**.
Rasio yang disarankan: **9 : 19.3** (contoh 1080 × 2316 px).
Nama file harus sama persis (huruf kecil semua), hanya ekstensinya yang bebas.

## Beranda

| File                  | Posisi                                                         |
| --------------------- | -------------------------------------------------------------- |
| `beranda/frame-1.png` | Hero, HP kanan (board / kanban)                                |
| `beranda/frame-2.png` | Hero, HP kiri (beranda aplikasi)                               |
| `beranda/frame-3.png` | Section "Berawal dari satu masalah sederhana" (HP di blob)     |
| `beranda/frame-4.png` | CTA paling bawah ("Siap membuat kerja tim lebih rapi?")        |

`beranda/frame-4.png` juga otomatis dipakai di bagian CTA page **Panduan**.

## Fitur

| File                | Posisi                                                     |
| ------------------- | ---------------------------------------------------------- |
| `fitur/frame-1.png` | Section "Empat tingkat yang tidak tumpang tindih" (board)  |
| `fitur/frame-2.png` | Section "Diskusi dan bukti kerja menempel di task-nya"     |
| `fitur/frame-3.png` | Section "Chat dan polling yang tidak tenggelam"            |
| `fitur/frame-4.png` | Section "Semua tugas, dari ide sampai siap" (beranda app)  |

Section Fitur yang memakai panel HTML (validasi, notifikasi, laporan,
personaliasi) tetap memakai mock dan tidak perlu gambar.

## Tips

- Screenshot tanpa bingkai HP, tanpa background — cukup isi layarnya.
- Kalau screenshot sudah punya status bar sendiri, biarkan saja; frame HP akan
  menampilkannya.
- Setelah menambah atau mengganti gambar saat `npm run dev` berjalan, halaman
  akan otomatis reload. Untuk deploy, jalankan `npm run build` lagi.
