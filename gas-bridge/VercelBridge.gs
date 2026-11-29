/**
 * ============================================================
 * SOBAT LBH PAKAR — Bridge API untuk Vercel (VercelBridge.gs)
 * ============================================================
 * Tambahkan file ini sebagai file skrip baru (+ -> Skrip) di proyek
 * Google Apps Script yang sudah berjalan.
 * TIDAK perlu mengubah Kode.gs, Index.html, Stylesheet.html, atau JavaScript.html.
 *
 * Setelah menambahkan file ini:
 * Klik Terapkan -> Kelola deployment -> Edit (ikon pensil) -> Versi baru -> Terapkan.
 */
function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var body = JSON.parse(raw);

    // Permintaan tema awal saat halaman Vercel dibuka
    if (body.aksi === '__boot__') {
      var tema = TEMA_BAWAAN;
      try { tema = temaTerbit_(); } catch (err) { tema = TEMA_BAWAAN; }
      return ContentService
        .createTextOutput(JSON.stringify({
          success: true,
          data: {
            tema: tema,
            appName: (tema.identitas && tema.identitas.namaApp) || APP_NAME
          },
          message: 'OK',
          code: ''
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // Teruskan langsung ke fungsi api(token, aksi, data) di Kode.gs tanpa perubahan
    var hasil = api(body.token || null, body.aksi, body.data || {});
    return ContentService
      .createTextOutput(JSON.stringify(hasil))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        data: null,
        message: (err && err.message) ? err.message : String(err),
        code: 'ERR'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
