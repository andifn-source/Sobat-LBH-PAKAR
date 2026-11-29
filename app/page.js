import SobatApp from './SobatApp';
import { DEFAULT_BOOT } from '../lib/defaultTheme';
import { resolveGasConfig } from '../lib/gasUrl';

export const dynamic = 'force-dynamic';

async function loadInitialBoot() {
  const { url } = resolveGasConfig();
  if (!url) return DEFAULT_BOOT;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ aksi: '__boot__' }),
      redirect: 'follow',
      cache: 'no-store',
      signal: ctrl.signal,
    });
    const text = await res.text();
    const json = JSON.parse(text);
    if (json && json.success && json.data && json.data.tema) {
      return json.data;
    }
  } catch {
    // Gunakan tema bawaan bila GAS lambat merespons
  } finally {
    clearTimeout(timer);
  }
  return DEFAULT_BOOT;
}

export default async function HomePage() {
  const boot = await loadInitialBoot();
  return <SobatApp initialBoot={boot} />;
}
