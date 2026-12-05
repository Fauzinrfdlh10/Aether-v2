# 09 - Prompt Berurutan
Jalankan satu per satu. Lampirkan screenshot dari video referensi pada prompt 3-8 agar hasil lebih mirip.

### 1. Persiapan
```
Baca CLAUDE.md dan semua file di docs/. Jangan menulis kode dulu. Rangkum rencana kerjamu dan sebutkan data di 08-KONTEN.md yang masih kosong.
```
### 2. Fondasi
```
Siapkan fondasi: vite.config.ts (docs/02), tema dan font (docs/03), struktur folder (docs/04), dan src/data/content.ts bertipe lengkap berisi data dari docs/08. Hapus contoh bawaan Vite. Jalankan npm run build.
```
### 3. Latar bergerak
```
Buat ScrollBackground.tsx dan useSmoothScroll.ts persis dari docs/06. Hitung file di public/frames dan sesuaikan TOTAL. Pasang di App.tsx dengan konten dummy setinggi 600vh untuk uji. Tambahkan overlay vignette merah gelap agar teks terbaca.
```
### 4. Navbar, dock, kursor
```
Buat Navbar.tsx, Dock.tsx, dan Cursor.tsx sesuai docs/03 dan 06. Menu aktif mengikuti section yang terlihat. Di HP navbar menjadi tombol menu.
```
### 5. Hero
```
Buat Hero.tsx dan IdCard.tsx sesuai section 1 di docs/05: tata letak kiri-kanan, tengah dikosongkan untuk wajah, kartu ID berayun dengan tali merah, teks melingkar berputar, nama raksasa samar di belakang.
```
### 6. Kartu informasi
```
Buat SectionTitle.tsx, Card.tsx, lalu section Services, Philosophy, Projects, Leadership, Awards sesuai docs/05.
```
### 7. Sisa section
```
Buat Skills, Experience, Gallery, Contact, Footer sesuai docs/05, ditambah ruang kosong 100vh di akhir.
```
### 8. Animasi
```
Tambahkan semua animasi di docs/06 memakai useGSAP dari @gsap/react dan ScrollTrigger. Pastikan tidak patah-patah dan menghormati prefers-reduced-motion.
```
### 9. Samakan dengan referensi
```
Ini screenshot referensi dan screenshot hasil saya. Daftar perbedaan jarak, ukuran font, warna, transparansi kartu, dan posisi, lalu perbaiki satu per satu.
```
### 10. Pemeriksaan akhir
```
Periksa proyek memakai docs/10-CHECKLIST-QA.md. Laporkan tiap poin lulus/gagal, lalu perbaiki yang gagal.
```
### Jika ada error
```
Muncul error berikut: [tempel error]. Cari penyebabnya, perbaiki tanpa mengubah desain, lalu jalankan npm run build.
```
