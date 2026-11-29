import { FALLBACK_GAS_URL } from '../config/gas';

function cleanUrl(val) {
  if (!val || typeof val !== 'string') return '';
  const trimmed = val.trim().replace(/^["']|["']$/g, '');
  if (!trimmed.startsWith('https://')) return '';
  if (trimmed.includes('GANTI_DENGAN_ID')) return '';
  return trimmed;
}

export function resolveGasConfig() {
  const candidates = [
    ['env:GAS_API_URL', process.env.GAS_API_URL],
    ['env:NEXT_PUBLIC_GAS_API_URL', process.env.NEXT_PUBLIC_GAS_API_URL],
    ['env:GAS_URL', process.env.GAS_URL],
    ['env:APPS_SCRIPT_URL', process.env.APPS_SCRIPT_URL],
    ['config/gas.js', FALLBACK_GAS_URL],
  ];

  for (const [source, raw] of candidates) {
    const url = cleanUrl(raw);
    if (url) {
      return { url, source };
    }
  }
  return { url: '', source: 'none' };
}
