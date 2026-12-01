CARA PAKAI
1. Salin isi folder ini ke folder modul-8 kamu (timpa file yang sama):
   .env.example
   prisma/schema.prisma
   src/actions/auth.ts
   src/app/register/page.tsx
   src/app/dashboard/page.tsx
   src/app/dashboard/profile/page.tsx   (file baru)
2. Di terminal folder modul-8:  npx prisma db push
3. npm run dev, lalu uji: register (isi NIM), login, /dashboard/profile
4. Dari root repo:
   git add .
   git commit -m "feat(modul-8): menambahkan kolom nim mysql, halaman profil terproteksi, dan env example"
   git push -u origin pertemuan-8
proxy.ts TIDAK perlu diubah.
