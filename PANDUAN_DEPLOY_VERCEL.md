# Panduan Deploy SOBAT LBH PAKAR ke GitHub & Vercel (Versi 2 — Anti Gagal)

Versi 2 ini memperbaiki kendala `GAS_API_URL belum diatur` dengan menambahkan file **`config/gas.js`** serta deteksi otomatis variabel lingkungan Vercel (`GAS_API_URL`, `NEXT_PUBLIC_GAS_API_URL`, `GAS_URL`, `APPS_SCRIPT_URL`).

## Langkah Cepat (3 Menit Langsung Jalan)

### 1. Pastikan `VercelBridge.gs` Sudah Ada di Google Apps Script
- Buka proyek Apps Script **SOBAT LBH PAKAR** Anda (jangan ubah `Kode.gs`, `Index.html`, `Stylesheet.html`, `JavaScript.html`).
- Pastikan ada file `VercelBridge.gs` (isinya ada di `gas-bridge/VercelBridge.gs`).
- Klik **Terapkan → Kelola deployment → Edit (ikon pensil) → Versi baru → Terapkan**.
- Salin URL Web App yang berakhiran `/exec`.

### 2. Tempel URL `/exec` di `config/gas.js` (Paling Mudah!)
Buka file **`config/gas.js`** (bisa pakai Notepad atau langsung edit di GitHub), lalu tempel URL `/exec` Anda:
```js
export const FALLBACK_GAS_URL = 'https://script.google.com/macros/s/ISI_ID_ANDA/exec';
```
Simpan file. *(Anda tetap bisa mengatur `GAS_API_URL` di Environment Variables Vercel jika ingin URL lebih rahasia — sistem akan memprioritaskan Environment Variables Vercel lebih dulu, baru memakai `config/gas.js` sebagai cadangan).*

### 3. Upload ke GitHub & Deploy di Vercel
- Upload seluruh folder & file hasil ekstrak ZIP ini ke repositori GitHub Anda (pastikan folder `app/`, `config/`, `lib/`, `public/` utuh, tidak flat di root).
- Vercel akan otomatis melakukan build & deploy.

### 4. Cek Status Koneksi
Buka alamat berikut di browser:
`https://NAMA-DOMAIN-ANDA.vercel.app/api/gas?test=1`

Pastikan muncul:
```json
{
  "status": "ok",
  "configured": true,
  "bridgeTest": "OK (Terhubung ke Apps Script)"
}
```
Jika sudah `OK`, buka halaman utama Vercel Anda dan aplikasi siap digunakan!
