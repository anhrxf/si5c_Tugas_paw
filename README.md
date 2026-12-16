# Katalog Streaming

Aplikasi katalog serial dengan backend Express/MongoDB dan frontend React/Vite. Frontend berada di folder terpisah untuk dapat dikelola dan dipublikasikan sebagai repository `2428240158-frontend`.

## Menjalankan backend

Persyaratan: Node.js, npm, dan MongoDB.

```powershell
npm install
if (!(Test-Path .env)) { Copy-Item .env.example .env }
```

Isi konfigurasi `.env` dengan nilai yang sesuai, terutama `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, dan `CORS_ORIGIN=http://localhost:5173`. Jangan commit `.env`.

Jalankan server dari root proyek:

```powershell
npm run dev
```

Backend berjalan secara default di `http://localhost:3000`. Data awal dapat dimasukkan dengan `npm run seed`.

## Menjalankan frontend

```powershell
Set-Location frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Frontend berjalan di `http://localhost:5173`. Vite meneruskan permintaan `/api` ke backend di `http://localhost:3000`; `VITE_API_URL` menggunakan `/api` secara default.

Perintah pemeriksaan frontend:

```powershell
npm run lint
npm run build
```

## Fitur utama

- React Router untuk `/tv-series`, `/studios`, `/profil`, `/login`, `/register`, dan halaman 404.
- Filter, sorting, dan pagination serial tersimpan di query URL.
- Axios menggunakan token JWT dari `localStorage` dan mengirimkannya sebagai Bearer token.
- Membaca katalog bersifat publik. Pembuatan/perubahan serial memerlukan role `user` atau `admin`; penghapusan serial dan seluruh perubahan studio memerlukan role `admin`.
- Profil dilindungi autentikasi. Penghapusan studio yang masih dipakai serial ditolak dengan status `409`.
