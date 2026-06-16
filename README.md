# Portfolio — Muhammad Naufal Hafizh

Website portofolio pribadi berbasis React + Vite. Data diambil dari profil karier kamu (tanpa data sensitif seperti NIK, nomor telepon, atau gaji).

## Jalankan di lokal

```bash
cd portfolio-naufal
npm install
npm run dev
```

Buka http://localhost:5173

## Build production

```bash
npm run build
npm run preview
```

## Hosting — **gratis, tidak perlu bayar**

Website ini statis (HTML/CSS/JS). Kamu **tidak perlu hosting berbayar**. Pilih salah satu:

### Opsi 1: Vercel (paling mudah)

1. Push project ke GitHub
2. Buka [vercel.com](https://vercel.com) → login dengan GitHub
3. **Add New Project** → pilih repo `portfolio-naufal`
4. Framework: **Vite** (otomatis terdeteksi)
5. Klik **Deploy**

Kamu dapat URL gratis seperti `portfolio-naufal.vercel.app`. Bisa custom domain nanti kalau punya.

### Opsi 2: Netlify

1. Push ke GitHub
2. [netlify.com](https://netlify.com) → **Add new site** → import dari GitHub
3. Build command: `npm run build`
4. Publish directory: `dist`

### Opsi 3: GitHub Pages

Tambahkan di `vite.config.ts`:

```ts
export default defineConfig({
  base: '/nama-repo-kamu/',
  // ...
})
```

Lalu deploy dengan GitHub Actions atau `npm run build` + upload folder `dist`.

---

## Edit konten

Semua data portofolio ada di:

```
src/data/portfolio.ts
```

Ubah teks, proyek, atau skill di file itu — tidak perlu sentuh komponen UI.

## Yang tidak disertakan (sengaja)

- NIK / nomor identitas
- Nomor telepon & emergency contact
- Ekspektasi gaji
- Token API Peruri
- Dokumen CV/Ijazah (upload manual ke `/public` kalau mau ditambahkan)

## Tambah foto profil

Foto ditempatkan di **section Hero** (paling atas, sebelah kanan teks intro) — ini standar portofolio profesional.

1. Download foto profil kamu (misalnya dari portal lamaran atau LinkedIn)
2. Simpan sebagai `public/photo.png` (atau `.jpg` — ubah path di `portfolio.ts`)
3. Refresh browser — foto akan tampil otomatis

Kalau foto belum ada, placeholder **NH** akan muncul sementara.

## Tambah download CV

1. Simpan PDF ke `public/cv.pdf`
2. Tambahkan link di section Hero:

```tsx
<a href="/cv.pdf" download className="...">
  Download CV
</a>
```
