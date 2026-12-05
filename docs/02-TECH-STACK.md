# 02 - Bahasa dan Teknologi

| Kebutuhan | Dipakai |
|---|---|
| Struktur | HTML (ditulis sebagai JSX/TSX) |
| Tampilan | CSS + Tailwind CSS v4 |
| Logika | TypeScript |
| Framework | React + Vite |
| Animasi scroll | GSAP + ScrollTrigger |
| Smooth scroll | Lenis |
| Ikon | react-icons |

Tidak perlu database atau backend. (Teknologi asli website referensi tidak bisa dipastikan dari video; ini pilihan yang cocok untuk menghasilkan efek serupa.)

## Instalasi
```bash
npm create vite@latest portofolio -- --template react-ts
cd portofolio
npm install
npm install tailwindcss @tailwindcss/vite gsap @gsap/react lenis react-icons
npm run dev
```
Jika installer Vite bertanya hal tambahan, pilih opsi bawaan.

## vite.config.ts
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```
Baris pertama `src/index.css`:
```css
@import "tailwindcss";
```
