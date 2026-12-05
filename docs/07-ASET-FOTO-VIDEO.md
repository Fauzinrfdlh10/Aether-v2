# 07 - Aset Foto dan Video (penentu kemiripan)

## Cara terbaik: rekam sendiri
Kemeja/jas hitam, kacamata hitam, latar merah polos, lampu dari samping, kamera diam, landscape 1920x1080. Rekam 8 detik: diam menghadap depan > menoleh perlahan ke samping > kembali sambil mendekat dan memegang kacamata.

## Alternatif: AI (pakai foto Anda sendiri sebagai referensi)
**Prompt foto hero:**
> Cinematic studio portrait of the person in the reference photo, keep face identical, black shirt and black blazer, dark sunglasses, centered, chest-up, facing camera, deep crimson red seamless background, dramatic side rim light, dark vignette, empty space left and right, 16:9, photorealistic

**Prompt video (image-to-video dari foto hero):**
> Locked camera. The man holds still facing camera, slowly turns his head to profile, turns back, the camera pushes in gently as he raises his hand and touches his sunglasses. Same red background and lighting, smooth, no cuts, 8 seconds

**Prompt foto kartu ID:**
> Same person, no sunglasses, black shirt, vertical 3:4 portrait, red background, soft studio light

Gambar proyek: pakai screenshot asli proyek Anda. Galeri: foto kegiatan asli.

## Ubah video jadi frame
Taruh video sebagai `pose.mp4` di root project:
```bash
mkdir -p public/frames
ffmpeg -i pose.mp4 -vf "fps=15,scale=1600:-2" -c:v libwebp -quality 70 public/frames/frame_%04d.webp
```
Video 8 detik menghasilkan sekitar 120 frame. Hitung file, lalu samakan nilai `TOTAL` di ScrollBackground.tsx.
