# 03 - Design System
Warna dan font di bawah adalah perkiraan dari video; sesuaikan bila perlu.

## Warna (taruh di src/index.css setelah import)
```css
@theme {
  --color-bg: #120203;
  --color-bg-red: #6e0006;
  --color-accent: #e10b2c;
  --color-card: rgb(28 8 9 / 0.68);
  --color-line: rgb(255 255 255 / 0.07);
  --color-text: #ffffff;
  --color-muted: #b9a5a6;
  --font-display: "Bebas Neue", sans-serif;
  --font-script: "Caveat", cursive;
  --font-body: "Outfit", sans-serif;
}
body { background: var(--color-bg); color: var(--color-text); font-family: var(--font-body); }
```
Latar: `radial-gradient(ellipse at 50% 45%, #8a0309 0%, #4a0105 45%, #120203 100%)`

## Font (di <head> index.html)
```html
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Caveat:wght@600&family=Outfit:wght@300;400;600;700&display=swap" rel="stylesheet">
```

## Tipografi
- Nama hero: display, putih, clamp(3.5rem, 7vw, 7rem), line-height 0.9, dua baris.
- "Hello, I'm": script, miring sedikit, menempel di atas nama.
- Judul section: uppercase, 12px, bold, letter-spacing 0.15em, diawali kotak merah 6px.
- Judul kartu: uppercase 13px bold. Isi: 12-14px muted.

## Komponen
- Kartu: bg card, backdrop-filter blur(10px), border 1px line, radius 10px, padding 20px. Hover: naik 6px, border merah tipis.
- Tombol: kapsul kotak gelap, uppercase 11px, ikon panah. Hover merah.
- Navbar: kapsul, fixed top 16px, tengah; kiri "NAMA · PROFESI", kanan menu; item aktif pil merah.
- Dock: fixed bottom 20px, tengah; 5 tombol ikon (email, Instagram, GitHub, LinkedIn, CV) dengan tooltip.
- Lebar konten: max-width 1100px, tengah. Jarak antar section 120px.
