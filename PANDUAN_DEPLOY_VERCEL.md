# Panduan Deploy SOBAT LBH PAKAR ke GitHub & Vercel

Paket ini menghubungkan aplikasi **SOBAT LBH PAKAR** yang sudah berjalan di Google Apps Script ke frontend **Next.js di Vercel** tanpa mengubah `Kode.gs`, `Index.html`, `Stylesheet.html`, maupun `JavaScript.html` Anda.

## Arsitektur
- **Backend & Database:** Google Apps Script (`Kode.gs` + `VercelBridge.gs`) + Google Sheets + Google Drive + Gmail.
- **API Proxy Aman:** `app/api/gas/route.js` di Vercel menyembunyikan URL `/exec` di Environment Variable `GAS_API_URL` dan mengatasi CORS/redirect 302 Google.
- **Frontend SPA:** `public/sobat-styles.css` & `public/sobat-app.js` mempertahankan 100% tampilan, fitur, RBAC, obrolan, dan editor tema asli — tanpa banner peringatan Google Apps Script, dan siap dipasang sebagai PWA di HP.

---

## Tahap 1 — Tambah Bridge di Google Apps Script (Tanpa Mengubah Kode Lama)

1. Buka proyek Google Apps Script **SOBAT LBH PAKAR** Anda yang sudah berjalan.
2. **Jangan ubah** `Kode.gs`, `Index.html`, `Stylesheet.html`, atau `JavaScript.html`.
3. Klik tombol **+** di sebelah kiri menu *Files* → pilih **Skrip** → beri nama `VercelBridge`.
4. Salin seluruh isi file `gas-bridge/VercelBridge.gs` dari paket ZIP ini, lalu tempel ke file `VercelBridge.gs` di Apps Script dan tekan **Ctrl+S** (Simpan).
5. Klik **Terapkan (Deploy)** → **Kelola deployment (Manage deployments)** → klik ikon **pensil (Edit)** pada deployment Aplikasi web Anda yang aktif.
6. Pada pilihan **Versi**, pilih **Versi baru (New version)** → pastikan *Jalankan sebagai* = **Saya** dan *Yang memiliki akses* = **Siapa saja** → klik **Terapkan (Deploy)**.
7. Salin URL Web App yang berakhiran `/exec`.

---

## Tahap 2 — Upload Proyek ke GitHub (Struktur Folder Harus Utuh!)

Ekstrak `sobat-lbh-pakar-vercel.zip` terlebih dahulu. Pastikan saat membuka hasil ekstrak, Anda melihat susunan folder seperti ini:

```text
app/
  api/gas/route.js
  layout.js
  page.js
  SobatApp.jsx
lib/
  defaultTheme.js
public/
  logo.png
  manifest.json
  sobat-app.js
  sobat-styles.css
gas-bridge/
  VercelBridge.gs
.env.example
.gitignore
next.config.mjs
package.json
PANDUAN_DEPLOY_VERCEL.md
```

### Cara A (Disarankan — via CMD / Terminal agar folder tidak pernah berantakan)
1. Buat repositori baru di GitHub (misalnya `sobat-lbh-pakar`), kosongkan (jangan centang README).
2. Buka **Command Prompt (CMD)** atau PowerShell, masuk ke folder hasil ekstrak:
   ```bash
   cd C:\lokasi\sobat-lbh-pakar-vercel
   git init
   git add .
   git commit -m "Initial deploy SOBAT LBH PAKAR to Vercel"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/sobat-lbh-pakar.git
   git push -u origin main
   ```

### Cara B (Via Browser GitHub)
1. Buat repositori baru di GitHub → klik **uploading an existing file**.
2. Buka folder hasil ekstrak di Windows Explorer, **pilih semua folder dan file sekaligus** (`app`, `lib`, `public`, `gas-bridge`, `package.json`, `next.config.mjs`, `.gitignore`, `.env.example`), lalu **drag-and-drop bersamaan** ke kotak upload GitHub (jangan upload satu per satu ke root agar folder `app/` dan `public/` tidak flat).
3. Pastikan di daftar upload GitHub muncul path seperti `app/page.js`, `app/api/gas/route.js`, `public/sobat-app.js` → klik **Commit changes**.

---

## Tahap 3 — Deploy di Vercel

1. Buka [https://vercel.com](https://vercel.com) → login dengan akun GitHub Anda.
2. Klik **Add New...** → **Project** → pilih repositori `sobat-lbh-pakar` → klik **Import**.
3. Pastikan **Framework Preset** otomatis terdeteksi sebagai **Next.js**.
4. Buka bagian **Environment Variables**, tambahkan 1 variabel berikut:
   - **Key:** `GAS_API_URL` *(jangan pakai `NEXT_PUBLIC_`)*
   - **Value:** Tempel URL `/exec` Google Apps Script Anda dari Tahap 1.
5. Klik **Deploy** dan tunggu proses build selesai (~1 menit).

---

## Tahap 4 — Verifikasi & Uji Coba

1. Buka `https://nama-proyek-anda.vercel.app/api/gas` di browser. Pastikan muncul:
   ```json
   {"status":"ok","app":"SOBAT LBH PAKAR API Proxy","configured":true}
   ```
2. Buka `https://nama-proyek-anda.vercel.app`. Aplikasi **SOBAT LBH PAKAR** akan tampil penuh dengan tema dari Google Sheets.
3. Uji alur login (Super Admin / Admin / Lawyer / Warga), obrolan, dan unggah gambar.
4. Di HP (Chrome Android / Safari iOS), pilih **Tambahkan ke Layar Utama (Add to Home Screen)** agar aplikasi tampil seperti aplikasi native tanpa bilah alamat browser.

## Catatan Teknis
- **Batas ukuran unggahan di Vercel gratis (Hobby):** Serverless Function Vercel memiliki batas body request **4,5 MB**. Foto/gambar otomatis dikompresi oleh aplikasi (< 300 KB) sehingga aman; untuk dokumen PDF/DOCX yang diunggah lewat fitur obrolan di Vercel, disarankan ukuran berkas maksimal **3 MB** (karena encoding base64 menambah ~33% ukuran).
- **Jika mengubah `Kode.gs` atau `VercelBridge.gs` di kemudian hari:** Wajib buat **Versi baru** di menu *Kelola deployment* Apps Script agar perubahan langsung aktif di Vercel tanpa perlu deploy ulang Vercel.
