'use strict';
(function () {
if (window.__SLBH_RUNNING__) return;
window.__SLBH_RUNNING__ = true;
/* =====================================================================
   SOBAT LBH PAKAR — Frontend SPA
   Navigasi 100% sisi klien (0 ms). Data: stale-while-revalidate (localStorage),
   optimistic UI untuk chat/status/notifikasi/ketersediaan, sinkron di latar belakang.
   ===================================================================== */
const BOOT = window.__BOOT__ || {};
const LOGO = 'data:image/png;base64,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';
const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
const STATUS = ['Baru', 'Ditugaskan', 'Sedang Ditangani', 'Selesai', 'Ditutup'];
const SLUG = { 'Baru': 'baru', 'Ditugaskan': 'tugas', 'Sedang Ditangani': 'proses', 'Selesai': 'selesai', 'Ditutup': 'tutup' };
const MEM = {};
const LS = {
  g(k) { try { return localStorage.getItem(k); } catch (e) { return MEM[k] || null; } },
  s(k, v) { try { localStorage.setItem(k, v); } catch (e) { MEM[k] = v; } },
  d(k) { try { localStorage.removeItem(k); } catch (e) { delete MEM[k]; } }
};
const S = {
  token: '', user: null, tema: BOOT.tema, kategori: [], pengacara: [], artikel: [], templates: [], banner: [], notifikasi: [], kasus: [], ulasan: [],
  detail: {}, loaded: false, mode: 'auth', route: '', params: {}, stack: [], ui: { kf: { q: '', status: '', kat: '', n: 20 }, ar: { q: '', kat: '' }, dk: { q: '' } },
  bannerAll: null, penggunaAll: null, adminAll: null, temaEd: null
};
const ACT = {}, IN = {}, FORM = {}, R = {};
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (n, c) => '<i class="bi bi-' + n + (c ? ' ' + c : '') + '" aria-hidden="true"></i>';
const pad = n => (n < 10 ? '0' : '') + n;
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
function tgl(iso) { if (!iso) return ''; const d = new Date(iso); if (isNaN(d)) return String(iso).substring(0, 10); return d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear(); }
function jam(iso) { const d = new Date(iso); return isNaN(d) ? '' : pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function rel(iso) { const s = (Date.now() - new Date(iso).getTime()) / 1000; if (isNaN(s)) return ''; if (s < 60) return 'Baru saja'; if (s < 3600) return Math.floor(s / 60) + ' menit lalu'; if (s < 86400) return Math.floor(s / 3600) + ' jam lalu'; if (s < 604800) return Math.floor(s / 86400) + ' hari lalu'; return tgl(iso); }
function hariLabel(iso) { const d = new Date(iso), n = new Date(); if (d.toDateString() === n.toDateString()) return 'Hari ini'; const k = new Date(n.getTime() - 86400000); if (d.toDateString() === k.toDateString()) return 'Kemarin'; return tgl(iso); }
function ukuran(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
function initials(n) { const w = String(n || '?').replace(/,.*$/, '').replace(/\b(Adv|Bpk|Ibu|Dr|Prof)\.?\s/gi, '').trim().split(/\s+/); return ((w[0] || '?')[0] + (w[1] ? w[1][0] : '')).toUpperCase(); }
function debounce(fn, ms) { let t; return function () { const a = arguments; clearTimeout(t); t = setTimeout(() => fn.apply(null, a), ms); }; }
function avatar(nama, foto, size, dot) {
  const f = initials(nama);
  return '<span class="av" style="width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size * .36) + 'px">' +
    (foto ? '<img src="' + esc(foto) + '" alt="' + esc(nama) + '" loading="lazy" referrerpolicy="no-referrer" data-fb="' + esc(f) + '">' : esc(f)) +
    (dot === undefined ? '' : '<span class="dot' + (dot ? '' : ' off') + '"></span>') + '</span>';
}
document.addEventListener('error', e => {
  const t = e.target;
  if (t && t.tagName === 'IMG' && t.dataset.fb) { const s = document.createElement('span'); s.textContent = t.dataset.fb; t.replaceWith(s); }
  else if (t && t.tagName === 'IMG' && t.dataset.hide) t.style.display = 'none';
}, true);
const stars = n => { let h = ''; for (let i = 1; i <= 5; i++) h += ic(n >= i ? 'star-fill' : (n >= i - .5 ? 'star-half' : 'star')); return '<span class="stars" role="img" aria-label="Rating ' + n + ' dari 5">' + h + '</span>'; };
const pill = s => '<span class="pill s-' + (SLUG[s] || 'baru') + '">' + esc(s) + '</span>';
const tokInfo = t => { try { let p = String(t).split('.')[0].replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, ''); p += '='.repeat((4 - p.length % 4) % 4); return JSON.parse(atob(p)); } catch (e) { return null; } };
const logoSrc = () => (S.tema && S.tema.identitas && S.tema.identitas.logo) || LOGO;
const katById = id => S.kategori.find(k => k.id === id) || { nama: '-', ikon: 'folder', warna: '#7B1E2B' };
const lwById = id => S.pengacara.find(l => l.id === id);
const isStaff = () => !!S.user && S.user.peran !== 'masyarakat';
const isAdmin = () => !!S.user && (S.user.peran === 'admin' || S.user.peran === 'superadmin');
const isSuper = () => !!S.user && S.user.peran === 'superadmin';
const sk = (h, w) => '<div class="sk" style="height:' + h + 'px;width:' + (w || '100%') + '"></div>';

/* ---------- API: satu pintu ke backend ---------- */
function api(aksi, data) {
  return new Promise((res, rej) => {
    let done = false;
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const to = setTimeout(() => {
      if (!done) {
        done = true;
        if (ctrl) ctrl.abort();
        const e = new Error('Server tidak merespons. Coba lagi.');
        e.code = 'NET';
        rej(e);
      }
    }, 45000);
    fetch('/api/gas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: S.token || null, aksi: aksi, data: data || {} }),
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(resp => resp.json())
      .then(r => {
        if (done) return; done = true; clearTimeout(to);
        if (r && r.success) res(r.data);
        else {
          const e = new Error((r && r.message) || 'Terjadi kesalahan.');
          e.code = r && r.code;
          if (e.code === 'SESI' && S.token) sesiHabis();
          rej(e);
        }
      })
      .catch(() => {
        if (done) return; done = true; clearTimeout(to);
        const e = new Error('Koneksi bermasalah. Periksa internet Anda lalu coba lagi.');
        e.code = 'NET';
        rej(e);
      });
  });
}
function sesiHabis() { if (S.mode !== 'app') return; toast('Sesi berakhir, silakan masuk kembali.', 'err'); keluar(true); }

/* ---------- tema ---------- */
function hexRgb(h) { const n = parseInt(String(h).slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function lum(h) { const c = hexRgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
function kontras(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
function themeVars(t) {
  const w = t.warna, [r, g, b] = hexRgb(w.utama);
  const sh = { tanpa: ['none', 'none', 'none'], lembut: ['0 2px 10px rgba(' + r + ',' + g + ',' + b + ',.08)', '0 6px 18px rgba(' + r + ',' + g + ',' + b + ',.12)', '0 12px 32px rgba(' + r + ',' + g + ',' + b + ',.16)'], tegas: ['0 3px 14px rgba(' + r + ',' + g + ',' + b + ',.2)', '0 8px 24px rgba(' + r + ',' + g + ',' + b + ',.26)', '0 16px 40px rgba(' + r + ',' + g + ',' + b + ',.32)'] }[t.bayangan] || ['none', 'none', 'none'];
  const rad = { tajam: [4, 4, 8, 4], sedang: [16, 12, 24, 12], bulat: [24, 20, 32, 20] }[t.sudut] || [16, 12, 24, 12];
  return {
    '--primary': w.utama, '--primary-dark': w.utamaGelap, '--primary-light': w.utamaTerang, '--accent': w.aksen, '--accent-light': w.aksenTerang,
    '--bg': w.latar, '--card': w.kartu, '--text': w.teks, '--text2': w.teksSekunder, '--border': w.garis, '--success': w.sukses, '--warning': w.peringatan,
    '--danger': w.bahaya, '--info': w.info, '--gradA': w.gradA, '--gradB': w.gradB, '--grad-dir': t.gradArah,
    '--font': "'" + t.font + "',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", '--fs': { kecil: '15px', normal: '16px', besar: '17.5px' }[t.ukuranTeks] || '16px',
    '--r-card': rad[0] + 'px', '--r-btn': rad[1] + 'px', '--r-sheet': rad[2] + 'px', '--r-in': rad[3] + 'px', '--sh-low': sh[0], '--sh-med': sh[1], '--sh-high': sh[2], '--rgb': r + ',' + g + ',' + b
  };
}
const themeCss = t => { const v = themeVars(t); return Object.keys(v).map(k => k + ':' + v[k]).join(';'); };
function loadFont(n) {
  if (!n || n === 'Plus Jakarta Sans' || document.getElementById('fnt_' + n.replace(/\s/g, ''))) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'fnt_' + n.replace(/\s/g, '');
  l.href = 'https://fonts.googleapis.com/css2?family=' + n.replace(/ /g, '+') + ':wght@400;500;600;700&display=swap'; document.head.appendChild(l);
}
function applyTheme(t) {
  if (!t || !t.warna) return;
  S.tema = t; const v = themeVars(t), root = document.documentElement;
  Object.keys(v).forEach(k => root.style.setProperty(k, v[k]));
  loadFont(t.font);
  document.title = t.identitas.namaApp || 'SOBAT LBH PAKAR';
  let m = $('meta[name=theme-color]'); if (m) m.content = t.identitas.warnaBilah || t.warna.utama;
  if (t.identitas.favicon) { let l = $('link[rel=icon]'); if (!l) { l = document.createElement('link'); l.rel = 'icon'; document.head.appendChild(l); } l.href = t.identitas.favicon; }
}

/* ---------- toast, busy, modal ---------- */
function toast(m, t) {
  const c = $('#toasts'); if (!c) return;
  const e = document.createElement('div'); e.className = 'toast ' + (t || 'info'); e.setAttribute('role', t === 'err' ? 'alert' : 'status');
  e.innerHTML = ic(t === 'ok' ? 'check-circle-fill' : t === 'err' ? 'exclamation-triangle-fill' : 'info-circle-fill') + '<span>' + esc(m) + '</span>';
  c.appendChild(e); setTimeout(() => { e.classList.add('out'); setTimeout(() => e.remove(), 260); }, 3400);
}
function busy(b, on, txt) {
  if (!b) return;
  if (on) { if (b.dataset.h === undefined) b.dataset.h = b.innerHTML; b.disabled = true; b.innerHTML = '<span class="spin"></span> ' + (txt || 'Memproses...'); }
  else { b.disabled = false; if (b.dataset.h !== undefined) { b.innerHTML = b.dataset.h; delete b.dataset.h; } }
}
const MODALS = [];
function openModal(o) {
  const el = document.createElement('div'); el.className = 'ov';
  el.innerHTML = '<div class="mdl ' + (o.cls || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(o.title) + '"><div class="mdl-h"><h3>' + esc(o.title) + '</h3><button type="button" class="ib" data-act="modal-close" aria-label="Tutup">' + ic('x-lg') + '</button></div><div class="mdl-b">' + o.body + '</div>' + (o.foot ? '<div class="mdl-f">' + o.foot + '</div>' : '') + '</div>';
  el.addEventListener('mousedown', e => { if (e.target === el && !o.static) closeModal(); });
  $('#modalRoot').appendChild(el); MODALS.push({ el, o }); document.body.classList.add('noscroll');
  const f = $('input:not([type=hidden]):not([type=checkbox]),textarea,select', el); if (f && !o.noFocus && window.innerWidth > 640) setTimeout(() => f.focus(), 50);
  return el;
}
function closeModal() { const m = MODALS.pop(); if (!m) return; m.el.remove(); if (m.o.onClose) m.o.onClose(); if (!MODALS.length) document.body.classList.remove('noscroll'); }
function confirmBox(o) {
  return new Promise(res => {
    let done = false; const fin = v => { if (!done) { done = true; res(v); } };
    const el = openModal({ title: o.judul, body: '<p class="mut">' + esc(o.pesan) + '</p>', cls: 'sm', onClose: () => fin(false), foot: '<button type="button" class="btn ghost" data-cf="0">' + (o.batal || 'Batal') + '</button><button type="button" class="btn ' + (o.bahaya ? 'danger' : 'pri') + '" data-cf="1">' + (o.ok || 'Ya, lanjutkan') + '</button>', noFocus: true });
    el.addEventListener('click', e => { const b = e.target.closest('[data-cf]'); if (b) { fin(b.dataset.cf === '1'); closeModal(); } });
  });
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && MODALS.length) closeModal(); });

/* ---------- builder form generik ---------- */
function fieldHTML(f, v) {
  const id = 'f_' + f.k, val = v == null ? '' : v, rq = f.req ? ' <span class="rq" aria-hidden="true">*</span>' : '';
  let inp = '';
  switch (f.t) {
    case 'textarea': inp = '<textarea class="in" id="' + id + '" name="' + f.k + '" rows="' + (f.rows || 4) + '" maxlength="' + (f.max || 2000) + '" placeholder="' + esc(f.ph || '') + '">' + esc(val) + '</textarea>'; break;
    case 'select': inp = '<select class="in" id="' + id + '" name="' + f.k + '">' + f.opts.map(o => '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select>'; break;
    case 'switch': return '<div class="fg"><label class="sw-row"><span>' + esc(f.l) + '</span><span class="sw"><input type="checkbox" name="' + f.k + '"' + (val ? ' checked' : '') + '><i></i></span></label></div>';
    case 'multi': inp = '<div class="multi">' + f.opts.map(o => '<label class="chk"><input type="checkbox" name="' + f.k + '" value="' + esc(o[0]) + '"' + ((val || []).indexOf(o[0]) >= 0 ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>').join('') + '</div>'; break;
    case 'image': inp = '<div class="imgf" data-imgf="' + f.k + '" data-jenis="' + (f.jenis || 'artikel') + '"><div class="imgp">' + (val ? '<img src="' + esc(val) + '" alt="" data-hide="1">' : ic('image')) + '</div><div><input type="hidden" name="' + f.k + '" value="' + esc(val) + '"><button type="button" class="btn out sm" data-act="img-pick">Pilih gambar</button> <button type="button" class="btn ghost sm" data-act="img-clear">Hapus</button><div class="hint"></div></div></div>'; break;
    default: inp = '<input class="in" type="' + (f.t || 'text') + '" id="' + id + '" name="' + f.k + '" value="' + esc(val) + '" maxlength="' + (f.max || 200) + '" placeholder="' + esc(f.ph || '') + '"' + (f.min != null ? ' min="' + f.min + '"' : '') + (f.maxv != null ? ' max="' + f.maxv + '"' : '') + ' autocomplete="' + (f.ac || 'off') + '">';
  }
  return '<div class="fg"><label for="' + id + '">' + esc(f.l) + rq + '</label>' + inp + (f.h ? '<div class="hint">' + esc(f.h) + '</div>' : '') + '<div class="err" data-err="' + f.k + '" role="alert"></div></div>';
}
function readForm(form, fields) {
  const v = {};
  fields.forEach(f => {
    if (f.t === 'multi') v[f.k] = $$('input[name="' + f.k + '"]:checked', form).map(i => i.value);
    else if (f.t === 'switch') v[f.k] = $('input[name="' + f.k + '"]', form).checked;
    else { const el = $('[name="' + f.k + '"]', form); let x = el ? el.value : ''; if (f.t === 'number') x = x === '' ? 0 : Number(x); else if (f.t !== 'textarea') x = String(x).trim(); v[f.k] = x; }
  });
  return v;
}
function validate(fields, v) {
  const e = {};
  fields.forEach(f => {
    const x = v[f.k];
    if (f.req && (x === '' || x == null || (Array.isArray(x) && !x.length))) e[f.k] = f.msg || (f.l + ' wajib diisi.');
    else if (f.minLen && String(x).trim().length < f.minLen && (f.req || x)) e[f.k] = f.l + ' minimal ' + f.minLen + ' karakter.';
    else if (f.t === 'email' && x && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x)) e[f.k] = 'Format email tidak valid.';
  });
  return e;
}
function showErrs(form, errs) {
  $$('[data-err]', form).forEach(el => { el.textContent = errs[el.dataset.err] || ''; });
  $$('.in', form).forEach(el => el.classList.toggle('bad', !!errs[el.name]));
  const first = Object.keys(errs)[0]; if (first) { const el = $('[name="' + first + '"]', form); if (el && el.focus) el.focus(); }
}
let UPLOADING = 0;
function formModal(o) {
  const body = '<form id="mf" novalidate>' + (o.top || '') + o.fields.map(f => fieldHTML(f, o.values ? o.values[f.k] : null)).join('') + '<div class="err form-err" id="mf-err" role="alert"></div></form>';
  const foot = '<button type="button" class="btn ghost" data-act="modal-close">Batal</button>' + (o.extraBtn || '') + '<button type="submit" form="mf" class="btn pri" id="mf-ok">' + (o.submit || 'Simpan') + '</button>';
  const el = openModal({ title: o.title, body, foot, cls: o.cls || 'md' });
  const form = $('#mf', el), btn = $('#mf-ok', el);
  form.addEventListener('submit', async ev => {
    ev.preventDefault(); if (UPLOADING) { $('#mf-err', el).textContent = 'Tunggu hingga unggahan gambar selesai.'; return; }
    const v = readForm(form, o.fields), errs = validate(o.fields, v); showErrs(form, errs); if (Object.keys(errs).length) return;
    busy(btn, true, 'Menyimpan...'); $('#mf-err', el).textContent = '';
    try { await o.onSubmit(v); closeModal(); } catch (e) { $('#mf-err', el).textContent = e.message; busy(btn, false); }
  });
  return el;
}
/* gambar: kompres di klien lalu unggah ke Drive */
function bacaGambar(file, maks, png) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onerror = () => rej(new Error('Gagal membaca berkas.'));
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => rej(new Error('Berkas bukan gambar yang valid.'));
      img.onload = () => {
        const sc = Math.min(1, maks / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
        const x = c.getContext('2d'); if (!png) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); } x.drawImage(img, 0, 0, c.width, c.height);
        const d = c.toDataURL(png ? 'image/png' : 'image/jpeg', .84); res({ data: d.split(',')[1], ext: png ? 'png' : 'jpg' });
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
async function unggahGambar(file, jenis) {
  if (!/^image\//.test(file.type)) throw new Error('Pilih berkas gambar (JPG, PNG, WEBP).');
  const png = jenis === 'logo' || jenis === 'favicon';
  const g = await bacaGambar(file, png ? 512 : 1280, png);
  const r = await api('aset.unggah', { jenis, nama: jenis + '.' + g.ext, data: g.data });
  return r.url;
}
function pickFile(accept, cb) {
  const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.style.display = 'none';
  i.addEventListener('change', () => { if (i.files && i.files[0]) cb(i.files[0]); i.remove(); }); document.body.appendChild(i); i.click();
}
ACT['img-pick'] = el => {
  const box = el.closest('[data-imgf]'), hint = $('.hint', box);
  pickFile('image/*', async f => {
    hint.textContent = 'Mengunggah...'; UPLOADING++;
    try { const url = await unggahGambar(f, box.dataset.jenis); $('input[type=hidden]', box).value = url; $('.imgp', box).innerHTML = '<img src="' + esc(url) + '" alt="">'; hint.textContent = 'Gambar terunggah.'; if (box.dataset.after && IN[box.dataset.after]) IN[box.dataset.after](box); }
    catch (e) { hint.textContent = ''; toast(e.message, 'err'); } finally { UPLOADING--; }
  });
};
ACT['img-clear'] = el => { const box = el.closest('[data-imgf]'); $('input[type=hidden]', box).value = ''; $('.imgp', box).innerHTML = ic('image'); $('.hint', box).textContent = ''; if (box.dataset.after && IN[box.dataset.after]) IN[box.dataset.after](box); };

/* ---------- markdown mini (aman) ---------- */
function md(t) {
  let out = '', ul = false; const inl = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  esc(t).split('\n').forEach(l => {
    if (/^- /.test(l)) { if (!ul) { out += '<ul>'; ul = true; } out += '<li>' + inl(l.slice(2)) + '</li>'; return; }
    if (ul) { out += '</ul>'; ul = false; }
    if (/^## /.test(l)) out += '<h4>' + inl(l.slice(3)) + '</h4>'; else if (l.trim()) out += '<p>' + inl(l) + '</p>';
  });
  return out + (ul ? '</ul>' : '');
}

/* ---------- grafik SVG ---------- */
const PAL = ['#7B1E2B', '#F2B705', '#2F6DB5', '#2E8B57', '#E69500', '#A82B3C', '#6B5A5D'];
function barChart(d) {
  const mx = Math.max(4, ...d.map(x => x.n)), W = 600, H = 220, bw = 34, gap = (W - 40 - d.length * bw) / Math.max(1, d.length - 1);
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Grafik pengaduan per bulan: ' + d.map(x => x.label + ' ' + x.n).join(', ') + '">';
  for (let i = 0; i <= 4; i++) { const y = 20 + (H - 50) * (1 - i / 4); s += '<line x1="30" x2="' + (W - 6) + '" y1="' + y + '" y2="' + y + '" stroke="#EBDDB4" stroke-dasharray="3 4"/><text x="24" y="' + (y + 4) + '" font-size="10" fill="#6B5A5D" text-anchor="end">' + Math.round(mx * i / 4) + '</text>'; }
  d.forEach((x, i) => {
    const h = Math.max(2, (H - 50) * x.n / mx), px = 40 + i * (bw + gap), py = H - 30 - h;
    s += '<rect x="' + px + '" y="' + py + '" width="' + bw + '" height="' + h + '" rx="6" fill="' + (x.sekarang ? 'var(--accent)' : 'var(--primary)') + '"><title>' + x.label + ': ' + x.n + ' pengaduan</title></rect><text x="' + (px + bw / 2) + '" y="' + (py - 5) + '" font-size="11" font-weight="700" fill="#2B1A1D" text-anchor="middle">' + x.n + '</text><text x="' + (px + bw / 2) + '" y="' + (H - 12) + '" font-size="11" fill="#6B5A5D" text-anchor="middle">' + x.label + '</text>';
  });
  return s + '</svg>';
}
function donut(d, total) {
  if (!d.length) return '<div class="empty" style="padding:16px">' + ic('pie-chart') + 'Belum ada data.</div>';
  const R0 = 60, C = 2 * Math.PI * R0; let off = 0, seg = '';
  d.forEach((x, i) => { const len = C * x.n / Math.max(1, total); seg += '<circle r="' + R0 + '" cx="80" cy="80" fill="none" stroke="' + PAL[i % PAL.length] + '" stroke-width="26" stroke-dasharray="' + len + ' ' + (C - len) + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 80 80)"><title>' + esc(x.nama) + ': ' + x.n + '</title></circle>'; off += len; });
  return '<div class="donut-w"><svg viewBox="0 0 160 160" width="160" height="160" role="img" aria-label="Proporsi kasus per kategori">' + seg + '<text x="80" y="76" text-anchor="middle" font-size="11" fill="#6B5A5D">TOTAL</text><text x="80" y="98" text-anchor="middle" font-size="24" font-weight="700" fill="#2B1A1D">' + total + '</text></svg><div class="legend">' +
    d.map((x, i) => '<div><i style="background:' + PAL[i % PAL.length] + '"></i>' + esc(x.nama) + '<span>' + x.pct + '%</span></div>').join('') + '</div></div>';
}

/* =====================================================================
   ROUTER, CANGKANG (SHELL), DATA, AUTENTIKASI
   ===================================================================== */
const T = { car: null, chat: null, otp: null, poll: null, draft: null };
function cleanup() { clearInterval(T.car); clearInterval(T.chat); T.car = T.chat = null; }
const view = () => $('#view');
const defaultRoute = () => (S.user && S.user.peran === 'masyarakat') ? 'home' : 's-dash';
function canRoute(r) {
  if (!r || !S.user) return false; const p = S.user.peran;
  switch (r.role) { case 'warga': return p === 'masyarakat'; case 'staff': return p !== 'masyarakat'; case 'admin': return isAdmin(); case 'super': return isSuper(); case 'lawyer': return p === 'pengacara'; default: return true; }
}
function go(route, params, opt) {
  opt = opt || {};
  if (!opt.back && !opt.replace && S.route) S.stack.push({ route: S.route, params: S.params });
  S.route = route; S.params = params || {}; render(); if (!opt.keep) window.scrollTo(0, 0);
}
function tab(route) { S.stack = []; go(route, {}, { back: 1 }); }
function back() { const p = S.stack.pop(); if (p) go(p.route, p.params, { back: 1 }); else go(defaultRoute(), {}, { back: 1 }); }
function render() {
  cleanup();
  const v = view(); if (!v) return;
  let r = R[S.route];
  if (!r) { S.route = defaultRoute(); r = R[S.route]; }
  if (!canRoute(r)) {
    if (S.user.peran === 'masyarakat') { S.route = 'home'; r = R.home; } else { v.innerHTML = deniedHTML(); chrome({ role: 'staff', title: 'Akses Ditolak', nav: 'denied' }); return; }
  }
  v.innerHTML = (!S.loaded && r.data) ? skelPage() : r.v(S.params);
  if (S.loaded || !r.data) { if (r.after) r.after(S.params); }
  chrome(r); updateBadges();
}
function softRender() {
  const r = R[S.route]; if (!r || r.noSoft || MODALS.length) return;
  const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && view() && view().contains(a)) return;
  const y = window.scrollY; render(); window.scrollTo(0, y);
}
function deniedHTML() { return '<div class="card deny fade"><div>' + ic('lock') + '<h2>Akses Ditolak</h2><p class="mut">Halaman ini hanya dapat diakses oleh peran yang berwenang. Peran Anda tidak memiliki izin untuk membukanya.</p><button class="btn pri" style="margin-top:18px" data-act="home">Kembali ke Beranda</button></div></div>'; }
function skelPage() { return '<div class="pad">' + sk(28, '55%') + '<div style="height:16px"></div>' + [1, 2, 3].map(() => '<div style="margin-bottom:12px">' + sk(88) + '</div>').join('') + '</div>'; }
ACT.home = () => tab(defaultRoute());

/* ---------- cangkang ---------- */
const STAFF_ICON = { 'Baru': 'inbox' };
function staffMenu() {
  const p = S.user.peran, g = [];
  if (p === 'pengacara') g.push({ t: 'Umum', items: [['s-dash', 'speedometer2', 'Dashboard'], ['s-kasus', 'folder2-open', 'Kasus Saya'], ['s-profil', 'person-badge', 'Profil Publik'], ['s-laporan', 'bar-chart', 'Laporan'], ['s-akun', 'person-gear', 'Akun Saya']] });
  else {
    g.push({ t: 'Umum', items: [['s-dash', 'speedometer2', 'Dashboard'], ['s-kasus', 'folder2-open', 'Semua Kasus'], ['s-laporan', 'bar-chart', 'Laporan'], ['s-akun', 'person-gear', 'Akun Saya']] });
    g.push({ t: 'Manajemen LBH', items: [['s-pengguna', 'people', 'Pengguna'], ['s-lawyers', 'person-badge', 'Pengacara'], ['s-artikel', 'journal-text', 'Artikel'], ['s-template', 'file-earmark-text', 'Template Dokumen'], ['s-kategori', 'tags', 'Kategori'], ['s-banner', 'megaphone', 'Banner']] });
  }
  if (isSuper()) g.push({ t: 'Super Admin', badge: 'PRO', items: [['s-tampilan', 'palette', 'Pengaturan Tampilan'], ['s-admin', 'shield-lock', 'Kelola Admin']] });
  return g;
}
const PERAN_LBL = { masyarakat: 'Masyarakat', pengacara: 'Pengacara', admin: 'Admin LBH', superadmin: 'Super Admin' };
function buildShell() {
  const t = S.tema, root = $('#root');
  if (S.user.peran === 'masyarakat') {
    document.body.classList.add('cz');
    root.innerHTML = '<div class="citizen" id="frame"><main id="view"></main><nav class="bnav" id="bnav" aria-label="Navigasi utama">' +
      t.navBawah.map(n => '<button type="button" data-act="tab" data-r="' + n.id + '" data-nav="' + n.id + '" aria-label="' + esc(n.label) + '">' + ic(n.ikon) + '<span>' + esc(n.label) + '</span>' + (n.id === 'notif' ? '<span class="badge hide" data-nb></span>' : '') + '</button>').join('') + '</nav></div>';
  } else {
    document.body.classList.remove('cz');
    root.innerHTML = '<div class="staff"><aside class="side" id="side" aria-label="Menu panel"><div class="side-h"><span class="logo"><img src="' + esc(logoSrc()) + '" alt=""></span><div><b>' + esc(t.identitas.namaApp) + '</b><small>Panel ' + esc(PERAN_LBL[S.user.peran]) + '</small></div></div><nav>' +
      staffMenu().map(g => '<div class="grp"><span>' + g.t + '</span>' + (g.badge ? '<em>' + g.badge + '</em>' : '') + '</div>' + g.items.map(i => '<button type="button" data-act="snav" data-r="' + i[0] + '" data-nav="' + i[0] + '">' + ic(i[1]) + '<span>' + i[2] + '</span></button>').join('')).join('') +
      '</nav><div class="side-f">' + avatar(S.user.nama, S.user.foto, 36) + '<div style="flex:1;min-width:0"><b>' + esc(S.user.nama) + '</b><small>' + esc(PERAN_LBL[S.user.peran]) + '</small></div><button type="button" class="ib light" data-act="logout" aria-label="Keluar" title="Keluar">' + ic('box-arrow-right') + '</button></div></aside><div class="scrim" id="scrim" data-act="side-close"></div>' +
      '<div class="main"><header class="top"><button type="button" class="ib menu-btn" data-act="side-open" aria-label="Buka menu">' + ic('list') + '</button><h1 id="pageTitle"></h1><span class="grow"></span><button type="button" class="ib" data-act="snav" data-r="s-notif" aria-label="Notifikasi">' + ic('bell') + '<span class="badge hide" data-nb></span></button>' + avatar(S.user.nama, S.user.foto, 36) + '</header><main id="view" class="content"></main></div></div>';
  }
  updateBadges();
}
function chrome(r) {
  if (!S.user) return;
  if (S.user.peran === 'masyarakat') {
    const f = $('#frame'), b = $('#bnav'); if (!f) return;
    f.classList.toggle('full', !!r.full); b.classList.toggle('hide', !!r.full);
    $$('#bnav [data-nav]').forEach(x => x.classList.toggle('on', x.dataset.nav === r.nav));
  } else {
    $$('.side [data-nav]').forEach(x => x.classList.toggle('on', x.dataset.nav === (r.nav || S.route)));
    const h = $('#pageTitle'); if (h) h.textContent = r.title || '';
    ACT['side-close']();
  }
}
ACT['side-open'] = () => { $('#side').classList.add('open'); $('#scrim').classList.add('open'); };
ACT['side-close'] = () => { const s = $('#side'); if (s) { s.classList.remove('open'); $('#scrim').classList.remove('open'); } };
ACT.tab = el => { if (S.route === el.dataset.r && S.stack.length === 0) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; } tab(el.dataset.r); };
ACT.snav = el => { S.stack = []; go(el.dataset.r, {}, { back: 1 }); };
ACT.nav = el => { const p = {}; if (el.dataset.id) p.id = el.dataset.id; if (el.dataset.k) p.k = el.dataset.k; if (el.dataset.t) p.t = el.dataset.t; go(el.dataset.r, p); };
ACT.back = () => back();
function updateBadges() {
  const n = S.notifikasi.filter(x => !x.dibaca).length;
  $$('[data-nb]').forEach(e => { e.textContent = n > 9 ? '9+' : n; e.classList.toggle('hide', !n); e.setAttribute('aria-label', n + ' notifikasi belum dibaca'); });
}

/* ---------- data: stale-while-revalidate ---------- */
const KEYS = ['kategori', 'pengacara', 'artikel', 'templates', 'banner', 'notifikasi', 'kasus', 'ulasan'];
function applyBoot(d) {
  S.user = d.user; KEYS.forEach(k => { S[k] = d[k] || []; });
  if (d.tema) applyTheme(d.tema); S.loaded = true;
}
function saveCache() {
  try { const o = { u: S.user.id, d: { user: S.user, tema: S.tema } }; KEYS.forEach(k => { o.d[k] = S[k].filter(x => !x._tmp); }); LS.s('slbh_b', JSON.stringify(o)); } catch (e) { /* kuota penuh: abaikan */ }
}
let REFRESHING = false;
async function refreshData(silent) {
  if (REFRESHING || !S.token) return; REFRESHING = true;
  try {
    const d = await api('app.bootstrap'); const tmp = S.kasus.filter(k => k._tmp);
    const sig = JSON.stringify([d.kasus, d.notifikasi, d.pengacara, d.artikel, d.kategori, d.banner, d.templates, d.ulasan, d.tema]);
    const changed = sig !== S._sig || !S.loaded; S._sig = sig;
    applyBoot(d); S.kasus = tmp.concat(S.kasus); S.loadErr = null; saveCache(); updateBadges();
    if (S.mode === 'app' && changed) softRender();
  } catch (e) {
    if (e.code === 'SESI') return;
    if (!S.loaded) { S.loadErr = e; const v = view(); if (v) v.innerHTML = '<div class="empty">' + ic('wifi-off') + '<b>Gagal memuat data</b><p>' + esc(e.message) + '</p><button class="btn pri" style="margin-top:14px" data-act="retry">Coba Lagi</button></div>'; }
    else if (!silent) toast(e.message, 'err');
  } finally { REFRESHING = false; }
}
ACT.retry = () => { const v = view(); if (v) v.innerHTML = skelPage(); refreshData(false); };
async function pollNotif() {
  if (S.mode !== 'app' || document.hidden || !navigator.onLine || REFRESHING) return;
  try {
    const list = await api('notif.daftar'); const known = {}; S.notifikasi.forEach(n => { known[n.id] = 1; });
    const fresh = list.filter(n => !known[n.id] && !n.dibaca); S.notifikasi = list; updateBadges();
    if (fresh.length) { toast(fresh[0].judul, 'info'); refreshData(true); if (R[S.route] && R[S.route].nav === 'notif') softRender(); }
  } catch (e) { /* diam: percobaan berikutnya */ }
}
function startPolling() { clearInterval(T.poll); T.poll = setInterval(pollNotif, 40000); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.mode === 'app') { pollNotif(); } });
window.addEventListener('online', () => { $('#offline').classList.add('hide'); if (S.mode === 'app') refreshData(true); });
window.addEventListener('offline', () => $('#offline').classList.remove('hide'));

function enterApp() {
  S.mode = 'app'; S.stack = []; S.detail = S.detail || {}; buildShell(); applyTheme(S.tema); go(defaultRoute(), {}, { back: 1 }); startPolling();
}
function masuk(d) {
  S.token = d.token; LS.s('slbh_t', d.token); S.user = d.user; S.loaded = false;
  const c = LS.g('slbh_b'); if (c) { try { const o = JSON.parse(c); if (o.u === d.user.id) { applyBoot(o.d); } } catch (e) { /* abaikan */ } }
  S.user = d.user; enterApp(); refreshData(false);
}
async function keluar(paksa) {
  if (!paksa && !(await confirmBox({ judul: 'Keluar dari akun?', pesan: 'Anda perlu masuk kembali untuk memakai aplikasi.', ok: 'Ya, keluar' }))) return;
  const tk = S.token; S.token = ''; LS.d('slbh_t'); LS.d('slbh_b'); clearInterval(T.poll); cleanup();
  while (MODALS.length) closeModal();
  KEYS.forEach(k => { S[k] = []; }); S.user = null; S.loaded = false; S.detail = {}; S.bannerAll = S.penggunaAll = S.adminAll = S.temaEd = null; S.stack = []; S.route = '';
  applyTheme(BOOT.tema); A.screen = 'login'; renderAuth('login'); window.scrollTo(0, 0); void tk;
}
ACT.logout = () => keluar(false);

/* ---------- auth ---------- */
const A = { screen: 'login', email: '', tujuan: 'daftar', slide: 0, devOtp: '', jeda: 0 };
function authShell(inner) {
  const t = S.tema;
  return '<div class="auth"><div class="auth-hd"><span class="logo lg"><img src="' + esc(logoSrc()) + '" alt="Logo ' + esc(t.identitas.namaApp) + '"></span><h1>' + esc(t.identitas.namaApp) + '</h1><p>' + esc(t.identitas.tagline) + '</p></div><div class="card auth-card fade">' + inner + '</div><p class="auth-ft">Layanan bantuan hukum gratis · LBH Pakar Indonesia</p></div>';
}
const pwField = (id, label, ac, ph) => '<div class="fg"><label for="' + id + '">' + label + '</label><div class="pw"><input class="in" type="password" id="' + id + '" name="' + id + '" autocomplete="' + ac + '" placeholder="' + (ph || '') + '" maxlength="100"><button type="button" data-act="pw-toggle" aria-label="Tampilkan kata sandi">' + ic('eye') + '</button></div><div class="err" data-err="' + id + '" role="alert"></div></div>';
const AV = {
  splash() {
    const sl = S.tema.splash, s = sl[A.slide] || sl[0], last = A.slide >= sl.length - 1, ik = ['bank2', 'people', 'book', 'shield-check', 'chat-dots'][A.slide % 5];
    return '<div class="splash" id="splash"><div class="splash-top"><span class="br"><span class="logo"><img src="' + esc(logoSrc()) + '" alt=""></span>' + esc(S.tema.identitas.namaApp) + '</span><button class="lnk" data-act="splash-skip">Lewati</button></div>' +
      '<div class="splash-art slide-in" key="' + A.slide + '">' + (s.gambar ? '<img class="sl" src="' + esc(s.gambar) + '" alt="' + esc(s.judul) + '">' : '<div class="bubble">' + ic(ik) + '</div>') + '</div>' +
      '<div class="slide-in"><h2>' + esc(s.judul) + '</h2><p>' + esc(s.deskripsi) + '</p></div><div class="splash-ctl"><div class="dots">' + sl.map((x, i) => '<i class="' + (i === A.slide ? 'on' : '') + '"></i>').join('') + '</div>' +
      (last ? '<button class="go txt" data-act="splash-next">Mulai</button>' : '<button class="go" data-act="splash-next" aria-label="Lanjut">' + ic('arrow-right') + '</button>') + '</div></div>';
  },
  login() {
    return authShell('<h2>Login</h2><p class="mut">Silakan masuk dengan akun Anda</p><form data-form="login" novalidate>' +
      '<div class="fg"><label for="email">Email</label><input class="in" type="email" id="email" name="email" autocomplete="username" inputmode="email" maxlength="120" placeholder="nama@email.com"><div class="err" data-err="email" role="alert"></div></div>' +
      pwField('password', 'Kata Sandi', 'current-password', 'Masukkan kata sandi') +
      '<div style="text-align:right;margin:-6px 0 12px"><button type="button" class="lnk" data-act="auth" data-s="lupa">Lupa Kata Sandi?</button></div><div class="err form-err" id="ferr" role="alert"></div><button class="btn pri wide" type="submit">Login</button></form>' +
      '<p class="tc mut" style="margin-top:16px;font-size:.88rem">Belum punya akun? <button type="button" class="lnk" data-act="auth" data-s="daftar">Daftar</button></p>');
  },
  daftar() {
    return authShell('<h2>Buat Akun</h2><p class="mut">Daftar gratis untuk berkonsultasi dengan lawyer LBH.</p><form data-form="daftar" data-in="reg" novalidate>' +
      '<div class="fg"><label for="nama">Nama Lengkap</label><input class="in" id="nama" name="nama" autocomplete="name" maxlength="80"><div class="err" data-err="nama" role="alert"></div></div>' +
      '<div class="fg"><label for="email">Email</label><input class="in" type="email" id="email" name="email" autocomplete="email" inputmode="email" maxlength="120"><div class="err" data-err="email" role="alert"></div></div>' +
      pwField('password', 'Kata Sandi', 'new-password', 'Minimal 8 karakter') + pwField('konfirmasi', 'Konfirmasi Kata Sandi', 'new-password', 'Ulangi kata sandi') +
      '<label class="chk" style="width:100%;margin-bottom:12px"><input type="checkbox" name="setuju"><span>Saya menyetujui <button type="button" class="lnk" data-act="privasi">Kebijakan Privasi</button></span></label><div class="err form-err" id="ferr" role="alert"></div>' +
      '<button class="btn pri wide" type="submit">Daftar</button></form><p class="tc mut" style="margin-top:16px;font-size:.88rem">Sudah punya akun? <button type="button" class="lnk" data-act="auth" data-s="login">Login</button></p>');
  },
  otp() {
    const reset = A.tujuan === 'reset';
    return authShell('<button class="lnk" data-act="auth" data-s="' + (reset ? 'lupa' : 'daftar') + '" style="margin-left:-6px">' + ic('arrow-left') + ' Kembali</button><h2>' + (reset ? 'Reset Kata Sandi' : 'Verifikasi Email') + '</h2><p class="mut">Kode 6 digit telah dikirim ke <b>' + esc(A.email) + '</b>. Berlaku 10 menit.</p>' +
      (A.devOtp ? '<div class="devotp" style="margin-top:12px">Mode uji — kode Anda: <b>' + esc(A.devOtp) + '</b></div>' : '') +
      '<form data-form="otp" novalidate style="margin-top:16px"><div class="fg"><label for="kode">Kode OTP</label><input class="in otp" id="kode" name="kode" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="••••••"><div class="err" data-err="kode" role="alert"></div></div>' +
      (reset ? pwField('password', 'Kata Sandi Baru', 'new-password', 'Minimal 8 karakter') : '') + '<div class="err form-err" id="ferr" role="alert"></div><button class="btn pri wide" type="submit">' + (reset ? 'Simpan Kata Sandi' : 'Lanjutkan') + '</button></form>' +
      '<p class="tc mut" style="margin-top:14px;font-size:.86rem"><span id="resend"></span></p>');
  },
  lupa() {
    return authShell('<button class="lnk" data-act="auth" data-s="login" style="margin-left:-6px">' + ic('arrow-left') + ' Kembali</button><h2>Lupa Kata Sandi</h2><p class="mut">Masukkan email akun Anda. Kami kirim kode untuk membuat kata sandi baru.</p><form data-form="lupa" novalidate style="margin-top:16px">' +
      '<div class="fg"><label for="email">Email</label><input class="in" type="email" id="email" name="email" autocomplete="email" inputmode="email" maxlength="120"><div class="err" data-err="email" role="alert"></div></div><div class="err form-err" id="ferr" role="alert"></div><button class="btn pri wide" type="submit">Kirim Kode</button></form>');
  }
};
function renderAuth(sc) {
  S.mode = 'auth'; cleanup(); clearInterval(T.otp); document.body.classList.remove('cz'); if (sc) A.screen = sc;
  $('#root').innerHTML = AV[A.screen](); window.scrollTo(0, 0);
  if (A.screen === 'otp') otpTimer();
  const f = $('#root input:not([type=checkbox])'); if (f && window.innerWidth > 640) f.focus();
}
function otpTimer() {
  clearInterval(T.otp); let n = A.jeda || 60; const el = () => $('#resend');
  const tick = () => { const e = el(); if (!e) { clearInterval(T.otp); return; } if (n > 0) { e.innerHTML = 'Kirim ulang kode dalam <b>' + n + '</b> detik'; n--; } else { e.innerHTML = '<button type="button" class="lnk" data-act="otp-resend">Kirim ulang kode</button>'; clearInterval(T.otp); } };
  tick(); T.otp = setInterval(tick, 1000);
}
ACT.auth = el => renderAuth(el.dataset.s);
ACT['pw-toggle'] = el => { const i = $('input', el.parentNode); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; el.innerHTML = ic(show ? 'eye-slash' : 'eye'); el.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'); };
ACT['splash-skip'] = () => { LS.s('slbh_splash', '1'); renderAuth('login'); };
ACT['splash-next'] = () => { if (A.slide >= S.tema.splash.length - 1) { ACT['splash-skip'](); } else { A.slide++; renderAuth('splash'); } };
ACT['otp-resend'] = async () => {
  const e = $('#resend'); if (e) e.innerHTML = '<span class="spin"></span> Mengirim...';
  try { const d = await api('auth.kirimUlang', { email: A.email, tujuan: A.tujuan }); A.devOtp = d.devOtp || ''; A.jeda = d.jeda; toast('Kode baru dikirim.', 'ok'); renderAuth('otp'); }
  catch (er) { toast(er.message, 'err'); if (e) e.innerHTML = '<button type="button" class="lnk" data-act="otp-resend">Kirim ulang kode</button>'; }
};
function ferr(f, m) { const e = $('#ferr', f); if (e) e.textContent = m || ''; }
FORM.login = async (f, ev) => {
  const email = f.email.value.trim(), pw = f.password.value, er = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) er.email = 'Masukkan email yang valid.'; if (!pw) er.password = 'Kata sandi wajib diisi.';
  showErrs(f, er); ferr(f, ''); if (Object.keys(er).length) return;
  const b = $('button[type=submit]', f); busy(b, true, 'Masuk...');
  try { const d = await api('auth.login', { email, password: pw }); masuk(d); } catch (e) { ferr(f, e.message); busy(b, false); }
};
function regErrors(f, touched) {
  const er = {}, v = { nama: f.nama.value.trim(), email: f.email.value.trim(), password: f.password.value, konfirmasi: f.konfirmasi.value };
  if (v.nama.length < 3) er.nama = 'Nama lengkap minimal 3 karakter.'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) er.email = 'Format email tidak valid.';
  if (v.password.length < 8) er.password = 'Kata sandi minimal 8 karakter.'; if (v.konfirmasi !== v.password || !v.konfirmasi) er.konfirmasi = 'Kedua kata sandi harus cocok.';
  if (!f.setuju.checked) er.setuju = 'Anda perlu menyetujui kebijakan privasi.'; return er;
}
IN.reg = debounce(el => {
  const f = el.closest('form'); if (!f) return; const er = regErrors(f);
  ['nama', 'email', 'password', 'konfirmasi'].forEach(k => { const i = f[k], touched = i.value !== ''; i.classList.toggle('bad', touched && !!er[k]); i.classList.toggle('good', touched && !er[k]); const m = $('[data-err=' + k + ']', f); if (m) m.textContent = touched ? (er[k] || '') : ''; });
}, 250);
FORM.daftar = async f => {
  const er = regErrors(f); showErrs(f, er); ferr(f, er.setuju || ''); if (Object.keys(er).length) return;
  const b = $('button[type=submit]', f); busy(b, true, 'Mengirim kode...');
  try { const d = await api('auth.daftar', { nama: f.nama.value.trim(), email: f.email.value.trim(), password: f.password.value }); A.email = d.email; A.tujuan = 'daftar'; A.devOtp = d.devOtp || ''; A.jeda = d.jeda; renderAuth('otp'); }
  catch (e) { ferr(f, e.message); busy(b, false); }
};
FORM.lupa = async f => {
  const email = f.email.value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { showErrs(f, { email: 'Masukkan email yang valid.' }); return; }
  const b = $('button[type=submit]', f); busy(b, true, 'Mengirim...');
  try { const d = await api('auth.lupa', { email }); A.email = d.email; A.tujuan = 'reset'; A.devOtp = d.devOtp || ''; A.jeda = d.jeda; renderAuth('otp'); } catch (e) { ferr(f, e.message); busy(b, false); }
};
FORM.otp = async f => {
  const kode = f.kode.value.trim(), er = {}; if (!/^\d{6}$/.test(kode)) er.kode = 'Masukkan 6 digit kode.';
  const reset = A.tujuan === 'reset'; if (reset && f.password.value.length < 8) er.password = 'Kata sandi minimal 8 karakter.';
  showErrs(f, er); if (Object.keys(er).length) return;
  const b = $('button[type=submit]', f); busy(b, true, 'Memeriksa...');
  try {
    if (reset) { await api('auth.reset', { email: A.email, kode, password: f.password.value }); toast('Kata sandi diperbarui. Silakan login.', 'ok'); renderAuth('login'); }
    else { const d = await api('auth.verifikasi', { email: A.email, kode }); toast('Akun berhasil dibuat', 'ok'); masuk(d); }
  } catch (e) { ferr(f, e.message); busy(b, false); }
};

/* =====================================================================
   OBROLAN (dipakai warga & staf) — optimistic send, polling 6 dtk saat terbuka
   ===================================================================== */
const isTmp = id => String(id).indexOf('tmp_') === 0;
function getDet(id) { return S.detail[id] || (S.detail[id] = { kasus: S.kasus.find(k => k.id === id) || null, pesan: [], berkas: [], riwayat: [], loaded: false }); }
function syncKasus(k) {
  const i = S.kasus.findIndex(x => x.id === k.id); if (i >= 0) S.kasus[i] = Object.assign({}, S.kasus[i], k); else S.kasus.unshift(k);
  const d = S.detail[k.id]; if (d) d.kasus = S.kasus.find(x => x.id === k.id);
}
function namaPengirim(m, k) { if (!k) return ''; return m.pengirimId === k.pelaporId ? k.pelapor.nama : (m.pengirimId === k.pengacaraUserId ? k.pengacara.nama : 'Staf LBH'); }
function fileIcon(j) { return /pdf/.test(j) ? 'file-earmark-pdf' : /png|jpe?g|webp/.test(j) ? 'file-earmark-image' : 'file-earmark-word'; }
function msgHTML(m, d) {
  const k = d.kasus, me = !isAdmin() && m.pengirimId === S.user.id;
  if (m.tipe === 'sistem') return '<div class="msg sys"><span>' + esc(m.isi) + '</span></div>';
  const nm = (!me || isAdmin()) ? '<div class="nm">' + esc(namaPengirim(m, k)) + '</div>' : '';
  let body;
  if (m.tipe === 'berkas') {
    const b = d.berkas.find(x => x.id === m.ref) || { nama: m.isi, jenis: (m.isi.split('.').pop() || '').toLowerCase(), ukuran: m._b ? m._b.ukuran : 0 };
    body = '<button type="button" class="filec" data-act="berkas-lihat" data-id="' + esc(m.ref) + '" data-n="' + esc(b.nama) + '"' + (m._st ? ' disabled' : '') + '><span class="fi">' + ic(fileIcon(b.jenis)) + '</span><span style="min-width:0"><b>' + esc(b.nama) + '</b><small>' + (b.ukuran ? ukuran(b.ukuran) + ' · ' : '') + (m._st === 'pending' ? 'Mengunggah...' : 'Ketuk untuk melihat') + '</small></span></button>';
  } else body = '<div class="bub">' + esc(m.isi) + '</div>';
  let tm = jam(m.waktu);
  if (me) tm += m._st === 'pending' ? ' ' + ic('clock') : m._st === 'fail' ? '' : ' ' + ic(m.dibaca ? 'check2-all' : 'check2');
  const fail = m._st === 'fail' ? '<div class="tm fail" role="button" tabindex="0" data-act="msg-retry" data-id="' + esc(m.id) + '">' + ic('exclamation-circle') + ' Gagal terkirim · ketuk untuk kirim ulang</div>' : '<div class="tm">' + tm + '</div>';
  return '<div class="msg ' + (me ? 'me' : 'ot') + '">' + nm + body + fail + '</div>';
}
function chatHTML(id, cls) { return '<div class="chat ' + (cls || '') + '" id="chat" data-id="' + esc(id) + '"><div class="msgs" id="msgs" role="log" aria-label="Riwayat obrolan" tabindex="0"></div><div id="cbar"></div></div>'; }
function chatFill(id, end) {
  const box = $('#msgs'), c = $('#chat'); if (!box || !c || c.dataset.id !== id) return;
  const d = getDet(id), near = box.scrollHeight - box.scrollTop - box.clientHeight < 140; let h = '', last = '';
  d.pesan.forEach(m => { const day = new Date(m.waktu).toDateString(); if (day !== last) { h += '<div class="day">' + hariLabel(m.waktu) + '</div>'; last = day; } h += msgHTML(m, d); });
  box.innerHTML = h || '<div class="empty">' + ic('chat-dots') + '<b>Belum ada pesan</b>Mulai percakapan Anda di bawah.</div>';
  if (end || near) box.scrollTop = box.scrollHeight;
}
function chatBar(id) {
  const el = $('#cbar'); if (!el) return; const d = getDet(id), k = d.kasus; let h = '';
  if (!k) h = '';
  else if (isAdmin()) h = '<div class="cnote">' + ic('eye') + ' Anda memantau obrolan ini (hanya-baca).</div>';
  else if (k.status === 'Ditutup') h = '<div class="cnote">' + ic('lock') + ' Kasus ditutup. Obrolan tidak dapat dilanjutkan.</div>';
  else {
    const tmp = !!k._tmp;
    if (S.user.peran === 'masyarakat' && k.status === 'Selesai' && !k.ulasan) h += '<div class="review-bar">' + ic('star-fill') + '<span style="flex:1">Konsultasi selesai. Bagaimana pengalaman Anda?</span><button type="button" class="btn gold sm" data-act="review" data-id="' + esc(k.id) + '">Beri Ulasan</button></div>';
    h += '<div class="cbar"><button type="button" class="ib" data-act="chat-attach" aria-label="Lampirkan berkas"' + (tmp ? ' disabled' : '') + '>' + ic('paperclip') + '</button><textarea id="cin" rows="1" maxlength="2000" placeholder="' + (tmp ? 'Menyinkronkan konsultasi...' : 'Ketik pesan...') + '" aria-label="Tulis pesan"' + (tmp ? ' disabled' : '') + '></textarea><button type="button" class="ib send" id="csend" data-act="chat-send" aria-label="Kirim pesan" disabled>' + ic('send-fill') + '</button></div>';
  }
  el.innerHTML = h;
}
async function chatLoad(id) {
  const d = getDet(id);
  try {
    const r = await api('kasus.detail', { id }); const pend = d.pesan.filter(m => m._st);
    d.pesan = r.pesan.concat(pend); d.berkas = r.berkas; d.riwayat = r.riwayat; d.loaded = true; syncKasus(r.kasus);
    const c = $('#chat');
    if (c && c.dataset.id === id) { chatFill(id, true); const had = $('#cin'); chatBarIfChanged(id, had); }
    if (S.route === 's-kasus-d' && S.params.id === id) kdRefresh(id);
    if (S.route === 'chat') { const h = $('#chead'); if (h) h.innerHTML = chatHead(d.kasus); }
  } catch (e) { if (!d.loaded) toast(e.message, 'err'); }
}
function chatBarIfChanged(id) { const e = $('#cbar'); if (!e) return; const k = getDet(id).kasus; const sig = k ? k.status + '|' + k.ulasan + '|' + (k._tmp ? 1 : 0) : ''; if (e.dataset.sig !== sig) { const v = $('#cin') ? $('#cin').value : ''; chatBar(id); e.dataset.sig = sig; if (v && $('#cin')) { $('#cin').value = v; $('#csend').disabled = false; } } }
let CHPOLL = false;
async function chatPoll(id) {
  const c = $('#chat'); if (document.hidden || isTmp(id) || CHPOLL || !c || c.dataset.id !== id) return; CHPOLL = true;
  try {
    const d = getDet(id), srv = d.pesan.filter(m => !m._st), sejak = srv.length ? srv[srv.length - 1].waktu : '';
    const r = await api('chat.baru', { kasusId: id, sejak }); let add = 0;
    r.pesan.forEach(m => {
      if (d.pesan.some(x => x.id === m.id)) return;
      if (m.pengirimId === S.user.id && d.pesan.some(x => x._st === 'pending' && x.tipe === m.tipe && x.isi === m.isi)) return;
      d.pesan.push(m); add++;
    });
    if (r.berkas && r.berkas.length) d.berkas = r.berkas;
    if (d.kasus && r.status && d.kasus.status !== r.status) { d.kasus.status = r.status; syncKasus(d.kasus); chatBarIfChanged(id); const h = $('#chead'); if (h) h.innerHTML = chatHead(d.kasus); }
    if (add) { chatFill(id); updateOwnRead(d); }
  } catch (e) { /* abaikan, coba lagi */ } finally { CHPOLL = false; }
}
function updateOwnRead() { /* centang dibaca diperbarui saat detail dimuat ulang */ }
function chatMount(id) {
  const d = getDet(id); chatFill(id, true); chatBar(id); const e = $('#cbar'); if (e) e.dataset.sig = d.kasus ? d.kasus.status + '|' + d.kasus.ulasan + '|' + (d.kasus._tmp ? 1 : 0) : '';
  if (!isTmp(id)) { chatLoad(id); T.chat = setInterval(() => chatPoll(id), 6000); }
}
function grow(t) { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 120) + 'px'; }
IN.cin = el => { grow(el); const b = $('#csend'); if (b) b.disabled = !el.value.trim(); };
function chatSend() {
  const c = $('#chat'), ta = $('#cin'); if (!c || !ta) return; const txt = ta.value.trim(); if (!txt) return; const id = c.dataset.id, d = getDet(id);
  const tmp = { id: 'tmp_' + uid(), kasusId: id, pengirimId: S.user.id, isi: txt, waktu: new Date().toISOString(), dibaca: false, tipe: 'teks', ref: '', _st: 'pending' };
  d.pesan.push(tmp); ta.value = ''; ta.style.height = 'auto'; $('#csend').disabled = true; chatFill(id, true); sendMsg(tmp); ta.focus();
}
async function sendMsg(tmp) {
  const d = getDet(tmp.kasusId); tmp._st = 'pending';
  try {
    const r = await api('chat.kirim', { kasusId: tmp.kasusId, isi: tmp.isi }); const i = d.pesan.indexOf(tmp);
    if (i >= 0) { if (d.pesan.some(x => x.id === r.pesan.id)) d.pesan.splice(i, 1); else d.pesan[i] = r.pesan; } else if (!d.pesan.some(x => x.id === r.pesan.id)) d.pesan.push(r.pesan);
    const k = S.kasus.find(x => x.id === tmp.kasusId); if (k) k.diperbarui = r.pesan.waktu;
  } catch (e) { tmp._st = 'fail'; if (e.code !== 'NET') toast(e.message, 'err'); }
  chatFill(tmp.kasusId, true);
}
ACT['chat-send'] = chatSend;
ACT['msg-retry'] = el => { const c = $('#chat'); if (!c) return; const d = getDet(c.dataset.id), m = d.pesan.find(x => x.id === el.dataset.id); if (m) { m._st = 'pending'; chatFill(c.dataset.id); sendMsg(m); } };
const EXT_OK = ['jpg', 'jpeg', 'png', 'pdf', 'doc', 'docx'];
function bacaBerkas(file) {
  return new Promise((res, rej) => { const fr = new FileReader(); fr.onerror = () => rej(new Error('Gagal membaca berkas.')); fr.onload = () => res(String(fr.result).split(',')[1]); fr.readAsDataURL(file); });
}
function cekBerkas(f) {
  const ext = (f.name.split('.').pop() || '').toLowerCase();
  if (EXT_OK.indexOf(ext) < 0) throw new Error('Jenis berkas tidak diizinkan. Gunakan JPG, PNG, PDF, DOC, atau DOCX.');
  if (f.size > 10 * 1048576) throw new Error('Ukuran berkas melebihi 10 MB.');
  if (f.size === 0) throw new Error('Berkas kosong.'); return ext;
}
ACT['chat-attach'] = () => {
  const c = $('#chat'); if (!c) return; const id = c.dataset.id;
  pickFile('.jpg,.jpeg,.png,.pdf,.doc,.docx', async f => {
    let ext; try { ext = cekBerkas(f); } catch (e) { toast(e.message, 'err'); return; }
    const d = getDet(id), tmp = { id: 'tmp_' + uid(), kasusId: id, pengirimId: S.user.id, isi: f.name, waktu: new Date().toISOString(), dibaca: false, tipe: 'berkas', ref: 'tmpf', _st: 'pending', _b: { ukuran: f.size } };
    d.pesan.push(tmp); chatFill(id, true);
    try {
      const data = await bacaBerkas(f), r = await api('berkas.unggah', { kasusId: id, nama: f.name, data });
      const i = d.pesan.indexOf(tmp); d.berkas.push(r.berkas); if (i >= 0) d.pesan[i] = r.pesan; toast('Berkas terkirim.', 'ok');
    } catch (e) { const i = d.pesan.indexOf(tmp); if (i >= 0) d.pesan.splice(i, 1); toast(e.message, 'err'); }
    chatFill(id, true); void ext;
  });
};
function saveBlob(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
const BLOBS = {};
async function berkasLihat(id, nama) {
  const el = openModal({ title: nama || 'Berkas', cls: 'md', body: '<div class="preview-box" id="pvb"><span class="spin" style="color:var(--primary)"></span></div>', foot: '<button type="button" class="btn ghost" data-act="modal-close">Tutup</button><button type="button" class="btn pri" id="pvdl" disabled>' + ic('download') + ' Unduh</button>' });
  try {
    let b = BLOBS[id];
    if (!b) { const r = await api('berkas.ambil', { id }); const bin = atob(r.data), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); b = BLOBS[id] = { blob: new Blob([u8], { type: r.mime }), nama: r.nama, mime: r.mime }; }
    const url = URL.createObjectURL(b.blob), box = $('#pvb', el); if (!box) return;
    if (/^image\//.test(b.mime)) box.innerHTML = '<img alt="' + esc(b.nama) + '" src="' + url + '">';
    else if (/pdf/.test(b.mime)) box.innerHTML = '<iframe title="' + esc(b.nama) + '" src="' + url + '"></iframe>';
    else box.innerHTML = '<div class="empty">' + ic('file-earmark-word') + '<b>Pratinjau tidak tersedia</b>Berkas Word dapat diunduh untuk dibuka.</div>';
    const dl = $('#pvdl', el); if (dl) { dl.disabled = false; dl.onclick = () => saveBlob(b.blob, b.nama); }
  } catch (e) { const box = $('#pvb', el); if (box) box.innerHTML = '<div class="empty">' + ic('exclamation-triangle') + '<b>Gagal memuat berkas</b>' + esc(e.message) + '</div>'; }
}
ACT['berkas-lihat'] = el => berkasLihat(el.dataset.id, el.dataset.n);
/* ulasan */
ACT.review = el => {
  const id = el.dataset.id; let nilai = 0;
  const m = openModal({ title: 'Beri Ulasan', cls: 'sm', body: '<p class="mut tc">Bagaimana konsultasi Anda dengan lawyer?</p><div class="starpick" id="sp" role="radiogroup" aria-label="Nilai">' + [1, 2, 3, 4, 5].map(i => '<button type="button" role="radio" aria-checked="false" aria-label="' + i + ' bintang" data-star="' + i + '">' + ic('star-fill') + '</button>').join('') + '</div><div class="fg"><label for="kom">Komentar (opsional)</label><textarea class="in" id="kom" maxlength="500" rows="3" placeholder="Tulis pengalaman Anda"></textarea></div><div class="err" id="rv-err" role="alert"></div>', foot: '<button type="button" class="btn ghost" data-act="modal-close">Nanti</button><button type="button" class="btn pri" id="rv-ok">Kirim Ulasan</button>' });
  $('#sp', m).addEventListener('click', e => { const b = e.target.closest('[data-star]'); if (!b) return; nilai = +b.dataset.star; $$('#sp button', m).forEach(x => { const on = +x.dataset.star <= nilai; x.classList.toggle('on', on); x.setAttribute('aria-checked', +x.dataset.star === nilai); }); });
  $('#rv-ok', m).addEventListener('click', async () => {
    if (!nilai) { $('#rv-err', m).textContent = 'Pilih nilai 1 sampai 5 bintang.'; return; }
    const k = S.kasus.find(x => x.id === id), kom = $('#kom', m).value.trim(); if (k) k.ulasan = true; closeModal(); toast('Terima kasih atas ulasan Anda!', 'ok');
    if (S.route === 'chat') chatBarIfChanged(id); softRender();
    try { await api('ulasan.tambah', { kasusId: id, nilai, komentar: kom }); refreshData(true); } catch (e) { if (k) k.ulasan = false; toast(e.message, 'err'); softRender(); if (S.route === 'chat') chatBarIfChanged(id); }
  });
};

/* =====================================================================
   LAYAR WARGA
   ===================================================================== */
const tbar = (title, right) => '<div class="tb"><button type="button" class="ib" data-act="back" aria-label="Kembali">' + ic('arrow-left') + '</button><h1>' + esc(title) + '</h1>' + (right || '') + '</div>';
const sech = (t, lnk, act, r) => '<div class="sec-h"><h2>' + t + '</h2>' + (lnk ? '<button type="button" class="lnk" data-act="' + act + '"' + (r ? ' data-r="' + r + '"' : '') + '>' + lnk + ' ' + ic('arrow-right') + '</button>' : '') + '</div>';
const empty = (i, t, s) => '<div class="empty">' + ic(i) + '<b>' + t + '</b>' + (s || '') + '</div>';
function homeHeader() {
  const t = S.tema;
  return '<header class="hd"><div class="brand"><span class="logo"><img src="' + esc(logoSrc()) + '" alt="Logo"></span><div><b>' + esc(t.identitas.namaApp) + '</b><small>' + esc(t.identitas.tagline) + '</small></div><span class="grow"></span><button type="button" class="ib light" data-act="tab" data-r="profil" aria-label="Profil saya">' + ic('person-fill') + '</button></div></header>' +
    '<div class="card greet"><div style="min-width:0"><small>' + esc(t.beranda.sambutan) + '</small><h2>' + esc(S.user.nama) + '</h2></div><button type="button" class="ib light bellb" data-act="tab" data-r="notif" aria-label="Notifikasi">' + ic('bell') + '<span class="badge hide" data-nb></span></button></div>';
}
const ROUTE_ACT = { kons: 'kons', dok: 'dok', art: 'artikel', artikel: 'artikel' };
function lwCard(l, kid) {
  const kn = l.kategori.map(id => katById(id).nama);
  return '<article class="card lw"><button type="button" class="lw-top" style="background:none;border:0;padding:0;text-align:left;width:100%" data-act="nav" data-r="lawyer" data-id="' + esc(l.id) + '" data-k="' + esc(kid || '') + '" aria-label="Lihat profil ' + esc(l.nama) + '">' + avatar(l.nama, l.foto, 56, l.tersedia) +
    '<div style="min-width:0"><b>' + esc(l.nama) + '</b><small>' + esc(l.spesialisasi[0] || kn[0] || '') + '</small><small>' + stars(l.rating) + ' <b>' + (l.rating ? l.rating.toFixed(1) : '-') + '</b>/5 (' + l.jumlahUlasan + ')</small></div></button>' +
    '<div class="lw-meta"><span class="tag">' + l.pengalaman + ' Thn Praktek</span><span class="tag">' + l.jumlahKasus + ' Kasus Selesai</span></div>' +
    (l.tersedia ? '<button type="button" class="btn pri wide" data-act="konsul" data-id="' + esc(l.id) + '" data-k="' + esc(kid || '') + '">' + ic('chat-dots') + ' Konsultasi</button>' : '<button type="button" class="btn out wide" disabled>Sedang Tidak Tersedia</button>') + '</article>';
}
function artRow(a) {
  const k = katById(a.kategoriId);
  return '<button type="button" class="card ar" data-act="nav" data-r="artikel-d" data-id="' + esc(a.id) + '"><span class="th">' + (a.gambar ? '<img src="' + esc(a.gambar) + '" alt="" loading="lazy" data-hide="1">' : ic('journal-text')) + '</span><span style="min-width:0"><span class="tag m">' + esc(k.nama) + '</span><h3>' + esc(a.judul) + '</h3><small>' + tgl(a.tanggal) + ' · ' + esc(a.penulis) + '</small></span></button>';
}
R.home = { role: 'warga', nav: 'home', data: false, v() {
  const t = S.tema, b = t.beranda;
  if (!S.loaded) return homeHeader() + '<div class="sec">' + sk(190) + '</div><div class="sec">' + sk(100) + '</div><div class="sec">' + sk(150) + '</div>';
  const lw = S.pengacara.filter(l => l.tampil).sort((a, c) => c.rating - a.rating || c.jumlahUlasan - a.jumlahUlasan).slice(0, b.jumlahLawyer);
  const ar = S.artikel.filter(a => a.tampil).slice(0, b.jumlahArtikel), bn = b.banner ? S.banner : [];
  let h = homeHeader();
  if (bn.length) h += '<div class="car" id="car"><div class="car-in" id="carIn">' + bn.map(x => '<div class="slide' + (x.gambar ? ' img' : '') + '">' + (x.gambar ? '<div class="bg" style="background-image:url(\'' + esc(x.gambar) + '\')"></div>' : '') + (x.label ? '<span><span class="tag">' + ic('lightning-charge-fill') + ' ' + esc(x.label) + '</span></span>' : '') + '<h3>' + esc(x.judul) + '</h3><p>' + esc(x.deskripsi) + '</p><div style="margin-top:auto"><button type="button" class="btn gold" data-act="banner-go" data-t="' + esc(x.tautan) + '">Konsultasi Sekarang ' + ic('arrow-right') + '</button></div></div>').join('') + '</div></div>' + (bn.length > 1 ? '<div class="car-dots" id="carDots">' + bn.map((x, i) => '<i class="' + (i ? '' : 'on') + '"></i>').join('') + '</div>' : '');
  const mc = t.menuCepat.filter(m => m.tampil);
  if (mc.length) h += '<section class="sec">' + sech('Menu Cepat') + '<div class="qm">' + mc.map(m => '<button type="button" class="card" data-act="banner-go" data-t="' + m.id + '"><span class="ico">' + ic(m.ikon) + '</span>' + esc(m.label) + '<small>' + esc(m.sub) + '</small></button>').join('') + '</div></section>';
  if (b.lawyer) h += '<section class="sec">' + sech('Rekomendasi Lawyer <span class="dot" aria-hidden="true"></span>', 'Lihat Semua (' + S.pengacara.filter(l => l.tampil).length + ')', 'nav', 'kons') + (lw.length ? '<div class="hscroll">' + lw.map(l => lwCard(l, '')).join('') + '</div>' : empty('people', 'Belum ada lawyer')) + '</section>';
  if (b.artikel) h += '<section class="sec">' + sech('Artikel Hukum Terkini', 'Lainnya', 'tab', 'artikel') + (ar.length ? '<div class="lwl">' + ar.map(artRow).join('') + '</div>' : empty('journal-text', 'Belum ada artikel')) + '</section>';
  if (b.infoGratis) h += '<div class="card free"><span class="ico">' + ic('shield-check') + '</span><div><b>100% Bebas Biaya</b> <span class="tag">Gratis</span><p>Layanan konsultasi dan pengaduan ini tanpa pungutan biaya sesuai amanat UU No. 16 Tahun 2011 tentang Bantuan Hukum.</p></div></div>';
  return '<div class="fade">' + h + '</div>';
}, after() { carStart(); } };
ACT['banner-go'] = el => { const t = el.dataset.t; if (t === 'dok') go('dok'); else if (t === 'art' || t === 'artikel') tab('artikel'); else go('kons'); };
function carStart() {
  const c = $('#carIn'); if (!c) return; const n = c.children.length; if (n < 2) return; let i = 0;
  const set = k => { i = (k + n) % n; c.style.transform = 'translateX(-' + (i * 100) + '%)'; $$('#carDots i').forEach((d, j) => d.classList.toggle('on', j === i)); };
  T.car = setInterval(() => set(i + 1), 5200);
  let x0 = null; const car = $('#car'); car.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  car.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { set(i + (dx < 0 ? 1 : -1)); clearInterval(T.car); } x0 = null; }, { passive: true });
}
/* ---- konsultasi ---- */
R.kons = { role: 'warga', nav: 'home', data: true, v() {
  const ks = S.kategori.filter(k => k.aktif);
  return tbar('Konsultasi Hukum') + '<div class="pad fade"><p class="mut" style="margin-bottom:14px">Pilih bidang hukum sesuai masalah Anda, lalu pilih lawyer yang akan mendampingi. Layanan ini <b>gratis</b>.</p>' + (ks.length ? '<div class="catgrid">' + ks.map(k => { const n = S.pengacara.filter(l => l.tampil && l.kategori.indexOf(k.id) >= 0).length; return '<button type="button" class="card catc" data-act="nav" data-r="lawyers" data-id="' + esc(k.id) + '"><span class="ico" style="background:color-mix(in srgb,' + esc(k.warna) + ' 14%,#fff);color:' + esc(k.warna) + '">' + ic(k.ikon) + '</span><b>' + esc(k.nama) + '</b><small>' + esc(k.deskripsi) + '</small><small><b>' + n + '</b> lawyer</small></button>'; }).join('') + '</div>' : empty('folder', 'Belum ada kategori')) + '</div>';
} };
R.lawyers = { role: 'warga', nav: 'home', data: true, v(p) {
  const k = katById(p.id), q = (S.ui.lq || '').toLowerCase();
  return tbar(k.nama) + '<div class="pad"><div class="search"><span class="bi bi-search"></span><input class="in" type="search" data-in="lw-q" placeholder="Cari nama lawyer atau keahlian" aria-label="Cari lawyer" value="' + esc(S.ui.lq || '') + '"></div><div id="lwList" class="lwl fade" style="margin-top:14px">' + lwList(p.id, q) + '</div></div>';
}, after() { } };
function lwList(kid, q) {
  const l = S.pengacara.filter(x => x.tampil && x.kategori.indexOf(kid) >= 0 && (!q || (x.nama + ' ' + x.spesialisasi.join(' ')).toLowerCase().indexOf(q) >= 0)).sort((a, b) => (b.tersedia - a.tersedia) || b.rating - a.rating);
  return l.length ? l.map(x => lwCard(x, kid)).join('') : empty('search', 'Lawyer tidak ditemukan', 'Coba kata kunci lain.');
}
IN['lw-q'] = debounce(el => { S.ui.lq = el.value; const e = $('#lwList'); if (e) e.innerHTML = lwList(S.params.id, el.value.toLowerCase()); }, 150);
ACT.konsul = el => { const l = lwById(el.dataset.id); if (!l) return; go('rincian', { id: l.id, k: el.dataset.k || l.kategori.filter(id => katById(id).aktif !== false)[0] || l.kategori[0] }); };
R.lawyer = { role: 'warga', nav: 'home', data: true, v(p) {
  const l = lwById(p.id); if (!l) return tbar('Lawyer') + empty('person-x', 'Lawyer tidak ditemukan');
  const rv = S.ulasan.filter(u => u.pengacaraId === l.id).slice(0, 5);
  return tbar('Profil Lawyer') + '<div class="pad fade"><div class="card cp tc">' + '<div style="display:flex;justify-content:center;margin-bottom:10px">' + avatar(l.nama, l.foto, 96, l.tersedia) + '</div><h2>' + esc(l.nama) + '</h2><div style="margin:8px 0;display:flex;gap:6px;justify-content:center;flex-wrap:wrap">' + l.kategori.map(id => '<span class="tag m">' + esc(katById(id).nama) + '</span>').join('') + '</div><span class="pill ' + (l.tersedia ? 's-ok' : 's-off') + '">' + (l.tersedia ? 'Tersedia' : 'Sedang Tidak Tersedia') + '</span>' +
    '<div class="stat3" style="margin-top:14px"><div><b>' + l.pengalaman + ' th</b><small>Pengalaman</small></div><div><b>' + l.jumlahKasus + '</b><small>Kasus Selesai</small></div><div><b>' + (l.rating ? l.rating.toFixed(1) : '-') + '</b><small>Rating (' + l.jumlahUlasan + ')</small></div></div></div>' +
    (l.bio ? '<div class="card cp" style="margin-top:12px"><h3 style="font-size:1rem;margin-bottom:6px">Tentang</h3><p class="mut" style="font-size:.9rem">' + esc(l.bio) + '</p></div>' : '') +
    (l.spesialisasi.length ? '<div class="card cp" style="margin-top:12px"><h3 style="font-size:1rem;margin-bottom:8px">Spesialisasi</h3><div class="lw-meta">' + l.spesialisasi.map(s => '<span class="tag m" style="text-transform:none">' + esc(s) + '</span>').join('') + '</div></div>' : '') +
    (l.pendidikan.length ? '<div class="card cp" style="margin-top:12px"><h3 style="font-size:1rem;margin-bottom:8px">Pendidikan</h3>' + l.pendidikan.map(s => '<div style="display:flex;gap:8px;margin-bottom:4px;font-size:.88rem">' + ic('mortarboard', '') + '<span>' + esc(s) + '</span></div>').join('') + '</div>' : '') +
    '<div class="card cp" style="margin-top:12px"><h3 style="font-size:1rem;margin-bottom:8px">Ulasan Terbaru</h3>' + (rv.length ? rv.map(u => '<div style="padding:10px 0;border-bottom:1px solid var(--border)"><div style="display:flex;gap:10px;align-items:center">' + avatar(u.nama, '', 34) + '<div><b style="font-size:.86rem">' + esc(u.nama) + '</b><div>' + stars(u.nilai) + '</div></div></div>' + (u.komentar ? '<p class="mut" style="font-size:.86rem;margin-top:6px">' + esc(u.komentar) + '</p>' : '') + '</div>').join('') : '<p class="mut sm">Belum ada ulasan.</p>') + '</div></div>' +
    '<div class="sticky-cta">' + (l.tersedia ? '<button type="button" class="btn pri wide" data-act="konsul" data-id="' + esc(l.id) + '" data-k="' + esc(p.k || '') + '">Mulai Konsultasi</button>' : '<button type="button" class="btn out wide" disabled>Sedang Tidak Tersedia</button>') + '</div>';
} };
R.rincian = { role: 'warga', nav: 'home', data: true, full: true, noSoft: true, v(p) {
  const l = lwById(p.id); if (!l) return tbar('Rincian') + empty('person-x', 'Lawyer tidak ditemukan');
  const kats = l.kategori.map(katById).filter(k => k.aktif !== false), cur = p.k || (kats[0] && kats[0].id), draft = LS.g('slbh_dr_' + l.id) || '';
  return tbar('Rincian Konsultasi') + '<div class="pad fade"><div class="card cp" style="display:flex;gap:12px;align-items:center">' + avatar(l.nama, l.foto, 56, l.tersedia) + '<div><b>' + esc(l.nama) + '</b><div class="mut sm">' + stars(l.rating) + ' ' + (l.rating ? l.rating.toFixed(1) : '-') + '</div></div></div>' +
    '<div class="fg" style="margin-top:16px"><label>Kategori</label><div class="chips" id="rkat">' + kats.map(k => '<button type="button" class="chip' + (k.id === cur ? ' on' : '') + '" data-act="rkat" data-id="' + esc(k.id) + '">' + esc(k.nama) + '</button>').join('') + '</div></div>' +
    '<form data-form="rincian" novalidate><input type="hidden" name="kat" value="' + esc(cur) + '"><div class="fg"><label for="ring">Ringkasan Masalah <span class="rq">*</span></label><textarea class="in" id="ring" name="ring" rows="7" maxlength="500" data-in="ring" placeholder="Ceritakan masalah hukum Anda: apa yang terjadi, kapan, dan siapa yang terlibat.">' + esc(draft) + '</textarea><div style="display:flex;justify-content:space-between"><div class="err" data-err="ring" role="alert"></div><span class="hint" id="rc">' + draft.length + '/500 (minimal 50)</span></div></div>' +
    '<div class="card cp" style="background:var(--accent-light);display:flex;gap:10px;font-size:.84rem;margin-bottom:14px">' + ic('shield-check') + '<span>Konsultasi ini <b>gratis</b> dan dijaga kerahasiaannya sesuai kode etik advokat.</span></div><div class="err form-err" id="ferr" role="alert"></div><button class="btn pri wide" type="submit" id="rsub">Mulai Konsultasi</button></form></div>';
} };
ACT.rkat = el => { $$('#rkat .chip').forEach(c => c.classList.toggle('on', c === el)); const f = $('form[data-form=rincian]'); f.kat.value = el.dataset.id; };
IN.ring = el => { const n = el.value.length; $('#rc').textContent = n + '/500' + (n < 50 ? ' (minimal 50)' : ''); LS.s('slbh_dr_' + S.params.id, el.value); };
FORM.rincian = async f => {
  const ring = f.ring.value.trim(), l = lwById(S.params.id), kat = katById(f.kat.value);
  if (ring.length < 50) { showErrs(f, { ring: 'Ringkasan minimal 50 karakter (sekarang ' + ring.length + ').' }); return; }
  if (!l || !l.tersedia) { ferr(f, 'Lawyer sedang tidak tersedia.'); return; }
  const now = new Date().toISOString(), tid = 'tmp_' + uid();
  const tmp = { id: tid, kode: 'Menyinkronkan...', pelaporId: S.user.id, pelapor: { nama: S.user.nama, email: S.user.email, noHp: S.user.noHp, domisili: S.user.domisili, foto: S.user.foto }, pengacaraId: l.id, pengacaraUserId: l.userId, pengacara: { nama: l.nama, foto: l.foto }, kategoriId: kat.id, kategori: kat.nama, ringkasan: ring, status: 'Baru', dibuat: now, diperbarui: now, ulasan: false, _tmp: true };
  S.kasus.unshift(tmp);
  S.detail[tid] = { kasus: tmp, loaded: true, berkas: [], riwayat: [], pesan: [{ id: 'tmp_s' + uid(), kasusId: tid, pengirimId: '', isi: 'Konsultasi dimulai. Layanan bantuan hukum ini gratis dan dijaga kerahasiaannya.', waktu: now, dibaca: true, tipe: 'sistem', ref: '' }, { id: 'tmp_m' + uid(), kasusId: tid, pengirimId: S.user.id, isi: ring, waktu: new Date(Date.now() + 1).toISOString(), dibaca: false, tipe: 'teks', ref: '' }] };
  S.stack = [{ route: 'home', params: {} }]; go('chat', { id: tid }, { replace: 1 });
  try {
    const r = await api('kasus.buat', { kategoriId: kat.id, pengacaraId: l.id, ringkasan: ring }), real = r.kasus;
    LS.d('slbh_dr_' + l.id); const i = S.kasus.findIndex(x => x.id === tid); if (i >= 0) S.kasus[i] = real; else S.kasus.unshift(real);
    delete S.detail[tid]; S.detail[real.id] = { kasus: real, pesan: [], berkas: [], riwayat: [], loaded: false };
    if (S.route === 'chat' && S.params.id === tid) { S.params = { id: real.id }; render(); }
    toast('Konsultasi dimulai. Lawyer akan segera merespons.', 'ok'); refreshData(true);
  } catch (e) {
    S.kasus = S.kasus.filter(x => x.id !== tid); delete S.detail[tid]; toast(e.message, 'err');
    if (S.route === 'chat' && S.params.id === tid) { S.stack = []; go('rincian', { id: l.id, k: kat.id }, { back: 1 }); }
  }
};
const chatHead = k => !k ? '' : '<button type="button" class="ib light" data-act="back" aria-label="Kembali">' + ic('arrow-left') + '</button><div class="who">' + avatar(k.pengacara.nama, k.pengacara.foto, 40) + '<div style="min-width:0"><b>' + esc(k.pengacara.nama) + '</b><small>' + esc(k.kategori) + ' · ' + esc(k.kode) + '</small></div></div>' + pill(k.status);
R.chat = { role: 'warga', nav: 'home', full: true, noSoft: true, v(p) {
  const d = getDet(p.id), k = d.kasus || S.kasus.find(x => x.id === p.id);
  if (!k && S.loaded) return tbar('Obrolan') + empty('chat-dots', 'Konsultasi tidak ditemukan');
  return '<div class="chatpage"><header class="chat-hd" id="chead">' + chatHead(k) + '</header>' + chatHTML(p.id) + '</div>';
}, after(p) { chatMount(p.id); } };
/* ---- riwayat & notifikasi ---- */
function kasusCard(k) {
  const unread = S.notifikasi.some(n => n.kasusId === k.id && n.jenis === 'pesan' && !n.dibaca);
  return '<button type="button" class="card list-i' + (unread ? ' un' : '') + '" data-act="buka-kasus" data-id="' + esc(k.id) + '">' + avatar(k.pengacara.nama, k.pengacara.foto, 44) + '<span style="flex:1;min-width:0"><b style="display:block;font-size:.92rem">' + esc(k.pengacara.nama) + '</b><span class="mut sm" style="display:block">' + esc(k.kategori) + ' · ' + esc(k.kode) + '</span><span class="mut sm" style="display:block;margin-bottom:6px">' + tgl(k.diperbarui) + ' · ' + jam(k.diperbarui) + '</span>' + pill(k.status) + (k.status === 'Selesai' && !k.ulasan ? ' <span class="tag" style="margin-left:4px">Beri ulasan</span>' : '') + '</span></button>';
}
ACT['buka-kasus'] = el => { const k = S.kasus.find(x => x.id === el.dataset.id); if (k) go('chat', { id: k.id }); };
const NIKON = { 'kasus-baru': 'inbox', 'tanda-terima': 'check-circle', pesan: 'chat-dots', status: 'arrow-repeat', ulasan: 'star', berkas: 'paperclip', info: 'info-circle', usulan: 'person-badge' };
function notifList() {
  const l = S.notifikasi; if (!l.length) return empty('bell-slash', 'Belum ada notifikasi', 'Kabar terbaru tentang konsultasi Anda akan muncul di sini.');
  return '<div class="lwl">' + l.map(n => '<button type="button" class="card list-i' + (n.dibaca ? '' : ' un') + '" data-act="notif-open" data-id="' + esc(n.id) + '"><span class="nico">' + ic(NIKON[n.jenis] || 'bell') + '</span><span style="flex:1;min-width:0;padding-right:14px"><b style="display:block;font-size:.9rem">' + esc(n.judul) + '</b><span class="mut" style="display:block;font-size:.84rem">' + esc(n.isi) + '</span><span class="mut sm">' + rel(n.waktu) + '</span></span></button>').join('') + '</div>';
}
R.notif = { role: 'warga', nav: 'notif', data: true, v() {
  const tb = S.ui.nt || 'notif', ks = S.kasus.slice().sort((a, b) => a.diperbarui < b.diperbarui ? 1 : -1);
  return '<div class="pad fade"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h1 style="font-size:1.35rem;color:var(--primary-dark)">Notifikasi</h1>' + (S.notifikasi.some(n => !n.dibaca) ? '<button type="button" class="btn ghost sm" data-act="notif-all">' + ic('check2-all') + ' Tandai dibaca</button>' : '') + '</div><div class="seg" role="tablist" style="margin-bottom:14px"><button type="button" class="' + (tb === 'notif' ? 'on' : '') + '" data-act="nt" data-t="notif">Notifikasi</button><button type="button" class="' + (tb === 'riwayat' ? 'on' : '') + '" data-act="nt" data-t="riwayat">Konsultasi Saya</button></div>' +
    (tb === 'notif' ? notifList() : (ks.length ? '<div class="lwl">' + ks.map(kasusCard).join('') + '</div>' : empty('chat-square-text', 'Belum ada konsultasi', 'Mulai konsultasi pertama Anda dari Beranda.'))) + '</div>';
} };
R.riwayat = { role: 'warga', nav: 'notif', data: true, v() { S.ui.nt = 'riwayat'; return R.notif.v(); } };
ACT.nt = el => { S.ui.nt = el.dataset.t; render(); };
function markRead(ids) {
  const ch = []; S.notifikasi.forEach(n => { if (ids.indexOf(n.id) >= 0 && !n.dibaca) { n.dibaca = true; ch.push(n); } }); if (!ch.length) return; updateBadges(); saveCache();
  api('notif.baca', { ids: ch.map(n => n.id) }).catch(e => { ch.forEach(n => { n.dibaca = false; }); updateBadges(); if (e.code !== 'SESI') toast('Gagal menyimpan status baca.', 'err'); });
}
ACT['notif-open'] = el => {
  const n = S.notifikasi.find(x => x.id === el.dataset.id); if (!n) return; markRead([n.id]);
  const k = S.kasus.find(x => x.id === n.kasusId);
  if (isStaff()) { if (k) go('s-kasus-d', { id: k.id }); else softRender(); return; }
  if (k && n.jenis === 'ulasan' && k.status === 'Selesai' && !k.ulasan) { softRender(); ACT.review({ dataset: { id: k.id } }); return; }
  if (k) go('chat', { id: k.id }); else softRender();
};
ACT['notif-all'] = () => { markRead(S.notifikasi.map(n => n.id)); softRender(); };
/* ---- artikel ---- */
function artList() {
  const a = S.ui.ar, q = a.q.toLowerCase();
  const l = S.artikel.filter(x => x.tampil && (!a.kat || x.kategoriId === a.kat) && (!q || (x.judul + ' ' + x.ringkasan).toLowerCase().indexOf(q) >= 0));
  return l.length ? '<div class="lwl">' + l.map(artRow).join('') + '</div>' : empty('journal-x', 'Artikel tidak ditemukan', 'Coba kata kunci atau kategori lain.');
}
R.artikel = { role: 'warga', nav: 'artikel', data: true, noSoft: false, v() {
  const a = S.ui.ar;
  return '<div class="pad fade"><h1 style="font-size:1.35rem;color:var(--primary-dark);margin-bottom:12px">Artikel Hukum</h1><div class="search"><span class="bi bi-search"></span><input class="in" type="search" data-in="ar-q" placeholder="Cari artikel hukum" aria-label="Cari artikel" value="' + esc(a.q) + '"></div><div class="chips" style="margin:12px 0" id="arChips">' + '<button type="button" class="chip' + (!a.kat ? ' on' : '') + '" data-act="ar-kat" data-id="">Semua</button>' + S.kategori.filter(k => k.aktif).map(k => '<button type="button" class="chip' + (a.kat === k.id ? ' on' : '') + '" data-act="ar-kat" data-id="' + esc(k.id) + '">' + esc(k.nama) + '</button>').join('') + '</div><div id="arList">' + artList() + '</div></div>';
} };
IN['ar-q'] = debounce(el => { S.ui.ar.q = el.value; const e = $('#arList'); if (e) e.innerHTML = artList(); }, 150);
ACT['ar-kat'] = el => { S.ui.ar.kat = el.dataset.id; $$('#arChips .chip').forEach(c => c.classList.toggle('on', c === el)); $('#arList').innerHTML = artList(); };
R['artikel-d'] = { role: 'warga', nav: 'artikel', data: true, v(p) {
  const a = S.artikel.find(x => x.id === p.id); if (!a) return tbar('Artikel') + empty('journal-x', 'Artikel tidak ditemukan'); const k = katById(a.kategoriId);
  return tbar('Artikel Hukum', '<button type="button" class="ib" data-act="share" data-id="' + esc(a.id) + '" aria-label="Bagikan artikel">' + ic('share') + '</button>') + '<div class="hero-img">' + (a.gambar ? '<img src="' + esc(a.gambar) + '" alt="' + esc(a.judul) + '" data-hide="1">' : ic('journal-text')) + '</div><div class="pad fade"><span class="tag m">' + esc(k.nama) + '</span><h1 style="font-size:1.4rem;margin:8px 0 6px;line-height:1.3">' + esc(a.judul) + '</h1><p class="mut sm" style="margin-bottom:14px">' + tgl(a.tanggal) + ' · ' + esc(a.penulis) + ' · ' + a.menit + ' menit baca</p><div class="art-body">' + md(a.isi) + '</div></div>';
} };
ACT.share = async el => {
  const a = S.artikel.find(x => x.id === el.dataset.id); if (!a) return; const txt = a.judul + ' — ' + a.ringkasan;
  try { if (navigator.share) { await navigator.share({ title: a.judul, text: txt }); return; } } catch (e) { return; }
  try { await navigator.clipboard.writeText(txt); toast('Ringkasan artikel disalin.', 'ok'); } catch (e) { toast('Bagikan tidak didukung di perangkat ini.', 'err'); }
};
/* ---- dokumen hukum ---- */
const DKICON = [[/kontrak|perjanjian/i, 'file-earmark-ruled'], [/kuasa/i, 'person-check'], [/pernyataan/i, 'file-earmark-check'], [/permohonan/i, 'envelope']];
const dkIcon = n => { for (const x of DKICON) if (x[0].test(n)) return x[1]; return 'file-earmark-text'; };
function tplCats() { const m = {}; S.templates.filter(t => t.tampil).forEach(t => { m[t.kategori] = (m[t.kategori] || 0) + 1; }); return Object.keys(m).map(k => ({ nama: k, n: m[k] })); }
function tplCard(t) { return '<div class="card cp"><div style="display:flex;gap:12px"><span class="nico">' + ic(dkIcon(t.kategori)) + '</span><div style="flex:1;min-width:0"><b>' + esc(t.nama) + '</b><p class="mut sm">' + esc(t.deskripsi) + '</p></div></div><div style="display:flex;gap:8px;margin-top:12px"><button type="button" class="btn out sm" style="flex:1" data-act="tpl-view" data-id="' + esc(t.id) + '">' + ic('eye') + ' Lihat</button><button type="button" class="btn pri sm" style="flex:1" data-act="tpl-dl" data-id="' + esc(t.id) + '">' + ic('download') + ' Download</button></div></div>'; }
function dokSearchList() { const q = S.ui.dk.q.toLowerCase(); const l = S.templates.filter(t => t.tampil && (t.nama + ' ' + t.deskripsi + ' ' + t.kategori).toLowerCase().indexOf(q) >= 0); return l.length ? '<div class="lwl">' + l.map(tplCard).join('') + '</div>' : empty('file-earmark-x', 'Dokumen tidak ditemukan'); }
R.dok = { role: 'warga', nav: 'home', data: true, v() {
  const cs = tplCats(), q = S.ui.dk.q;
  return tbar('Dokumen Hukum') + '<div class="pad fade"><div class="search"><span class="bi bi-search"></span><input class="in" type="search" data-in="dk-q" placeholder="Cari contoh dokumen" aria-label="Cari dokumen" value="' + esc(q) + '"></div><div id="dkBody" style="margin-top:14px">' + (q ? dokSearchList() : dokCats(cs)) + '</div></div>';
} };
function dokCats(cs) { return (cs.length ? '<div class="catgrid">' + cs.map(c => '<button type="button" class="card catc" data-act="nav" data-r="dokkat" data-t="' + esc(c.nama) + '"><span class="ico" style="background:var(--primary-light);color:var(--primary)">' + ic(dkIcon(c.nama)) + '</span><b>' + esc(c.nama) + '</b><small>' + c.n + ' dokumen</small></button>').join('') + '</div>' : empty('file-earmark', 'Belum ada template')) + '<div class="card cp" style="margin-top:16px;display:flex;gap:12px;align-items:center"><span class="nico">' + ic('cloud-upload') + '</span><div style="flex:1"><b>Unggah Bukti ke Kasus</b><p class="mut sm">Kirim foto, PDF, atau dokumen pendukung ke lawyer Anda.</p></div><button type="button" class="btn out sm" data-act="bukti">Unggah</button></div>'; }
IN['dk-q'] = debounce(el => { S.ui.dk.q = el.value; $('#dkBody').innerHTML = el.value ? dokSearchList() : dokCats(tplCats()); }, 150);
R.dokkat = { role: 'warga', nav: 'home', data: true, v(p) { const l = S.templates.filter(t => t.tampil && t.kategori === p.t); return tbar(p.t) + '<div class="pad fade">' + (l.length ? '<div class="lwl">' + l.map(tplCard).join('') + '</div>' : empty('file-earmark', 'Belum ada dokumen')) + '</div>'; } };
function tplDownload(t) {
  if (t.link) { const a = document.createElement('a'); a.href = t.link; a.download = t.nama; a.rel = 'noopener'; a.target = '_blank'; document.body.appendChild(a); a.click(); a.remove(); return; }
  const html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>' + esc(t.nama) + '</title><style>body{font-family:"Times New Roman",serif;font-size:12pt;line-height:1.5}</style></head><body><h2 style="text-align:center">' + esc(t.nama.toUpperCase()) + '</h2>' + String(t.isi || t.deskripsi).split('\n').map(l => '<p>' + (esc(l) || '&nbsp;') + '</p>').join('') + '</body></html>';
  saveBlob(new Blob(['﻿', html], { type: 'application/msword' }), t.nama + '.doc');
}
ACT['tpl-dl'] = el => { const t = S.templates.find(x => x.id === el.dataset.id); if (t) { tplDownload(t); toast('Dokumen diunduh.', 'ok'); } };
ACT['tpl-view'] = el => {
  const t = S.templates.find(x => x.id === el.dataset.id); if (!t) return;
  const m = openModal({ title: t.nama, cls: 'md', body: '<p class="mut sm" style="margin-bottom:10px">' + esc(t.deskripsi) + '</p>' + (t.isi ? '<div class="doc-text">' + esc(t.isi) + '</div>' : '<div class="empty">' + ic('file-earmark-text') + '<b>Pratinjau teks tidak tersedia</b>Dokumen ini dapat diunduh langsung.</div>'), foot: '<button type="button" class="btn ghost" data-act="modal-close">Tutup</button><button type="button" class="btn pri" data-dl>' + ic('download') + ' Download Dokumen</button>' });
  $('[data-dl]', m).onclick = () => { tplDownload(t); toast('Dokumen diunduh.', 'ok'); };
};
ACT.bukti = () => {
  const ks = S.kasus.filter(k => !k._tmp && k.status !== 'Ditutup'); if (!ks.length) { toast('Anda belum memiliki konsultasi aktif.', 'err'); return; }
  let file = null;
  const m = openModal({ title: 'Unggah Bukti', cls: 'md', body: '<div class="fg"><label for="bk">Pilih kasus</label><select class="in" id="bk">' + ks.map(k => '<option value="' + esc(k.id) + '">' + esc(k.kode + ' · ' + k.kategori) + '</option>').join('') + '</select></div><div class="fg"><label>Berkas (JPG, PNG, PDF, DOC, DOCX — maks. 10 MB)</label><button type="button" class="btn out wide" id="bkp">' + ic('paperclip') + ' Pilih berkas</button><div class="hint" id="bkn"></div></div><div class="err" id="bke" role="alert"></div>', foot: '<button type="button" class="btn ghost" data-act="modal-close">Batal</button><button type="button" class="btn pri" id="bko">Kirim</button>' });
  $('#bkp', m).onclick = () => pickFile('.jpg,.jpeg,.png,.pdf,.doc,.docx', f => { try { cekBerkas(f); file = f; $('#bkn', m).textContent = f.name + ' · ' + ukuran(f.size); $('#bke', m).textContent = ''; } catch (e) { file = null; $('#bke', m).textContent = e.message; } });
  $('#bko', m).onclick = async () => {
    if (!file) { $('#bke', m).textContent = 'Pilih berkas terlebih dahulu.'; return; } const b = $('#bko', m); busy(b, true, 'Mengunggah...');
    try { const id = $('#bk', m).value, data = await bacaBerkas(file), r = await api('berkas.unggah', { kasusId: id, nama: file.name, data }); const d = getDet(id); if (d.loaded) { d.berkas.push(r.berkas); d.pesan.push(r.pesan); } closeModal(); toast('Berkas terkirim ke lawyer.', 'ok'); } catch (e) { $('#bke', m).textContent = e.message; busy(b, false); }
  };
};
/* ---- profil ---- */
function profilCard() { const u = S.user; return '<div class="card cp" style="display:flex;gap:14px;align-items:center">' + avatar(u.nama, u.foto, 64) + '<div style="min-width:0"><h2 style="font-size:1.1rem">' + esc(u.nama) + '</h2><div class="mut sm" style="word-break:break-all">' + esc(u.email) + '</div>' + (u.noHp ? '<div class="mut sm">' + esc(u.noHp) + '</div>' : '') + '<span class="tag m" style="margin-top:6px">' + esc(PERAN_LBL[u.peran]) + '</span></div></div>'; }
R.profil = { role: 'warga', nav: 'profil', data: false, v() {
  const mi = (a, i, t) => '<button type="button" data-act="' + a + '">' + ic(i) + '<span>' + t + '</span>' + ic('chevron-right') + '</button>';
  return '<div class="pad fade"><h1 style="font-size:1.35rem;color:var(--primary-dark);margin-bottom:12px">Profil</h1>' + profilCard() + '<div class="card menu-l" style="margin-top:14px">' + mi('akun-edit', 'person-gear', 'Ubah Informasi Akun') + mi('sandi', 'key', 'Ubah Kata Sandi') + mi('riw', 'clock-history', 'Riwayat Konsultasi') + mi('nav-tentang', 'info-circle', 'Tentang Kami') + mi('nav-privasi', 'shield-lock', 'Kebijakan Privasi') + '</div><button type="button" class="btn out wide" style="margin-top:16px" data-act="logout">' + ic('box-arrow-right') + ' Keluar</button></div>';
} };
ACT.riw = () => { S.ui.nt = 'riwayat'; tab('notif'); };
ACT['nav-tentang'] = () => go('tentang'); ACT['nav-privasi'] = () => go('privasi');
R.tentang = { role: 'any', nav: 'profil', v() { return tbar('Tentang Kami') + '<div class="pad"><div class="card cp art-body">' + md(S.tema.tentang) + '</div></div>'; } };
R.privasi = { role: 'any', nav: 'profil', v() { return tbar('Kebijakan Privasi') + '<div class="pad"><div class="card cp art-body">' + md(S.tema.privasi) + '</div></div>'; } };
ACT.privasi = () => openModal({ title: 'Kebijakan Privasi', cls: 'md', body: '<div class="art-body">' + md(S.tema.privasi) + '</div>', foot: '<button type="button" class="btn pri" data-act="modal-close">Mengerti</button>' });
ACT['akun-edit'] = () => {
  const u = S.user;
  formModal({ title: 'Ubah Informasi Akun', top: '<div class="fg"><label>Email</label><input class="in" value="' + esc(u.email) + '" disabled><div class="hint">Email tidak dapat diubah.</div></div>', values: u,
    fields: [{ k: 'foto', t: 'image', l: 'Foto profil', jenis: 'foto' }, { k: 'nama', l: 'Nama lengkap', req: 1, minLen: 3, max: 80 }, { k: 'noHp', l: 'Nomor HP', t: 'tel', max: 20, h: 'Contoh: 081234567890' }, { k: 'domisili', l: 'Domisili', max: 100 }, { k: 'tglLahir', l: 'Tanggal lahir', t: 'date' }, { k: 'jk', l: 'Jenis kelamin', t: 'select', opts: [['', 'Tidak disebutkan'], ['Laki-laki', 'Laki-laki'], ['Perempuan', 'Perempuan']] }],
    async onSubmit(v) {
      if (v.noHp && !/^[0-9+\-\s]{8,20}$/.test(v.noHp)) throw new Error('Nomor telepon tidak valid.');
      const r = await api('akun.profil', { nama: v.nama, noHp: v.noHp, domisili: v.domisili, tglLahir: v.tglLahir, jk: v.jk, foto: v.foto }); S.user = r.user; saveCache(); toast('Profil diperbarui.', 'ok'); buildShell(); softRender();
    } });
};
ACT.sandi = () => {
  formModal({ title: 'Ubah Kata Sandi', fields: [{ k: 'lama', l: 'Kata sandi lama', t: 'password', req: 1, ac: 'current-password', max: 100 }, { k: 'baru', l: 'Kata sandi baru', t: 'password', req: 1, minLen: 8, ac: 'new-password', max: 100, h: 'Minimal 8 karakter.' }, { k: 'kon', l: 'Konfirmasi kata sandi baru', t: 'password', req: 1, ac: 'new-password', max: 100 }],
    async onSubmit(v) { if (v.baru !== v.kon) throw new Error('Konfirmasi kata sandi tidak cocok.'); await api('akun.sandi', { lama: v.lama, baru: v.baru }); toast('Kata sandi berhasil diubah.', 'ok'); } });
};

/* =====================================================================
   PANEL STAF (Pengacara, Admin, Super Admin)
   ===================================================================== */
const ph = (t, sub, acts) => '<div class="ph"><div><h2>' + esc(t) + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (acts ? '<div class="acts">' + acts + '</div>' : '') + '</div>';
const tbl = (cols, rows) => '<div class="card tbl-w"><table class="tbl"><thead><tr>' + cols.map(c => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div>';
const td = (l, h) => '<td data-l="' + l + '">' + h + '</td>';
function upsert(list, id, obj) { const i = list.findIndex(x => x.id === id); if (i >= 0) list[i] = Object.assign({}, list[i], obj, { id }); else list.unshift(Object.assign({}, obj, { id })); }
function laporan() {
  const ks = S.kasus.filter(k => !k._tmp), now = new Date(), pb = [];
  for (let i = 9; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1), key = d.getFullYear() + '-' + pad(d.getMonth() + 1); pb.push({ key, label: BLN[d.getMonth()], n: ks.filter(c => c.dibuat.substring(0, 7) === key).length, sekarang: i === 0 }); }
  const total = ks.length, pk = S.kategori.map(k => ({ nama: k.nama, n: ks.filter(c => c.kategoriId === k.id).length })).filter(x => x.n > 0).sort((a, b) => b.n - a.n);
  pk.forEach(x => { x.pct = total ? Math.round(x.n / total * 100) : 0; });
  const c = s => ks.filter(k => k.status === s).length, mine = S.user.peran === 'pengacara' ? S.user.pengacaraId : null;
  const rating = S.pengacara.filter(l => mine ? l.id === mine : l.tampil).map(l => ({ nama: l.nama, rating: l.rating, ulasan: l.jumlahUlasan })).sort((a, b) => b.rating - a.rating);
  const ins = [];
  if (pk[0]) ins.push('Kategori "' + pk[0].nama + '" paling banyak diadukan (' + pk[0].pct + '% dari ' + total + ' kasus).');
  const bi = pb[9].n, bl = pb[8].n;
  if (bl > 0) { const s = Math.round((bi - bl) / bl * 100); ins.push('Pengaduan bulan ini ' + (s >= 0 ? 'naik ' : 'turun ') + Math.abs(s) + '% dibanding bulan lalu.'); } else if (bi > 0) ins.push('Ada ' + bi + ' pengaduan baru bulan ini.');
  if (c('Baru') > 0) ins.push(c('Baru') + ' kasus berstatus Baru dan belum ditangani — segera tindak lanjuti.');
  const fin = c('Selesai') + c('Ditutup'); if (total) ins.push('Tingkat penyelesaian ' + Math.round(fin / total * 100) + '% (' + fin + ' dari ' + total + ' kasus).');
  return { total, baru: c('Baru'), tugas: c('Ditugaskan'), proses: c('Sedang Ditangani'), selesai: c('Selesai'), tutup: c('Ditutup'), pb, pk, rating, ins };
}
const kpi = (l, v, i, cls, sub) => '<div class="card kpi ' + (cls || '') + '"><small>' + l + '</small><span class="ki">' + ic(i) + '</span><b>' + v + '</b>' + (sub ? '<span>' + sub + '</span>' : '') + '</div>';
function kasusRows(list, clickable) {
  return list.map(k => '<tr class="cl" data-act="nav" data-r="s-kasus-d" data-id="' + esc(k.id) + '" tabindex="0">' + td('Kode', '<b>' + esc(k.kode) + '</b>') + td('Pelapor', '<div class="who">' + avatar(k.pelapor.nama, k.pelapor.foto, 32) + '<div><b>' + esc(k.pelapor.nama) + '</b></div></div>') + td('Kategori', '<span class="tag m">' + esc(k.kategori) + '</span>') + td('Lawyer', esc(k.pengacara.nama)) + td('Status', pill(k.status)) + td('Diperbarui', '<span class="mut sm">' + rel(k.diperbarui) + '</span>') + '</tr>').join('');
}
const KCOLS = ['Kode', 'Pelapor', 'Kategori', 'Lawyer', 'Status', 'Diperbarui'];
function usulanCards() {
  const u = S.pengacara.filter(l => l.usulan); if (!u.length) return '<p class="mut sm">Tidak ada usulan perubahan profil.</p>';
  return u.map(l => '<div class="sub-card"><div style="display:flex;gap:10px;align-items:center">' + avatar(l.nama, l.foto, 40) + '<div style="flex:1;min-width:0"><b>' + esc(l.nama) + '</b><div class="mut sm">Usulan ' + rel(l.usulanWaktu) + '</div></div><button type="button" class="btn out sm" data-act="lw-tinjau" data-id="' + esc(l.id) + '">Tinjau</button></div></div>').join('');
}
R['s-dash'] = { role: 'staff', title: 'Dashboard', nav: 's-dash', data: true, v() {
  const L = laporan(), adm = isAdmin(), me = S.pengacara.find(l => l.id === S.user.pengacaraId);
  const recent = S.kasus.filter(k => !k._tmp).slice().sort((a, b) => a.diperbarui < b.diperbarui ? 1 : -1).slice(0, 5);
  return '<div class="fade">' + ph(adm ? 'Pusat Kendali Perkara' : 'Halo, ' + S.user.nama.split(',')[0], adm ? 'Pantau seluruh pengaduan, penugasan lawyer, dan konten aplikasi.' : 'Ringkasan kasus yang Anda tangani.', adm ? '<button type="button" class="btn out" data-act="export-csv">' + ic('download') + ' Ekspor Rekap</button><button type="button" class="btn pri" data-act="snav" data-r="s-kasus">' + ic('folder2-open') + ' Kelola Kasus</button>' : '<button type="button" class="btn pri" data-act="snav" data-r="s-kasus">' + ic('folder2-open') + ' Kasus Saya</button>') +
    (me ? '<div class="card cp" style="margin-bottom:16px;display:flex;align-items:center;gap:14px;flex-wrap:wrap"><div style="flex:1;min-width:200px"><b>Status ketersediaan</b><div class="mut sm">Warga hanya dapat memilih Anda saat statusnya tersedia.</div></div><label class="sw-row" style="gap:10px"><span id="avl">' + (me.tersedia ? 'Tersedia' : 'Tidak tersedia') + '</span><span class="sw"><input type="checkbox" data-chg="avail" ' + (me.tersedia ? 'checked' : '') + ' aria-label="Ketersediaan"><i></i></span></label></div>' : '') +
    '<div class="kpis">' + kpi('Total Pengaduan', L.total, 'folder2', '') + kpi('Kasus Baru', L.baru, 'bell', L.baru ? 'g' : '', L.baru ? 'Butuh tindakan segera' : 'Semua tertangani') + kpi('Sedang Ditangani', L.proses + L.tugas, 'hourglass-split', 'i', L.tugas + ' menunggu penanganan') + kpi('Selesai', L.selesai + L.tutup, 'patch-check', 's', L.total ? Math.round((L.selesai + L.tutup) / L.total * 100) + '% tuntas' : '') + (adm ? kpi('Lawyer Aktif', S.pengacara.filter(l => l.tampil).length, 'person-badge', '') : '') + '</div>' +
    '<div class="grid2"><div class="card ct"><div class="eyebrow">Statistik</div><h3>Pengaduan per Bulan</h3>' + barChart(L.pb) + (L.ins.length ? '<div class="ins">' + L.ins.map(x => '<div>' + ic('lightbulb') + '<span>' + esc(x) + '</span></div>').join('') + '</div>' : '') + '</div><div class="card ct"><div class="eyebrow">Distribusi</div><h3>Proporsi Bidang Perkara</h3>' + donut(L.pk, L.total) + '</div></div>' +
    '<div class="' + (adm ? 'two' : '') + '"><div><h3 style="margin-bottom:10px">Kasus Terbaru</h3>' + (recent.length ? tbl(KCOLS, [kasusRows(recent)]) : '<div class="card empty">' + ic('inbox') + '<b>Belum ada kasus</b></div>') + '</div>' + (adm ? '<div><h3 style="margin-bottom:10px">Moderasi Profil Lawyer</h3><div class="card cp">' + usulanCards() + '</div></div>' : '') + '</div></div>';
} };
IN.avail = null;
document.addEventListener('change', e => {
  const t = e.target; if (t.dataset && t.dataset.chg === 'avail') {
    const l = S.pengacara.find(x => x.id === S.user.pengacaraId); if (!l) return; const v = t.checked, old = l.tersedia; l.tersedia = v; const s = $('#avl'); if (s) s.textContent = v ? 'Tersedia' : 'Tidak tersedia'; saveCache();
    api('lawyer.ketersediaan', { tersedia: v }).then(() => toast(v ? 'Anda kini tersedia.' : 'Anda ditandai tidak tersedia.', 'ok')).catch(er => { l.tersedia = old; t.checked = old; if (s) s.textContent = old ? 'Tersedia' : 'Tidak tersedia'; toast(er.message, 'err'); });
  }
});
/* ---- daftar kasus ---- */
function kasusFiltered() {
  const f = S.ui.kf, q = f.q.toLowerCase();
  return S.kasus.filter(k => !k._tmp && (!f.status || k.status === f.status) && (!f.kat || k.kategoriId === f.kat) && (!q || (k.kode + ' ' + k.pelapor.nama + ' ' + k.pengacara.nama + ' ' + k.kategori).toLowerCase().indexOf(q) >= 0)).sort((a, b) => a.diperbarui < b.diperbarui ? 1 : -1);
}
function kasusTable() {
  const all = kasusFiltered(), f = S.ui.kf, l = all.slice(0, f.n);
  if (!all.length) return '<div class="card empty">' + ic('folder2-open') + '<b>Tidak ada kasus</b>Ubah filter atau tunggu pengaduan baru.</div>';
  return tbl(KCOLS, [kasusRows(l)]) + '<div class="mut sm tc" style="margin-top:10px">Menampilkan ' + l.length + ' dari ' + all.length + ' kasus' + (all.length > l.length ? ' · <button type="button" class="lnk" data-act="kasus-more">Muat lebih banyak</button>' : '') + '</div>';
}
R['s-kasus'] = { role: 'staff', title: 'Kasus', nav: 's-kasus', data: true, v() {
  const f = S.ui.kf;
  return '<div class="fade">' + ph(S.user.peran === 'pengacara' ? 'Kasus Saya' : 'Semua Kasus', 'Pantau dan kelola pengaduan masuk.') + '<div class="filters"><div class="search"><span class="bi bi-search"></span><input class="in" type="search" data-in="kasus-q" placeholder="Cari kode, pelapor, lawyer..." aria-label="Cari kasus" value="' + esc(f.q) + '"></div><select class="in" data-chg="kasus-st" aria-label="Filter status"><option value="">Semua status</option>' + STATUS.map(s => '<option' + (f.status === s ? ' selected' : '') + '>' + s + '</option>').join('') + '</select><select class="in" data-chg="kasus-kat" aria-label="Filter kategori"><option value="">Semua kategori</option>' + S.kategori.map(k => '<option value="' + esc(k.id) + '"' + (f.kat === k.id ? ' selected' : '') + '>' + esc(k.nama) + '</option>').join('') + '</select></div><div id="kasusTbl">' + kasusTable() + '</div></div>';
} };
IN['kasus-q'] = debounce(el => { S.ui.kf.q = el.value; S.ui.kf.n = 20; $('#kasusTbl').innerHTML = kasusTable(); }, 150);
document.addEventListener('change', e => { const t = e.target, c = t.dataset && t.dataset.chg; if (c === 'kasus-st') { S.ui.kf.status = t.value; S.ui.kf.n = 20; $('#kasusTbl').innerHTML = kasusTable(); } else if (c === 'kasus-kat') { S.ui.kf.kat = t.value; S.ui.kf.n = 20; $('#kasusTbl').innerHTML = kasusTable(); } });
ACT['kasus-more'] = () => { S.ui.kf.n += 20; $('#kasusTbl').innerHTML = kasusTable(); };
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('tr.cl')) e.target.click(); });
/* ---- detail kasus ---- */
const KTABS = [['rincian', 'list-ul', 'Rincian'], ['obrolan', 'chat-dots', 'Obrolan'], ['dokumen', 'folder', 'Dokumen'], ['audit', 'clock-history', 'Audit']];
function kdHead(k) {
  const canSt = k.status !== 'Ditutup' || isAdmin();
  return '<div class="ph" style="margin-bottom:12px"><div><div class="mut sm">Kasus · ' + esc(k.kode) + '</div><h2 style="font-size:1.3rem;margin:2px 0 6px">' + esc(k.kategori) + ' — ' + esc(k.pelapor.nama) + '</h2>' + pill(k.status) + '</div><div class="acts"><button type="button" class="btn ghost" data-act="back">' + ic('arrow-left') + ' Kembali</button>' + (isAdmin() ? '<button type="button" class="btn out" data-act="kasus-alih" data-id="' + esc(k.id) + '">' + ic('arrow-left-right') + ' Alihkan Lawyer</button>' : '') + (canSt ? '<button type="button" class="btn pri" data-act="kasus-status" data-id="' + esc(k.id) + '">' + ic('sliders') + ' Ubah Status</button>' : '') + '</div></div>';
}
function kdBody(k) {
  const d = getDet(k.id), tb = S.ui.kt || 'rincian';
  if (tb === 'obrolan') return '<div class="card chat-staff" style="padding:0">' + chatHTML(k.id) + '</div>';
  if (tb === 'dokumen') return '<div class="card cp"><h3 style="margin-bottom:10px">Berkas &amp; Alat Bukti</h3>' + (!d.loaded ? sk(60) : d.berkas.length ? d.berkas.map(b => '<div class="sub-card" style="display:flex;gap:12px;align-items:center"><span class="nico">' + ic(fileIcon(b.jenis)) + '</span><div style="flex:1;min-width:0"><b style="word-break:break-all;font-size:.88rem">' + esc(b.nama) + '</b><div class="mut sm">' + ukuran(b.ukuran) + ' · ' + tgl(b.waktu) + '</div></div><button type="button" class="btn out sm" data-act="berkas-lihat" data-id="' + esc(b.id) + '" data-n="' + esc(b.nama) + '">' + ic('eye') + ' Lihat</button></div>').join('') : '<p class="mut">Belum ada berkas diunggah.</p>') + '</div>';
  if (tb === 'audit') return '<div class="card cp"><h3 style="margin-bottom:14px">Riwayat Audit Perkara</h3>' + (!d.loaded ? sk(60) : '<div class="tl">' + d.riwayat.slice().reverse().map(r => '<div><b>' + (r.lama ? esc(r.lama) + ' → ' : '') + esc(r.baru) + '</b><div class="mut" style="font-size:.84rem">' + esc(r.catatan || '') + ' <span>oleh ' + esc(r.oleh) + '</span></div><small>' + tgl(r.waktu) + ' · ' + jam(r.waktu) + '</small></div>').join('') + '</div>') + '</div>';
  const l = lwById(k.pengacaraId);
  return '<div class="two"><div><div class="card cp"><h3 style="margin-bottom:12px">Identitas Pemohon</h3><div class="kv"><div><small>Nama</small><b>' + esc(k.pelapor.nama) + '</b></div><div><small>Email</small><b>' + esc(k.pelapor.email) + '</b></div><div><small>No. HP</small><b>' + esc(k.pelapor.noHp || '-') + '</b></div><div><small>Domisili</small><b>' + esc(k.pelapor.domisili || '-') + '</b></div></div></div><div class="card cp" style="margin-top:16px"><h3 style="margin-bottom:8px">Ringkasan Kasus</h3><p style="white-space:pre-wrap;font-size:.92rem">' + esc(k.ringkasan) + '</p><div class="kv" style="margin-top:12px"><div><small>Kategori</small><b>' + esc(k.kategori) + '</b></div><div><small>Diajukan</small><b>' + tgl(k.dibuat) + ' · ' + jam(k.dibuat) + '</b></div></div></div></div>' +
    '<div><div class="card cp"><div class="eyebrow mut sm" style="font-weight:700;letter-spacing:.08em;text-transform:uppercase">Lawyer Pendamping</div><div style="display:flex;gap:12px;align-items:center;margin-top:10px">' + avatar(k.pengacara.nama, k.pengacara.foto, 52) + '<div><b>' + esc(k.pengacara.nama) + '</b>' + (l ? '<div class="mut sm">' + stars(l.rating) + ' ' + (l.rating ? l.rating.toFixed(1) : '-') + '</div>' : '') + '</div></div></div></div></div>';
}
R['s-kasus-d'] = { role: 'staff', title: 'Detail Kasus', nav: 's-kasus', data: true, noSoft: true, v(p) {
  const k = S.kasus.find(x => x.id === p.id); if (!k) return '<div class="card empty">' + ic('folder-x') + '<b>Kasus tidak ditemukan</b><button class="btn pri" style="margin-top:12px" data-act="snav" data-r="s-kasus">Ke daftar kasus</button></div>';
  const tb = S.ui.kt || 'rincian';
  return '<div class="fade"><div id="kdHead">' + kdHead(k) + '</div><div class="tabs" role="tablist">' + KTABS.map(t => '<button type="button" role="tab" class="' + (tb === t[0] ? 'on' : '') + '" aria-selected="' + (tb === t[0]) + '" data-act="kt" data-t="' + t[0] + '">' + ic(t[1]) + ' ' + t[2] + '</button>').join('') + '</div><div id="kdBody">' + kdBody(k) + '</div></div>';
}, after(p) { const tb = S.ui.kt || 'rincian'; if (tb === 'obrolan') chatMount(p.id); else if (!getDet(p.id).loaded) chatLoad(p.id); } };
ACT.kt = el => { S.ui.kt = el.dataset.t; render(); };
function kdRefresh(id) {
  const k = S.kasus.find(x => x.id === id); if (!k) return; const h = $('#kdHead'); if (h) h.innerHTML = kdHead(k);
  if ((S.ui.kt || 'rincian') !== 'obrolan') { const b = $('#kdBody'); if (b) b.innerHTML = kdBody(k); }
}
ACT['kasus-status'] = el => {
  const k = S.kasus.find(x => x.id === el.dataset.id); if (!k) return; const opts = isAdmin() ? STATUS : ['Sedang Ditangani', 'Selesai', 'Ditutup'];
  formModal({ title: 'Ubah Status Kasus', cls: 'sm', submit: 'Simpan Status', values: { status: opts.indexOf(k.status) >= 0 ? k.status : opts[0] }, fields: [{ k: 'status', l: 'Status baru', t: 'select', opts: opts.map(s => [s, s]) }, { k: 'catatan', l: 'Catatan (dikirim ke pelapor)', t: 'textarea', rows: 3, max: 200 }],
    async onSubmit(v) {
      if (v.status === k.status) throw new Error('Status sudah ' + v.status + '.');
      const lama = k.status, lamaUp = k.diperbarui; k.status = v.status; k.diperbarui = new Date().toISOString(); kdRefresh(k.id); const d = getDet(k.id), chatOn = $('#chat');
      if (chatOn) chatBarIfChanged(k.id); toast('Status diubah menjadi ' + v.status + '.', 'ok');
      api('kasus.status', { id: k.id, status: v.status, catatan: v.catatan }).then(r => { syncKasus(r.kasus); chatLoad(k.id); refreshData(true); }).catch(e => { k.status = lama; k.diperbarui = lamaUp; if (S.route === 's-kasus-d') kdRefresh(k.id); toast(e.message, 'err'); void d; });
    } });
};
ACT['kasus-alih'] = el => {
  const k = S.kasus.find(x => x.id === el.dataset.id); if (!k) return;
  const opts = S.pengacara.filter(l => l.tampil && l.tersedia && l.kategori.indexOf(k.kategoriId) >= 0 && l.id !== k.pengacaraId);
  if (!opts.length) { toast('Tidak ada lawyer tersedia lain untuk kategori ini.', 'err'); return; }
  formModal({ title: 'Alihkan ke Lawyer Lain', cls: 'sm', submit: 'Alihkan', fields: [{ k: 'pid', l: 'Lawyer tujuan', t: 'select', opts: opts.map(l => [l.id, l.nama]) }, { k: 'alasan', l: 'Alasan (opsional)', t: 'textarea', rows: 3, max: 150 }],
    async onSubmit(v) { const r = await api('kasus.alihkan', { id: k.id, pengacaraId: v.pid, alasan: v.alasan }); syncKasus(r.kasus); toast('Kasus berhasil dialihkan.', 'ok'); const d = S.detail[k.id]; if (d) d.loaded = false; chatLoad(k.id); kdRefresh(k.id); refreshData(true); } });
};
/* ---- laporan ---- */
R['s-laporan'] = { role: 'staff', title: 'Laporan', nav: 's-laporan', data: true, v() {
  const L = laporan();
  return '<div class="fade">' + ph('Laporan & Statistik', 'Ringkasan pengaduan berdasarkan data terkini.', '<button type="button" class="btn out" data-act="export-csv">' + ic('download') + ' Unduh CSV</button>') + '<div class="kpis">' + kpi('Total', L.total, 'folder2', '') + kpi('Baru', L.baru, 'bell', 'g') + kpi('Ditangani', L.proses + L.tugas, 'hourglass-split', 'i') + kpi('Selesai', L.selesai + L.tutup, 'patch-check', 's') + '</div><div class="grid2"><div class="card ct"><h3>Pengaduan per Bulan</h3>' + barChart(L.pb) + '</div><div class="card ct"><h3>Per Kategori</h3>' + donut(L.pk, L.total) + '</div></div><div class="grid2e"><div class="card ct"><h3>Rating Lawyer</h3>' + (L.rating.length ? L.rating.map(r => '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:.88rem"><span>' + esc(r.nama) + '</span><span>' + stars(r.rating) + ' <b>' + (r.rating ? r.rating.toFixed(1) : '-') + '</b> <span class="mut">(' + r.ulasan + ')</span></span></div>').join('') : '<p class="mut">Belum ada data.</p>') + '</div><div class="card ct"><h3>Wawasan</h3>' + (L.ins.length ? '<div class="ins" style="margin-top:0">' + L.ins.map(x => '<div>' + ic('lightbulb') + '<span>' + esc(x) + '</span></div>').join('') + '</div>' : '<p class="mut">Belum cukup data.</p>') + '</div></div></div>';
} };
ACT['export-csv'] = () => {
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const rows = [['Kode', 'Pelapor', 'Kategori', 'Lawyer', 'Status', 'Dibuat', 'Diperbarui']].concat(S.kasus.filter(k => !k._tmp).map(k => [k.kode, k.pelapor.nama, k.kategori, k.pengacara.nama, k.status, k.dibuat, k.diperbarui]));
  saveBlob(new Blob(['﻿' + rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' }), 'rekap-kasus-' + new Date().toISOString().substring(0, 10) + '.csv'); toast('Rekap diunduh.', 'ok');
};
/* ---- akun, notifikasi, profil lawyer ---- */
R['s-akun'] = { role: 'staff', title: 'Akun Saya', nav: 's-akun', v() { return '<div class="fade" style="max-width:640px">' + ph('Akun Saya') + profilCard() + '<div class="card menu-l" style="margin-top:14px"><button type="button" data-act="akun-edit">' + ic('person-gear') + '<span>Ubah Informasi Akun</span>' + ic('chevron-right') + '</button><button type="button" data-act="sandi">' + ic('key') + '<span>Ubah Kata Sandi</span>' + ic('chevron-right') + '</button></div><button type="button" class="btn out" style="margin-top:16px" data-act="logout">' + ic('box-arrow-right') + ' Keluar</button></div>'; } };
R['s-notif'] = { role: 'staff', title: 'Notifikasi', nav: 's-notif', data: true, v() { return '<div class="fade" style="max-width:720px">' + ph('Notifikasi', '', S.notifikasi.some(n => !n.dibaca) ? '<button type="button" class="btn ghost" data-act="notif-all">' + ic('check2-all') + ' Tandai semua dibaca</button>' : '') + notifList() + '</div>'; } };
R['s-profil'] = { role: 'lawyer', title: 'Profil Publik', nav: 's-profil', data: true, v() {
  const l = S.pengacara.find(x => x.id === S.user.pengacaraId); if (!l) return '<div class="card empty">' + ic('person-x') + '<b>Profil tidak ditemukan</b></div>';
  return '<div class="fade" style="max-width:760px">' + ph('Profil Publik', 'Profil ini tampil di aplikasi warga. Perubahan ditinjau Admin sebelum tayang.', '<button type="button" class="btn pri" data-act="lw-usul">' + ic('pencil') + ' Ajukan Perubahan</button>') + (S.ui.usul ? '<div class="cwarn bad">' + ic('hourglass-split') + ' Usulan perubahan Anda sedang menunggu peninjauan Admin.</div>' : '') + '<div class="card cp tc">' + '<div style="display:flex;justify-content:center;margin-bottom:10px">' + avatar(l.nama, l.foto, 88, l.tersedia) + '</div><h2>' + esc(l.nama) + '</h2><div style="margin:8px 0">' + stars(l.rating) + ' <b>' + (l.rating ? l.rating.toFixed(1) : '-') + '</b> (' + l.jumlahUlasan + ' ulasan)</div><div class="stat3"><div><b>' + l.pengalaman + ' th</b><small>Pengalaman</small></div><div><b>' + l.jumlahKasus + '</b><small>Kasus selesai</small></div><div><b>' + l.kategori.length + '</b><small>Kategori</small></div></div></div><div class="card cp" style="margin-top:14px"><h3 style="margin-bottom:6px">Tentang</h3><p class="mut">' + esc(l.bio || '-') + '</p><h3 style="margin:14px 0 8px">Spesialisasi</h3><div class="lw-meta">' + (l.spesialisasi.map(s => '<span class="tag m" style="text-transform:none">' + esc(s) + '</span>').join('') || '-') + '</div><h3 style="margin:14px 0 8px">Pendidikan</h3>' + (l.pendidikan.map(s => '<div style="font-size:.9rem">' + ic('mortarboard') + ' ' + esc(s) + '</div>').join('') || '-') + '</div></div>';
} };
ACT['lw-usul'] = () => {
  const l = S.pengacara.find(x => x.id === S.user.pengacaraId); if (!l) return;
  formModal({ title: 'Ajukan Perubahan Profil', values: { foto: l.foto, bio: l.bio, spesialisasi: l.spesialisasi.join('\n'), pendidikan: l.pendidikan.join('\n'), pengalaman: l.pengalaman },
    fields: [{ k: 'foto', t: 'image', l: 'Foto profil', jenis: 'foto' }, { k: 'bio', l: 'Tentang Anda', t: 'textarea', rows: 4, max: 800 }, { k: 'spesialisasi', l: 'Spesialisasi (satu per baris)', t: 'textarea', rows: 3, max: 400 }, { k: 'pendidikan', l: 'Pendidikan (satu per baris)', t: 'textarea', rows: 3, max: 400 }, { k: 'pengalaman', l: 'Pengalaman (tahun)', t: 'number', min: 0, maxv: 60 }],
    async onSubmit(v) { await api('lawyer.usul', { foto: v.foto, bio: v.bio, pengalaman: v.pengalaman, spesialisasi: v.spesialisasi.split('\n'), pendidikan: v.pendidikan.split('\n') }); S.ui.usul = true; toast('Usulan dikirim ke Admin.', 'ok'); softRender(); } });
};
/* ---- manajemen pengguna ---- */
async function muatPengguna(force) {
  if (S.penggunaAll && !force) { refreshPengguna(); }
  try { S.penggunaAll = await api('pengguna.daftar'); } catch (e) { if (!S.penggunaAll) toast(e.message, 'err'); return; }
  refreshPengguna();
}
function refreshPengguna() { const e = $('#usrBody'); if (e) e.innerHTML = penggunaTable(); }
function penggunaTable() {
  if (!S.penggunaAll) return sk(220); const f = S.ui.uf || (S.ui.uf = { q: '', p: '' }), q = f.q.toLowerCase();
  const l = S.penggunaAll.filter(u => (!f.p || u.peran === f.p) && (!q || (u.nama + ' ' + u.email).toLowerCase().indexOf(q) >= 0));
  if (!l.length) return '<div class="card empty">' + ic('people') + '<b>Tidak ada pengguna</b></div>';
  return tbl(['Pengguna', 'Peran', 'Status', 'Terdaftar', ''], l.map(u => '<tr>' + td('Pengguna', '<div class="who">' + avatar(u.nama, '', 36) + '<div><b>' + esc(u.nama) + '</b><small>' + esc(u.email) + '</small></div></div>') + td('Peran', '<span class="tag m">' + esc(PERAN_LBL[u.peran]) + '</span>') + td('Status', '<span class="pill ' + (u.status === 'aktif' ? 's-ok' : 's-off') + '">' + (u.status === 'aktif' ? 'Aktif' : 'Nonaktif') + '</span>') + td('Terdaftar', '<span class="mut sm">' + tgl(u.tglDaftar) + '</span>') + td('', (u.peran === 'superadmin' || u.id === S.user.id || (u.peran === 'admin' && !isSuper())) ? '' : '<div class="row-acts"><button type="button" class="btn ' + (u.status === 'aktif' ? 'out' : 'pri') + ' sm" data-act="usr-toggle" data-id="' + esc(u.id) + '">' + (u.status === 'aktif' ? 'Nonaktifkan' : 'Aktifkan') + '</button></div>') + '</tr>'));
}
R['s-pengguna'] = { role: 'admin', title: 'Pengguna', nav: 's-pengguna', noSoft: true, v() {
  const f = S.ui.uf || (S.ui.uf = { q: '', p: '' });
  return '<div class="fade">' + ph('Manajemen Pengguna', 'Kelola akun warga, pengacara, dan admin.') + '<div class="filters"><div class="search"><span class="bi bi-search"></span><input class="in" type="search" data-in="usr-q" placeholder="Cari nama atau email..." aria-label="Cari pengguna" value="' + esc(f.q) + '"></div><select class="in" data-chg="usr-p" aria-label="Filter peran"><option value="">Semua peran</option>' + Object.keys(PERAN_LBL).map(p => '<option value="' + p + '"' + (f.p === p ? ' selected' : '') + '>' + PERAN_LBL[p] + '</option>').join('') + '</select></div><div id="usrBody">' + penggunaTable() + '</div></div>';
}, after() { muatPengguna(); } };
IN['usr-q'] = debounce(el => { S.ui.uf.q = el.value; refreshPengguna(); }, 150);
document.addEventListener('change', e => { const t = e.target; if (t.dataset && t.dataset.chg === 'usr-p') { S.ui.uf.p = t.value; refreshPengguna(); } });
ACT['usr-toggle'] = async el => {
  const u = S.penggunaAll.find(x => x.id === el.dataset.id); if (!u) return; const aktif = u.status === 'aktif';
  if (!(await confirmBox({ judul: (aktif ? 'Nonaktifkan' : 'Aktifkan') + ' akun?', pesan: u.nama + ' (' + u.email + ') ' + (aktif ? 'tidak akan dapat masuk lagi.' : 'dapat masuk kembali.'), ok: aktif ? 'Nonaktifkan' : 'Aktifkan', bahaya: aktif }))) return;
  const lama = u.status; u.status = aktif ? 'nonaktif' : 'aktif'; refreshPengguna();
  api('pengguna.toggle', { id: u.id }).then(r => { u.status = r.status; refreshPengguna(); toast('Akun ' + (r.status === 'aktif' ? 'diaktifkan' : 'dinonaktifkan') + '.', 'ok'); refreshData(true); }).catch(e => { u.status = lama; refreshPengguna(); toast(e.message, 'err'); });
};
/* ---- manajemen lawyer ---- */
R['s-lawyers'] = { role: 'admin', title: 'Pengacara', nav: 's-lawyers', data: true, v() {
  const l = S.pengacara;
  return '<div class="fade">' + ph('Manajemen Pengacara', 'Buat akun, atur kategori, dan setujui perubahan profil.', '<button type="button" class="btn pri" data-act="lw-edit">' + ic('plus-lg') + ' Tambah Pengacara</button>') + (l.length ? '<div class="cardgrid">' + l.map(x => '<div class="card cp"><div style="display:flex;gap:12px;align-items:center">' + avatar(x.nama, x.foto, 52, x.tersedia) + '<div style="flex:1;min-width:0"><b>' + esc(x.nama) + '</b><div class="mut sm" style="word-break:break-all">' + esc(x.email || '') + '</div></div></div><div class="lw-meta" style="margin:10px 0">' + x.kategori.map(id => '<span class="tag m" style="text-transform:none">' + esc(katById(id).nama) + '</span>').join('') + '</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px"><span class="pill ' + (x.tampil ? 's-ok' : 's-off') + '">' + (x.tampil ? 'Tampil publik' : 'Disembunyikan') + '</span><span class="pill ' + (x.tersedia ? 's-ok' : 's-warn') + '">' + (x.tersedia ? 'Tersedia' : 'Tidak tersedia') + '</span>' + (x.statusAkun === 'nonaktif' ? '<span class="pill s-off">Akun nonaktif</span>' : '') + (x.usulan ? '<span class="pill s-warn">Usulan profil</span>' : '') + '</div><div style="display:flex;gap:8px"><button type="button" class="btn out sm" style="flex:1" data-act="lw-edit" data-id="' + esc(x.id) + '">' + ic('pencil') + ' Ubah</button>' + (x.usulan ? '<button type="button" class="btn gold sm" style="flex:1" data-act="lw-tinjau" data-id="' + esc(x.id) + '">Tinjau Usulan</button>' : '') + '</div></div>').join('') + '</div>' : '<div class="card empty">' + ic('person-badge') + '<b>Belum ada pengacara</b></div>') + '</div>';
} };
ACT['lw-edit'] = el => {
  const l = el.dataset.id ? S.pengacara.find(x => x.id === el.dataset.id) : null;
  formModal({ title: l ? 'Ubah Pengacara' : 'Tambah Pengacara', cls: 'md', values: l ? { nama: l.nama, email: l.email, kategori: l.kategori, pengalaman: l.pengalaman, bio: l.bio, spesialisasi: l.spesialisasi.join('\n'), pendidikan: l.pendidikan.join('\n'), foto: l.foto, tersedia: l.tersedia, tampil: l.tampil } : { tersedia: true, tampil: true, pengalaman: 0 },
    fields: [{ k: 'nama', l: 'Nama lengkap & gelar', req: 1, minLen: 3, max: 80 }, { k: 'email', l: 'Email (untuk login)', t: 'email', req: 1, max: 120 }, { k: 'password', l: l ? 'Kata sandi baru (kosongkan bila tidak diubah)' : 'Kata sandi awal', t: 'password', req: !l, max: 100, ac: 'new-password', h: 'Minimal 8 karakter.' }, { k: 'kategori', l: 'Kategori yang ditangani', t: 'multi', req: 1, opts: S.kategori.map(k => [k.id, k.nama]), msg: 'Pilih minimal satu kategori.' }, { k: 'pengalaman', l: 'Pengalaman (tahun)', t: 'number', min: 0, maxv: 60 }, { k: 'foto', t: 'image', l: 'Foto', jenis: 'foto' }, { k: 'bio', l: 'Tentang', t: 'textarea', rows: 3, max: 800 }, { k: 'spesialisasi', l: 'Spesialisasi (satu per baris)', t: 'textarea', rows: 3, max: 400 }, { k: 'pendidikan', l: 'Pendidikan (satu per baris)', t: 'textarea', rows: 3, max: 400 }, { k: 'tersedia', t: 'switch', l: 'Tersedia menerima konsultasi' }, { k: 'tampil', t: 'switch', l: 'Tampil di aplikasi warga' }],
    async onSubmit(v) {
      if (v.password && v.password.length < 8) throw new Error('Kata sandi minimal 8 karakter.');
      await api('lawyer.simpan', { id: l && l.id, nama: v.nama, email: v.email, password: v.password, kategori: v.kategori, pengalaman: v.pengalaman, bio: v.bio, foto: v.foto, tersedia: v.tersedia, tampil: v.tampil, spesialisasi: v.spesialisasi.split('\n'), pendidikan: v.pendidikan.split('\n') });
      toast('Data pengacara disimpan.', 'ok'); if (l) { Object.assign(l, { nama: v.nama, email: v.email, kategori: v.kategori, pengalaman: v.pengalaman, bio: v.bio, foto: v.foto, tersedia: v.tersedia, tampil: v.tampil, spesialisasi: v.spesialisasi.split('\n').filter(Boolean), pendidikan: v.pendidikan.split('\n').filter(Boolean), usulan: null }); softRender(); } refreshData(true);
    } });
};
ACT['lw-tinjau'] = el => {
  const l = S.pengacara.find(x => x.id === el.dataset.id); if (!l || !l.usulan) { toast('Tidak ada usulan.', 'err'); return; } const u = l.usulan;
  const row = (t, a, b) => '<div class="cmp" style="margin-bottom:10px"><div><small>' + t + ' (saat ini)</small>' + esc(a || '-') + '</div><div><small>' + t + ' (usulan)</small><b>' + esc(b || '-') + '</b></div></div>';
  const m = openModal({ title: 'Tinjau Usulan — ' + l.nama, cls: 'md', body: row('Tentang', l.bio, u.Bio) + row('Spesialisasi', l.spesialisasi.join(', '), (u.Spesialisasi || '').split('|').join(', ')) + row('Pendidikan', l.pendidikan.join(', '), (u.Pendidikan || '').split('|').join(', ')) + row('Pengalaman', l.pengalaman + ' th', u.Pengalaman + ' th') + (u.Foto ? '<div class="fg"><small class="mut">Foto usulan</small><br>' + avatar(l.nama, u.Foto, 72) + '</div>' : ''), foot: '<button type="button" class="btn ghost" data-tj="0">Tolak</button><button type="button" class="btn pri" data-tj="1">Setujui Perubahan</button>' });
  m.addEventListener('click', async e => {
    const b = e.target.closest('[data-tj]'); if (!b) return; busy(b, true, 'Memproses...');
    try { await api('lawyer.tinjau', { id: l.id, setuju: b.dataset.tj === '1' }); closeModal(); toast(b.dataset.tj === '1' ? 'Perubahan disetujui.' : 'Usulan ditolak.', 'ok'); l.usulan = null; await refreshData(true); softRender(); } catch (er) { busy(b, false); toast(er.message, 'err'); }
  });
};
/* ---- konten: artikel, template, kategori, banner ---- */
async function hapusItem(judul, pesan, list, id, aksi) {
  if (!(await confirmBox({ judul, pesan, ok: 'Hapus', bahaya: true }))) return;
  const i = list.findIndex(x => x.id === id), item = list[i]; if (i < 0) return; list.splice(i, 1); softRender();
  api(aksi, { id }).then(r => { if (r && r.dinonaktifkan) { toast('Dipakai data lain, jadi dinonaktifkan.', 'ok'); refreshData(true); } else toast('Data dihapus.', 'ok'); }).catch(e => { list.splice(i, 0, item); softRender(); toast(e.message, 'err'); });
}
const sw = (on, act, id) => '<label class="sw" style="display:inline-block"><input type="checkbox" data-act="' + act + '" data-id="' + esc(id) + '"' + (on ? ' checked' : '') + ' aria-label="Tampil"><i></i></label>';
R['s-artikel'] = { role: 'admin', title: 'Artikel', nav: 's-artikel', data: true, v() {
  return '<div class="fade">' + ph('Artikel Hukum', 'Kelola artikel edukasi untuk warga.', '<button type="button" class="btn pri" data-act="art-edit">' + ic('plus-lg') + ' Tambah Artikel</button>') + (S.artikel.length ? tbl(['Judul', 'Kategori', 'Tanggal', 'Tampil', ''], S.artikel.map(a => '<tr>' + td('Judul', '<b>' + esc(a.judul) + '</b>') + td('Kategori', '<span class="tag m">' + esc(katById(a.kategoriId).nama) + '</span>') + td('Tanggal', tgl(a.tanggal)) + td('Tampil', sw(a.tampil, 'art-tampil', a.id)) + td('', '<div class="row-acts"><button type="button" class="ib" data-act="art-edit" data-id="' + esc(a.id) + '" aria-label="Ubah">' + ic('pencil') + '</button><button type="button" class="ib" data-act="art-del" data-id="' + esc(a.id) + '" aria-label="Hapus" style="color:var(--danger)">' + ic('trash') + '</button></div>') + '</tr>')) : '<div class="card empty">' + ic('journal-text') + '<b>Belum ada artikel</b></div>') + '</div>';
} };
ACT['art-edit'] = el => {
  const a = el.dataset.id ? S.artikel.find(x => x.id === el.dataset.id) : null;
  formModal({ title: a ? 'Ubah Artikel' : 'Tambah Artikel', cls: 'md', values: a || { tampil: true, kategoriId: S.kategori[0] && S.kategori[0].id }, fields: [{ k: 'judul', l: 'Judul', req: 1, minLen: 5, max: 160 }, { k: 'kategoriId', l: 'Kategori', t: 'select', opts: S.kategori.map(k => [k.id, k.nama]) }, { k: 'gambar', t: 'image', l: 'Gambar utama', jenis: 'artikel' }, { k: 'ringkasan', l: 'Ringkasan singkat', t: 'textarea', rows: 2, max: 220 }, { k: 'isi', l: 'Isi artikel', t: 'textarea', rows: 10, max: 20000, req: 1, minLen: 20, h: 'Gunakan "## Judul bagian" untuk subjudul dan "- " untuk daftar.' }, { k: 'penulis', l: 'Penulis', max: 60 }, { k: 'tampil', t: 'switch', l: 'Tampilkan ke warga' }],
    async onSubmit(v) { const r = await api('artikel.simpan', Object.assign({ id: a && a.id }, v)); upsert(S.artikel, r.id, Object.assign({ tanggal: new Date().toISOString().substring(0, 10), menit: Math.max(1, Math.round(v.isi.split(/\s+/).length / 200)), penulis: v.penulis || S.user.nama }, a || {}, v)); S.artikel.sort((x, y) => x.tanggal < y.tanggal ? 1 : -1); toast('Artikel disimpan.', 'ok'); softRender(); refreshData(true); } });
};
ACT['art-del'] = el => hapusItem('Hapus artikel?', 'Artikel akan dihapus permanen.', S.artikel, el.dataset.id, 'artikel.hapus');
function toggleTampil(list, el, aksi, build) {
  const x = list.find(i => i.id === el.dataset.id); if (!x) return; const v = el.checked, old = x.tampil !== undefined ? x.tampil : x.aktif; const key = x.tampil !== undefined ? 'tampil' : 'aktif'; x[key] = v;
  api(aksi, build(x)).then(() => refreshData(true)).catch(e => { x[key] = old; el.checked = old; toast(e.message, 'err'); });
}
ACT['art-tampil'] = el => toggleTampil(S.artikel, el, 'artikel.simpan', a => ({ id: a.id, judul: a.judul, kategoriId: a.kategoriId, gambar: a.gambar, ringkasan: a.ringkasan, isi: a.isi, penulis: a.penulis, tampil: a.tampil }));
R['s-template'] = { role: 'admin', title: 'Template Dokumen', nav: 's-template', data: true, v() {
  return '<div class="fade">' + ph('Template Dokumen', 'Contoh dokumen hukum yang dapat diunduh warga.', '<button type="button" class="btn pri" data-act="tpl-edit">' + ic('plus-lg') + ' Tambah Template</button>') + (S.templates.length ? tbl(['Nama', 'Kategori', 'Berkas', 'Tampil', ''], S.templates.map(t => '<tr>' + td('Nama', '<b>' + esc(t.nama) + '</b><div class="mut sm">' + esc(t.deskripsi) + '</div>') + td('Kategori', '<span class="tag m">' + esc(t.kategori) + '</span>') + td('Berkas', t.link ? 'Berkas unggahan' : 'Teks') + td('Tampil', sw(t.tampil, 'tpl-tampil', t.id)) + td('', '<div class="row-acts"><button type="button" class="ib" data-act="tpl-edit" data-id="' + esc(t.id) + '" aria-label="Ubah">' + ic('pencil') + '</button><button type="button" class="ib" data-act="tpl-del" data-id="' + esc(t.id) + '" aria-label="Hapus" style="color:var(--danger)">' + ic('trash') + '</button></div>') + '</tr>')) : '<div class="card empty">' + ic('file-earmark') + '<b>Belum ada template</b></div>') + '</div>';
} };
ACT['tpl-edit'] = el => {
  const t = el.dataset.id ? S.templates.find(x => x.id === el.dataset.id) : null, cats = tplCats().map(c => c.nama);
  formModal({ title: t ? 'Ubah Template' : 'Tambah Template', cls: 'md', values: t || { tampil: true, kategori: cats[0] || 'Kontrak / Perjanjian' }, fields: [{ k: 'nama', l: 'Nama dokumen', req: 1, minLen: 3, max: 120 }, { k: 'kategori', l: 'Kategori', req: 1, minLen: 3, max: 60, h: 'Pilih/ketik: ' + (cats.join(', ') || 'Kontrak / Perjanjian') + '.' }, { k: 'deskripsi', l: 'Deskripsi singkat', max: 200 }, { k: 'isi', l: 'Isi dokumen (teks contoh)', t: 'textarea', rows: 8, max: 8000, h: 'Dipakai untuk pratinjau dan unduhan .doc bila tidak ada berkas unggahan.' }, { k: 'link', l: 'Tautan berkas (opsional, https)', t: 'url', max: 600 }, { k: 'tampil', t: 'switch', l: 'Tampilkan ke warga' }],
    top: '<div class="fg"><label>Unggah berkas (PDF/DOC/DOCX, maks. 10 MB)</label><button type="button" class="btn out sm" data-act="tpl-upload">' + ic('cloud-upload') + ' Pilih berkas</button><div class="hint" id="tplh"></div></div>',
    async onSubmit(v) { const r = await api('template.simpan', Object.assign({ id: t && t.id }, v)); upsert(S.templates, r.id, Object.assign({}, t || {}, v)); toast('Template disimpan.', 'ok'); softRender(); refreshData(true); } });
};
ACT['tpl-upload'] = el => pickFile('.pdf,.doc,.docx', async f => {
  const h = $('#tplh'); try { const ext = (f.name.split('.').pop() || '').toLowerCase(); if (['pdf', 'doc', 'docx'].indexOf(ext) < 0) throw new Error('Hanya PDF, DOC, atau DOCX.'); if (f.size > 10 * 1048576) throw new Error('Ukuran melebihi 10 MB.'); h.textContent = 'Mengunggah...'; UPLOADING++; const data = await bacaBerkas(f), r = await api('aset.unggah', { jenis: 'template', nama: f.name, data }); $('input[name=link]').value = r.url; h.textContent = 'Terunggah: ' + f.name; } catch (e) { h.textContent = ''; toast(e.message, 'err'); } finally { if (UPLOADING > 0) UPLOADING--; }
});
ACT['tpl-del'] = el => hapusItem('Hapus template?', 'Template akan dihapus permanen.', S.templates, el.dataset.id, 'template.hapus');
ACT['tpl-tampil'] = el => toggleTampil(S.templates, el, 'template.simpan', t => ({ id: t.id, nama: t.nama, kategori: t.kategori, deskripsi: t.deskripsi, link: t.link, isi: t.isi, tampil: t.tampil }));
const IKON_PIL = ['hammer', 'bank2', 'people', 'briefcase', 'shop', 'geo-alt', 'folder', 'house', 'shield-check', 'file-earmark-text', 'heart', 'car-front', 'cash-coin', 'mortarboard', 'person-workspace', 'balloon-heart'];
R['s-kategori'] = { role: 'admin', title: 'Kategori', nav: 's-kategori', data: true, v() {
  return '<div class="fade">' + ph('Kategori Konsultasi', 'Atur bidang hukum yang tampil di aplikasi.', '<button type="button" class="btn pri" data-act="kat-edit">' + ic('plus-lg') + ' Tambah Kategori</button>') + tbl(['Kategori', 'Urutan', 'Aktif', ''], S.kategori.map(k => '<tr>' + td('Kategori', '<div class="who"><span class="nico" style="background:color-mix(in srgb,' + esc(k.warna) + ' 14%,#fff);color:' + esc(k.warna) + '">' + ic(k.ikon) + '</span><div><b>' + esc(k.nama) + '</b><small>' + esc(k.deskripsi) + '</small></div></div>') + td('Urutan', k.urutan) + td('Aktif', sw(k.aktif, 'kat-aktif', k.id)) + td('', '<div class="row-acts"><button type="button" class="ib" data-act="kat-edit" data-id="' + esc(k.id) + '" aria-label="Ubah">' + ic('pencil') + '</button><button type="button" class="ib" data-act="kat-del" data-id="' + esc(k.id) + '" aria-label="Hapus" style="color:var(--danger)">' + ic('trash') + '</button></div>') + '</tr>')) + '</div>';
} };
ACT['kat-edit'] = el => {
  const k = el.dataset.id ? S.kategori.find(x => x.id === el.dataset.id) : null;
  formModal({ title: k ? 'Ubah Kategori' : 'Tambah Kategori', values: k || { aktif: true, ikon: 'folder', warna: '#7B1E2B', urutan: S.kategori.length + 1 }, fields: [{ k: 'nama', l: 'Nama kategori', req: 1, minLen: 3, max: 50 }, { k: 'deskripsi', l: 'Deskripsi singkat', max: 120 }, { k: 'ikon', l: 'Ikon', t: 'select', opts: IKON_PIL.map(i => [i, i]) }, { k: 'warna', l: 'Warna lencana', t: 'color' }, { k: 'urutan', l: 'Urutan', t: 'number', min: 1 }, { k: 'aktif', t: 'switch', l: 'Aktif' }],
    async onSubmit(v) { const r = await api('kategori.simpan', Object.assign({ id: k && k.id }, v)); upsert(S.kategori, r.id, Object.assign({}, k || {}, v, { warna: v.warna.toUpperCase() })); S.kategori.sort((a, b) => a.urutan - b.urutan); toast('Kategori disimpan.', 'ok'); softRender(); refreshData(true); } });
};
ACT['kat-del'] = el => hapusItem('Hapus kategori?', 'Kategori yang sudah dipakai akan dinonaktifkan, bukan dihapus.', S.kategori, el.dataset.id, 'kategori.hapus');
ACT['kat-aktif'] = el => toggleTampil(S.kategori, el, 'kategori.simpan', k => ({ id: k.id, nama: k.nama, deskripsi: k.deskripsi, ikon: k.ikon, warna: k.warna, urutan: k.urutan, aktif: k.aktif }));
async function muatBanner() { try { S.bannerAll = await api('banner.daftar'); } catch (e) { if (!S.bannerAll) toast(e.message, 'err'); } if (S.route === 's-banner') { const b = $('#banBody'); if (b) b.innerHTML = bannerTable(); } }
function bannerTable() {
  if (!S.bannerAll) return sk(180); if (!S.bannerAll.length) return '<div class="card empty">' + ic('megaphone') + '<b>Belum ada banner</b></div>';
  return tbl(['Banner', 'Urutan', 'Jadwal', 'Aktif', ''], S.bannerAll.map(b => '<tr>' + td('Banner', '<div class="who"><span class="imgp" style="width:64px;height:44px">' + (b.gambar ? '<img src="' + esc(b.gambar) + '" alt="" data-hide="1">' : ic('image')) + '</span><div><b>' + esc(b.judul) + '</b><small>' + esc(b.label) + '</small></div></div>') + td('Urutan', b.urutan) + td('Jadwal', '<span class="mut sm">' + (b.mulai ? tgl(b.mulai) : 'Segera') + ' – ' + (b.akhir ? tgl(b.akhir) : 'Tanpa batas') + '</span>') + td('Aktif', sw(b.aktif, 'ban-aktif', b.id)) + td('', '<div class="row-acts"><button type="button" class="ib" data-act="ban-edit" data-id="' + esc(b.id) + '" aria-label="Ubah">' + ic('pencil') + '</button><button type="button" class="ib" data-act="ban-del" data-id="' + esc(b.id) + '" aria-label="Hapus" style="color:var(--danger)">' + ic('trash') + '</button></div>') + '</tr>'));
}
R['s-banner'] = { role: 'admin', title: 'Banner', nav: 's-banner', noSoft: true, v() { return '<div class="fade">' + ph('Banner Beranda', 'Kelola pengumuman yang tampil di beranda warga.', '<button type="button" class="btn pri" data-act="ban-edit">' + ic('plus-lg') + ' Tambah Banner</button>') + '<div id="banBody">' + bannerTable() + '</div></div>'; }, after() { muatBanner(); } };
ACT['ban-edit'] = el => {
  const b = el.dataset.id && S.bannerAll ? S.bannerAll.find(x => x.id === el.dataset.id) : null;
  formModal({ title: b ? 'Ubah Banner' : 'Tambah Banner', cls: 'md', values: b || { aktif: true, tautan: 'kons', urutan: (S.bannerAll || []).length + 1 }, fields: [{ k: 'gambar', t: 'image', l: 'Gambar (opsional)', jenis: 'banner' }, { k: 'judul', l: 'Judul', req: 1, minLen: 3, max: 100 }, { k: 'deskripsi', l: 'Deskripsi', t: 'textarea', rows: 2, max: 200 }, { k: 'label', l: 'Label kecil (mis. Layanan Siaga 24 Jam)', max: 30 }, { k: 'tautan', l: 'Tautan tombol', t: 'select', opts: [['kons', 'Konsultasi Hukum'], ['dok', 'Dokumen Hukum'], ['artikel', 'Artikel Hukum']] }, { k: 'urutan', l: 'Urutan', t: 'number', min: 1 }, { k: 'mulai', l: 'Tayang mulai', t: 'date' }, { k: 'akhir', l: 'Tayang sampai', t: 'date' }, { k: 'aktif', t: 'switch', l: 'Aktif' }],
    async onSubmit(v) { const r = await api('banner.simpan', Object.assign({ id: b && b.id }, v)); if (!S.bannerAll) S.bannerAll = []; upsert(S.bannerAll, r.id, Object.assign({}, b || {}, v)); S.bannerAll.sort((x, y) => x.urutan - y.urutan); toast('Banner disimpan.', 'ok'); const e = $('#banBody'); if (e) e.innerHTML = bannerTable(); refreshData(true); } });
};
ACT['ban-del'] = async el => { if (!S.bannerAll) return; await hapusItem('Hapus banner?', 'Banner akan dihapus permanen.', S.bannerAll, el.dataset.id, 'banner.hapus'); const e = $('#banBody'); if (e) e.innerHTML = bannerTable(); };
ACT['ban-aktif'] = el => toggleTampil(S.bannerAll || [], el, 'banner.simpan', b => ({ id: b.id, gambar: b.gambar, judul: b.judul, deskripsi: b.deskripsi, label: b.label, tautan: b.tautan, urutan: b.urutan, mulai: b.mulai, akhir: b.akhir, aktif: b.aktif }));
/* ---- kelola admin (Super Admin) ---- */
async function muatAdmin() { try { S.adminAll = await api('admin.daftar'); } catch (e) { if (!S.adminAll) toast(e.message, 'err'); } const b = $('#admBody'); if (b) b.innerHTML = adminTable(); }
function adminTable() {
  if (!S.adminAll) return sk(160);
  return tbl(['Petugas / Email', 'Peran', 'Status', 'Login Terakhir', ''], S.adminAll.map(a => '<tr>' + td('Petugas', '<div class="who">' + avatar(a.nama, '', 36) + '<div><b>' + esc(a.nama) + '</b><small>' + esc(a.email) + '</small></div></div>') + td('Peran', '<span class="tag ' + (a.peran === 'superadmin' ? '' : 'm') + '">' + esc(PERAN_LBL[a.peran]) + '</span>') + td('Status', '<span class="pill ' + (a.status === 'aktif' ? 's-ok' : 's-off') + '">' + (a.status === 'aktif' ? 'Aktif' : 'Nonaktif') + '</span>') + td('Login', '<span class="mut sm">' + (a.loginTerakhir ? rel(a.loginTerakhir) : '-') + '</span>') + td('', '<div class="row-acts"><button type="button" class="btn out sm" data-act="adm-edit" data-id="' + esc(a.id) + '">Ubah</button>' + (a.peran === 'admin' ? '<button type="button" class="btn ' + (a.status === 'aktif' ? 'ghost' : 'pri') + ' sm" data-act="adm-toggle" data-id="' + esc(a.id) + '">' + (a.status === 'aktif' ? 'Nonaktifkan' : 'Aktifkan') + '</button>' : '') + '</div>') + '</tr>'));
}
R['s-admin'] = { role: 'super', title: 'Kelola Admin', nav: 's-admin', noSoft: true, v() { return '<div class="fade">' + ph('Kelola Akun Admin', 'Hanya Super Admin yang dapat membuat dan menonaktifkan akun Admin.', '<button type="button" class="btn pri" data-act="adm-edit">' + ic('person-plus') + ' Tambah Admin</button>') + '<div id="admBody">' + adminTable() + '</div></div>'; }, after() { muatAdmin(); } };
ACT['adm-edit'] = el => {
  const a = el.dataset.id && S.adminAll ? S.adminAll.find(x => x.id === el.dataset.id) : null;
  formModal({ title: a ? 'Ubah Akun Admin' : 'Tambah Admin', cls: 'sm', values: a || { peran: 'admin' }, fields: [{ k: 'nama', l: 'Nama lengkap', req: 1, minLen: 3, max: 80 }, { k: 'email', l: 'Email', t: 'email', req: 1, max: 120 }, { k: 'password', l: a ? 'Kata sandi baru (opsional)' : 'Kata sandi awal', t: 'password', req: !a, max: 100, ac: 'new-password', h: 'Minimal 8 karakter.' }, { k: 'peran', l: 'Peran', t: 'select', opts: [['admin', 'Admin LBH'], ['superadmin', 'Super Admin']] }],
    async onSubmit(v) { if (v.password && v.password.length < 8) throw new Error('Kata sandi minimal 8 karakter.'); await api('admin.simpan', Object.assign({ id: a && a.id }, v)); toast('Akun admin disimpan.', 'ok'); muatAdmin(); } });
};
ACT['adm-toggle'] = async el => {
  const a = S.adminAll.find(x => x.id === el.dataset.id); if (!a) return; const aktif = a.status === 'aktif';
  if (!(await confirmBox({ judul: (aktif ? 'Nonaktifkan' : 'Aktifkan') + ' admin?', pesan: a.nama + ' ' + (aktif ? 'tidak akan dapat masuk lagi.' : 'dapat masuk kembali.'), ok: aktif ? 'Nonaktifkan' : 'Aktifkan', bahaya: aktif }))) return;
  const lama = a.status; a.status = aktif ? 'nonaktif' : 'aktif'; $('#admBody').innerHTML = adminTable();
  api('pengguna.toggle', { id: a.id }).then(r => { a.status = r.status; $('#admBody').innerHTML = adminTable(); toast('Status admin diperbarui.', 'ok'); }).catch(e => { a.status = lama; $('#admBody').innerHTML = adminTable(); toast(e.message, 'err'); });
};

/* =====================================================================
   PENGATURAN TAMPILAN (khusus Super Admin) — pratinjau langsung, draf, terbit, versi
   ===================================================================== */
const clone = o => JSON.parse(JSON.stringify(o));
const pget = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
function pset(o, p, v) { const ks = p.split('.'); let a = o; for (let i = 0; i < ks.length - 1; i++) a = a[ks[i]]; a[ks[ks.length - 1]] = v; }
const E = () => S.temaEd;
const WARNA_LBL = [['utama', 'Warna utama'], ['utamaGelap', 'Utama gelap'], ['utamaTerang', 'Utama terang'], ['aksen', 'Warna aksen'], ['aksenTerang', 'Aksen terang'], ['latar', 'Latar halaman'], ['kartu', 'Latar kartu'], ['teks', 'Teks utama'], ['teksSekunder', 'Teks sekunder'], ['garis', 'Garis & batas'], ['sukses', 'Status sukses'], ['peringatan', 'Status peringatan'], ['bahaya', 'Status bahaya'], ['info', 'Status info'], ['gradA', 'Gradasi awal'], ['gradB', 'Gradasi akhir']];
const PRESETS = [
  { n: 'Marun Kuning (bawaan)', w: null },
  { n: 'Marun Krem', w: { utama: '#7B1E2B', utamaGelap: '#5A1220', utamaTerang: '#F3D9DC', aksen: '#D9A406', aksenTerang: '#F5DE8C', latar: '#FFF9EB', kartu: '#FFFFFF', teks: '#2B1A1D', teksSekunder: '#6B5A5D', garis: '#E8DCC4', gradA: '#7B1E2B', gradB: '#8F2A3A' } },
  { n: 'Biru Hukum', w: { utama: '#1F4E8C', utamaGelap: '#163A69', utamaTerang: '#DCE8F7', aksen: '#F2B705', aksenTerang: '#FFE27A', latar: '#F3F7FC', kartu: '#FFFFFF', teks: '#14202E', teksSekunder: '#55657A', garis: '#D3DEEE', gradA: '#1F4E8C', gradB: '#3470B5' } },
  { n: 'Hijau Keadilan', w: { utama: '#1E6B4A', utamaGelap: '#134A33', utamaTerang: '#D8EFE4', aksen: '#F2B705', aksenTerang: '#FFE27A', latar: '#F2F8EE', kartu: '#FFFFFF', teks: '#1A2B22', teksSekunder: '#546659', garis: '#D2E3D0', gradA: '#1E6B4A', gradB: '#2E8B66' } }
];
const IKON_OPT = ['hammer', 'file-earmark-text', 'book', 'house', 'bell', 'person-circle', 'chat-dots', 'shield-check', 'bank2', 'people', 'briefcase', 'journal-text', 'search', 'star', 'heart', 'envelope', 'calendar3', 'geo-alt', 'info-circle'];
const FONT_OPT = ['Plus Jakarta Sans', 'Poppins', 'Inter', 'Nunito', 'Roboto', 'Lato'];
const ED_TABS = [['warna', 'palette', 'Warna'], ['bentuk', 'fonts', 'Tipografi & Bentuk'], ['identitas', 'card-image', 'Identitas'], ['splash', 'collection', 'Splash'], ['beranda', 'layout-text-window', 'Beranda & Menu'], ['teks', 'journal-text', 'Teks'], ['versi', 'clock-history', 'Versi']];

function edKontras() {
  const w = E().draf.warna, cek = [];
  const add = (nama, a, b, min) => { const r = kontras(a, b); cek.push({ nama, r, ok: r >= (min || 4.5) }); };
  add('Teks putih di atas warna utama', '#FFFFFF', w.utama); add('Teks putih di awal gradasi', '#FFFFFF', w.gradA); add('Teks putih di akhir gradasi', '#FFFFFF', w.gradB);
  add('Teks utama di atas latar halaman', w.teks, w.latar); add('Teks utama di atas kartu', w.teks, w.kartu); add('Teks sekunder di atas kartu', w.teksSekunder, w.kartu);
  add('Teks gelap di atas warna aksen', w.teks, w.aksen); add('Warna utama (tautan) di atas kartu', w.utama, w.kartu);
  return cek;
}
function edContrastHTML() {
  const c = edKontras(), bad = c.filter(x => !x.ok);
  if (!bad.length) return '<div class="cwarn ok" id="edContrast">' + ic('patch-check') + ' <b>Kontras aman.</b> Semua pasangan warna memenuhi standar keterbacaan (minimal 4,5:1). Terendah ' + Math.min.apply(null, c.map(x => x.r)).toFixed(1) + ':1.</div>';
  return '<div class="cwarn bad" id="edContrast">' + ic('exclamation-triangle') + ' <b>Peringatan kontras:</b> ' + bad.map(x => esc(x.nama) + ' (' + x.r.toFixed(1) + ':1)').join('; ') + '. Teks bisa sulit dibaca. Anda tetap dapat menerbitkan setelah menyetujui peringatan.</div>';
}
const tx = (p, l, o) => { o = o || {}; const v = pget(E().draf, p); return '<div class="fg"><label>' + l + '</label><' + (o.area ? 'textarea rows="' + (o.rows || 4) + '"' : 'input type="text"') + ' class="in" data-ed="' + p + '" maxlength="' + (o.max || 80) + '"' + (o.area ? '>' + esc(v) + '</textarea>' : ' value="' + esc(v) + '">') + '</div>'; };
const edSw = (p, l) => '<label class="sw-row"><span>' + l + '</span><span class="sw"><input type="checkbox" data-ed="' + p + '"' + (pget(E().draf, p) ? ' checked' : '') + '><i></i></span></label>';
const edSeg = (p, opts) => '<div class="seg sm" role="group">' + opts.map(o => '<button type="button" class="' + (pget(E().draf, p) === o[0] ? 'on' : '') + '" data-act="ed-set" data-p="' + p + '" data-v="' + o[0] + '" aria-pressed="' + (pget(E().draf, p) === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
const edSel = (p, l, opts) => '<div class="fg"><label>' + l + '</label><select class="in" data-ed="' + p + '">' + opts.map(o => '<option value="' + esc(o) + '"' + (pget(E().draf, p) === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select></div>';
const edImg = (p, l, jenis) => { const v = pget(E().draf, p); return '<div class="fg"><label>' + l + '</label><div class="imgf"><div class="imgp">' + (v ? '<img src="' + esc(v) + '" alt="">' : ic('image')) + '</div><div><button type="button" class="btn out sm" data-act="ed-img" data-p="' + p + '" data-jenis="' + jenis + '">Pilih gambar</button> <button type="button" class="btn ghost sm" data-act="ed-img-clear" data-p="' + p + '">Hapus</button><div class="hint"></div></div></div></div>'; };

function edPanel() {
  const t = E().draf, tab = E().tab;
  if (tab === 'warna') {
    return '<h3 style="margin-bottom:4px">Tema siap pakai</h3><p class="mut sm" style="margin-bottom:12px">Pilih kombinasi cepat, lalu sesuaikan bila perlu.</p><div class="presets">' + PRESETS.map((p, i) => { const w = p.w || E().bawaan.warna; const on = JSON.stringify([w.utama, w.aksen, w.latar]) === JSON.stringify([t.warna.utama, t.warna.aksen, t.warna.latar]); return '<button type="button" class="preset' + (on ? ' on' : '') + '" data-act="ed-preset" data-i="' + i + '"><i style="background:' + w.utama + '"></i><i style="background:' + w.aksen + '"></i><i style="background:' + w.latar + '"></i><br>' + esc(p.n) + '</button>'; }).join('') + '</div>' +
      '<h3 style="margin-bottom:10px">Warna</h3><div class="cgrid">' + WARNA_LBL.map(x => '<div class="fg"><label for="c_' + x[0] + '">' + x[1] + '</label><input class="in" type="color" id="c_' + x[0] + '" data-ed="warna.' + x[0] + '" value="' + t.warna[x[0]] + '"></div>').join('') + '</div>' +
      '<div class="fg" style="margin-top:12px"><label>Arah gradasi header</label>' + edSeg('gradArah', [['135deg', 'Diagonal'], ['90deg', 'Horizontal'], ['180deg', 'Vertikal'], ['45deg', 'Diagonal ↗']]) + '</div>' + edContrastHTML();
  }
  if (tab === 'bentuk') {
    return '<h3 style="margin-bottom:10px">Tipografi</h3>' + edSel('font', 'Jenis huruf', FONT_OPT) + '<div class="fg"><label>Ukuran teks</label>' + edSeg('ukuranTeks', [['kecil', 'Kecil'], ['normal', 'Normal'], ['besar', 'Besar']]) + '</div>' +
      '<h3 style="margin:18px 0 10px">Bentuk</h3><div class="fg"><label>Kebulatan sudut</label>' + edSeg('sudut', [['tajam', 'Tajam'], ['sedang', 'Sedang'], ['bulat', 'Bulat']]) + '</div><div class="fg"><label>Gaya bayangan kartu</label>' + edSeg('bayangan', [['tanpa', 'Tanpa'], ['lembut', 'Lembut'], ['tegas', 'Tegas']]) + '</div>';
  }
  if (tab === 'identitas') {
    return tx('identitas.namaApp', 'Nama aplikasi (di samping logo & judul tab)', { max: 40 }) + tx('identitas.tagline', 'Tagline', { max: 60 }) + edImg('identitas.logo', 'Logo (PNG/JPG, maks. 1 MB)', 'logo') + edImg('identitas.favicon', 'Favicon', 'favicon') +
      '<div class="fg"><label for="c_bilah">Warna bilah browser</label><input class="in" type="color" id="c_bilah" data-ed="identitas.warnaBilah" value="' + t.identitas.warnaBilah + '"></div>';
  }
  if (tab === 'splash') {
    return '<p class="mut sm" style="margin-bottom:12px">Slide pengantar yang tampil pada kunjungan pertama (maksimal 5).</p>' + t.splash.map((s, i) => '<div class="sub-card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b>Slide ' + (i + 1) + '</b>' + (t.splash.length > 1 ? '<button type="button" class="btn ghost sm" data-act="ed-sp-del" data-i="' + i + '" aria-label="Hapus slide ' + (i + 1) + '">' + ic('trash') + '</button>' : '') + '</div>' + tx('splash.' + i + '.judul', 'Judul', { max: 80 }) + tx('splash.' + i + '.deskripsi', 'Deskripsi', { area: 1, rows: 2, max: 200 }) + edImg('splash.' + i + '.gambar', 'Gambar (opsional)', 'slide') + '</div>').join('') +
      (t.splash.length < 5 ? '<button type="button" class="btn out wide" data-act="ed-sp-add">' + ic('plus-lg') + ' Tambah slide</button>' : '');
  }
  if (tab === 'beranda') {
    return '<h3 style="margin-bottom:6px">Bagian Beranda</h3>' + edSw('beranda.banner', 'Banner pengumuman') + edSw('beranda.lawyer', 'Rekomendasi Lawyer') + edSw('beranda.artikel', 'Artikel Hukum terbaru') + edSw('beranda.infoGratis', 'Kartu "100% Bebas Biaya"') +
      '<div class="cgrid" style="margin-top:10px"><div class="fg"><label>Jumlah lawyer</label><input class="in" type="number" min="2" max="12" data-ed="beranda.jumlahLawyer" value="' + t.beranda.jumlahLawyer + '"></div><div class="fg"><label>Jumlah artikel</label><input class="in" type="number" min="1" max="10" data-ed="beranda.jumlahArtikel" value="' + t.beranda.jumlahArtikel + '"></div></div>' + tx('beranda.sambutan', 'Teks sambutan', { max: 50 }) +
      '<h3 style="margin:18px 0 8px">Menu cepat</h3>' + t.menuCepat.map((m, i) => '<div class="sub-card"><div class="cgrid">' + tx('menuCepat.' + i + '.label', 'Label', { max: 20 }) + tx('menuCepat.' + i + '.sub', 'Keterangan', { max: 24 }) + edSel('menuCepat.' + i + '.ikon', 'Ikon', IKON_OPT) + '</div>' + edSw('menuCepat.' + i + '.tampil', 'Tampilkan menu') + '</div>').join('') +
      '<h3 style="margin:18px 0 8px">Navigasi bawah</h3><p class="mut sm" style="margin-bottom:8px">Menu inti tidak dapat disembunyikan.</p>' + t.navBawah.map((m, i) => '<div class="sub-card"><div class="cgrid">' + tx('navBawah.' + i + '.label', 'Label', { max: 14 }) + edSel('navBawah.' + i + '.ikon', 'Ikon', IKON_OPT.indexOf(m.ikon) >= 0 ? IKON_OPT : IKON_OPT.concat([m.ikon])) + '</div></div>').join('');
  }
  if (tab === 'teks') {
    return '<p class="mut sm" style="margin-bottom:10px">Gunakan <code>## Judul</code> untuk subjudul dan <code>- </code> untuk daftar.</p>' + tx('tentang', 'Teks "Tentang Kami"', { area: 1, rows: 9, max: 6000 }) + tx('privasi', 'Teks "Kebijakan Privasi"', { area: 1, rows: 9, max: 6000 });
  }
  const v = E().versi;
  return '<p class="mut sm" style="margin-bottom:10px">Versi dibuat setiap kali Anda menerbitkan. Disimpan maksimal 20 versi terakhir.</p>' + (v.length ? v.map(x => '<div class="ver"><div style="flex:1;min-width:0"><b>Versi ' + x.nomor + '</b><div class="mut sm">' + tgl(x.waktu) + ' ' + jam(x.waktu) + ' · ' + esc(x.oleh) + (x.catatan ? ' · ' + esc(x.catatan) : '') + '</div></div><button type="button" class="btn out sm" data-act="ed-ver-prev" data-id="' + esc(x.id) + '">Pratinjau</button><button type="button" class="btn pri sm" data-act="ed-ver-pulih" data-id="' + esc(x.id) + '">Kembalikan</button></div>').join('') : '<div class="empty">' + ic('clock-history') + '<b>Belum ada versi</b></div>');
}
function edPreview() {
  const t = E().draf, old = S.tema; let body = '';
  S.tema = t; try { body = R.home.v(); } finally { S.tema = old; }
  const nav = t.navBawah.map((n, i) => '<button type="button" class="' + (i === 0 ? 'on' : '') + '">' + ic(n.ikon) + '<span>' + esc(n.label) + '</span></button>').join('');
  const st = themeCss(t) + ';--grad:linear-gradient(' + t.gradArah + ',' + t.warna.gradA + ',' + t.warna.gradB + ')';
  return '<div class="phone" style="' + st + '" role="img" aria-label="Pratinjau tampilan Beranda"><div class="pv" style="pointer-events:none">' + body + '</div><nav class="bnav">' + nav + '</nav></div>';
}
function edDirty() { return JSON.stringify(E().draf) !== JSON.stringify(E().terbit); }
function edStatus() {
  const e = E(); return (edDirty() ? '<span class="pill s-proses">Draf belum diterbitkan</span>' : '<span class="pill s-selesai">Sama dengan tampilan terbit</span>') + ' <span class="draft-st" id="edSaved">' + (e.saved ? ic('cloud-check') + ' Draf tersimpan ' + jam(e.saved) : '') + '</span>';
}
function edShell() {
  const e = E(); if (!e) return '<div class="pad">' + sk(40, '50%') + '<div style="height:12px"></div>' + sk(300) + '</div>';
  return ph('Pengaturan Tampilan', 'Ubah warna, tipografi, logo, dan konten tampilan. Perubahan disimpan sebagai draf sampai Anda menerbitkannya.',
    '<button type="button" class="btn ghost" data-act="ed-reset">' + ic('arrow-counterclockwise') + ' Reset bawaan</button><button type="button" class="btn out" data-act="ed-revert">Batalkan perubahan</button><button type="button" class="btn pri" data-act="ed-publish">' + ic('cloud-upload') + ' Terbitkan</button>') +
    '<div style="margin:-4px 0 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap" id="edStatus">' + edStatus() + '</div>' +
    '<div class="ed"><div><div class="tabs" role="tablist">' + ED_TABS.map(x => '<button type="button" role="tab" class="' + (e.tab === x[0] ? 'on' : '') + '" aria-selected="' + (e.tab === x[0]) + '" data-act="ed-tab" data-t="' + x[0] + '">' + ic(x[1]) + x[2] + '</button>').join('') + '</div><div class="card cp" id="edPanel">' + edPanel() + '</div></div>' +
    '<aside class="ed-prev" aria-label="Pratinjau langsung"><div class="mut sm tc" style="margin-bottom:8px">Pratinjau langsung</div><div id="edPrev">' + edPreview() + '</div></aside></div>';
}
function edRender() { const r = $('#edRoot'); if (r && S.route === 's-tampilan') r.innerHTML = edShell(); }
async function muatTema() {
  try {
    const d = await api('tema.ambil');
    S.temaEd = { terbit: d.terbit, draf: clone(d.draf || d.terbit), versi: d.versi, bawaan: d.bawaan, tab: (S.temaEd && S.temaEd.tab) || 'warna', saved: d.drafWaktu || '' };
    edRender();
  } catch (e) { S.temaEd = null; const r = $('#edRoot'); if (r) r.innerHTML = '<div class="empty">' + ic('wifi-off') + '<b>Gagal memuat pengaturan</b><p>' + esc(e.message) + '</p><button type="button" class="btn pri" data-act="ed-reload" style="margin-top:12px">Coba Lagi</button></div>'; }
}
ACT['ed-reload'] = () => { const r = $('#edRoot'); if (r) r.innerHTML = edShell(); muatTema(); };
R['s-tampilan'] = { role: 'super', title: 'Pengaturan Tampilan', nav: 's-tampilan', noSoft: true, v() { return '<div class="fade" id="edRoot">' + edShell() + '</div>'; }, after() { if (!S.temaEd) muatTema(); else { api('tema.ambil').then(d => { if (S.route === 's-tampilan' && S.temaEd) { S.temaEd.versi = d.versi; S.temaEd.terbit = d.terbit; } }).catch(() => { }); } } };

let edFontNow = '';
function edChanged(full) {
  const p = $('#edPrev'); if (p) p.innerHTML = edPreview();
  const c = $('#edContrast'); if (c) c.outerHTML = edContrastHTML();
  const s = $('#edStatus'); if (s) s.innerHTML = edStatus();
  if (E().draf.font !== edFontNow) { edFontNow = E().draf.font; loadFont(edFontNow); }
  if (full) { const pn = $('#edPanel'); if (pn) pn.innerHTML = edPanel(); }
  clearTimeout(T.draft);
  T.draft = setTimeout(() => { const e = E(); if (!e) return; api('tema.draf', { tema: e.draf }).then(() => { e.saved = new Date().toISOString(); const x = $('#edSaved'); if (x) x.innerHTML = ic('cloud-check') + ' Draf tersimpan ' + jam(e.saved); }).catch(() => { }); }, 1200);
}
function onEd(el) {
  if (!E()) return; const p = el.dataset.ed; let v;
  if (el.type === 'checkbox') v = el.checked; else if (el.type === 'number') { v = Number(el.value) || 0; } else v = el.value;
  if (el.type === 'color') v = String(v).toUpperCase();
  pset(E().draf, p, v); edChanged(false);
}
ACT['ed-tab'] = el => { E().tab = el.dataset.t; edRender(); };
ACT['ed-set'] = el => { const v = el.dataset.v; pset(E().draf, el.dataset.p, v); edChanged(true); };
ACT['ed-preset'] = el => { const p = PRESETS[+el.dataset.i], w = p.w || E().bawaan.warna; Object.keys(w).forEach(k => { E().draf.warna[k] = w[k]; }); edChanged(true); };
ACT['ed-sp-add'] = () => { E().draf.splash.push({ judul: 'Judul baru', deskripsi: 'Deskripsi slide.', gambar: '' }); edChanged(true); };
ACT['ed-sp-del'] = el => { E().draf.splash.splice(+el.dataset.i, 1); edChanged(true); };
ACT['ed-img'] = el => {
  const p = el.dataset.p, hint = $('.hint', el.parentNode);
  pickFile('image/*', async f => {
    if (hint) hint.textContent = 'Mengunggah...'; UPLOADING++;
    try { const url = await unggahGambar(f, el.dataset.jenis); pset(E().draf, p, url); edChanged(true); toast('Gambar terunggah.', 'ok'); }
    catch (e) { if (hint) hint.textContent = ''; toast(e.message, 'err'); } finally { UPLOADING--; }
  });
};
ACT['ed-img-clear'] = el => { pset(E().draf, el.dataset.p, ''); edChanged(true); };
ACT['ed-reset'] = async () => { if (!(await confirmBox({ judul: 'Reset ke tampilan bawaan?', pesan: 'Seluruh pengaturan pada draf dikembalikan ke nilai awal. Tampilan yang sudah terbit tidak berubah sampai Anda menerbitkan.', ok: 'Reset draf' }))) return; E().draf = clone(E().bawaan); edChanged(true); toast('Draf dikembalikan ke bawaan.', 'ok'); };
ACT['ed-revert'] = async () => { if (!edDirty()) { toast('Tidak ada perubahan.', 'info'); return; } if (!(await confirmBox({ judul: 'Batalkan perubahan?', pesan: 'Draf akan dikembalikan sama dengan tampilan yang sedang terbit.', ok: 'Batalkan perubahan', bahaya: true }))) return; E().draf = clone(E().terbit); edChanged(true); };
function terapkanTema(t) { S.tema = t; applyTheme(t); saveCache(); buildShell(); render(); }
ACT['ed-publish'] = () => {
  const bad = edKontras().filter(x => !x.ok);
  formModal({
    title: 'Terbitkan tampilan?', cls: 'md', submit: 'Terbitkan sekarang',
    top: '<p class="mut" style="margin-bottom:12px">Semua pengguna akan melihat tampilan baru pada pemuatan berikutnya. Pastikan Anda sudah memeriksa pratinjau.</p>' + (bad.length ? '<div class="cwarn bad">' + ic('exclamation-triangle') + ' Kontras rendah pada: ' + bad.map(x => esc(x.nama)).join('; ') + '.</div><label class="chk" style="margin-bottom:12px"><input type="checkbox" name="setuju"><span>Saya memahami peringatan ini dan tetap ingin menerbitkan.</span></label>' : ''),
    fields: [{ k: 'cat', l: 'Catatan versi (opsional)', t: 'text', max: 100, ph: 'Mis. Perbarui logo dan banner' }],
    async onSubmit(v) {
      if (bad.length && !$('input[name=setuju]', $('#mf')).checked) throw new Error('Centang persetujuan untuk melanjutkan.');
      const r = await api('tema.terbitkan', { tema: E().draf, catatan: v.cat }); E().terbit = r.terbit; E().draf = clone(r.terbit); E().versi = r.versi; E().saved = new Date().toISOString();
      terapkanTema(r.terbit); toast('Tampilan diterbitkan (versi ' + r.nomor + ').', 'ok');
    }
  });
};
ACT['ed-ver-prev'] = async el => {
  try { const r = await api('tema.versi', { id: el.dataset.id }); E().draf = clone(r.tema); E().tab = 'warna'; edRender(); edChanged(false); toast('Versi lama dimuat sebagai draf. Terbitkan untuk menerapkannya.', 'info'); } catch (e) { toast(e.message, 'err'); }
};
ACT['ed-ver-pulih'] = async el => {
  const v = E().versi.find(x => x.id === el.dataset.id); if (!v) return;
  if (!(await confirmBox({ judul: 'Kembalikan ke versi ' + v.nomor + '?', pesan: 'Tampilan versi ini akan diterbitkan dan langsung dilihat semua pengguna.', ok: 'Kembalikan' }))) return;
  try { const r = await api('tema.pulihkan', { id: v.id }); E().terbit = r.terbit; E().draf = clone(r.draf); E().versi = r.versi; terapkanTema(r.terbit); toast('Tampilan dikembalikan ke versi ' + v.nomor + '.', 'ok'); } catch (e) { toast(e.message, 'err'); }
};

/* =====================================================================
   PENGENDALI GLOBAL & INISIALISASI
   ===================================================================== */
ACT['modal-close'] = () => closeModal();
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('[data-act]'); if (!el || el.disabled) return;
  const f = ACT[el.dataset.act]; if (!f) return;
  if (el.tagName === 'A') e.preventDefault();
  try { const r = f(el, e); if (r && r.catch) r.catch(x => { toast(x.message || 'Terjadi kesalahan.', 'err'); }); } catch (x) { toast(x.message || 'Terjadi kesalahan.', 'err'); if (window.console) console.error(x); }
});
document.addEventListener('submit', e => {
  const f = e.target.closest && e.target.closest('form[data-form]'); if (!f) return; e.preventDefault();
  const h = FORM[f.dataset.form]; if (h) { try { const r = h(f, e); if (r && r.catch) r.catch(x => toast(x.message, 'err')); } catch (x) { toast(x.message, 'err'); } }
});
function onInput(e) {
  const el = e.target; if (!el || !el.dataset) return;
  if (el.dataset.ed !== undefined) { if (e.type === 'change' && el.type !== 'checkbox' && el.type !== 'color' && el.tagName !== 'SELECT') return; onEd(el); return; }
  if (e.type !== 'input') return;
  const n = el.dataset.in; if (n && typeof IN[n] === 'function') { IN[n](el, e); return; }
  const f = el.closest && el.closest('form[data-in]'); if (f && typeof IN[f.dataset.in] === 'function') { IN[f.dataset.in](el, e); return; }
  if (el.id === 'cin' && typeof IN.cin === 'function') IN.cin(el, e);
}
document.addEventListener('input', onInput);
document.addEventListener('change', e => { if (e.target && e.target.dataset && e.target.dataset.ed !== undefined) onInput(e); });

function init() {
  applyTheme(BOOT.tema);
  const tk = LS.g('slbh_t'), info = tk && tokInfo(tk);
  if (info && info.e > Date.now()) {
    S.token = tk; let c = null; try { c = JSON.parse(LS.g('slbh_b') || 'null'); } catch (e) { c = null; }
    if (c && c.u === info.u && c.d && c.d.user) { applyBoot(c.d); enterApp(); refreshData(true); return; }
    api('app.bootstrap').then(d => { applyBoot(d); saveCache(); enterApp(); }).catch(e => {
      if (e.code === 'SESI') { LS.d('slbh_t'); renderAuth('login'); return; }
      $('#root').innerHTML = '<div class="auth"><div class="card auth-card" style="margin-top:80px;text-align:center"><div class="empty">' + ic('wifi-off') + '<b>Gagal memuat aplikasi</b><p>' + esc(e.message) + '</p><button type="button" class="btn pri" data-act="reload" style="margin-top:12px">Coba Lagi</button></div></div></div>';
    });
    return;
  }
  LS.d('slbh_t'); renderAuth(LS.g('slbh_splash') ? 'login' : 'splash');
}
ACT.reload = () => { location.reload(); };
window.SLBH = { S, go, R, ACT };
init();
})();
