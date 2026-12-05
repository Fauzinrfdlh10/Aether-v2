# 11 - Deploy (Vercel)
1. Buat repository di GitHub.
2. Di folder project:
```bash
git init
git add .
git commit -m "portofolio pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/portofolio.git
git push -u origin main
```
3. Buka vercel.com, masuk dengan GitHub, Add New Project, pilih repository.
4. Preset Vite, build `npm run build`, output `dist`, lalu Deploy.
