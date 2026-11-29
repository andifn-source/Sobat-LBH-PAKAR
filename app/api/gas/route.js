import { NextResponse } from 'next/server';
import { resolveGasConfig } from '../../../lib/gasUrl';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { url, source } = resolveGasConfig();
  const { searchParams } = new URL(request.url);
  const wantTest = searchParams.get('test') === '1';

  const info = {
    status: url ? 'ok' : 'not_configured',
    app: 'SOBAT LBH PAKAR API Proxy',
    configured: Boolean(url),
    source,
  };

  if (wantTest && url) {
    try {
      const upstream = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ aksi: '__boot__' }),
        redirect: 'follow',
        cache: 'no-store',
      });
      const text = await upstream.text();
      info.httpStatus = upstream.status;
      info.finalUrl = upstream.url;
      try {
        const json = JSON.parse(text);
        info.bridgeTest = json && json.success ? 'OK (Terhubung ke Apps Script)' : 'GAS mengembalikan error';
      } catch {
        const titleMatch = text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        info.bridgeTest = 'GAGAL: Respons bukan JSON';
        info.googleTitle = titleMatch ? titleMatch[1].trim() : '(tanpa title)';
        info.googleSnippet = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
      }
    } catch (e) {
      info.bridgeTest = 'GAGAL: ' + (e && e.message ? e.message : String(e));
    }
  }

  return NextResponse.json(info, { status: 200 });
}

export async function POST(request) {
  const { url } = resolveGasConfig();
  if (!url) {
    return NextResponse.json(
      {
        success: false,
        data: null,
        message: 'URL Apps Script belum diisi di config/gas.js atau GAS_API_URL Vercel.',
        code: 'CONFIG',
      },
      { status: 500 }
    );
  }

  try {
    const rawBody = await request.text();
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: rawBody,
      redirect: 'follow',
      cache: 'no-store',
    });

    const text = await upstream.text();
    try {
      const json = JSON.parse(text);
      return NextResponse.json(json, { status: 200 });
    } catch {
      const titleMatch = text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      return NextResponse.json(
        {
          success: false,
          data: null,
          message:
            'Respons GAS bukan JSON (' +
            upstream.status +
            (titleMatch ? ' - ' + titleMatch[1].trim() : '') +
            '). Buka /api/gas?test=1 untuk detail.',
          code: 'UPSTREAM_HTML',
        },
        { status: 502 }
      );
    }
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        data: null,
        message: err && err.message ? err.message : 'Gagal menghubungi server Apps Script.',
        code: 'NET',
      },
      { status: 502 }
    );
  }
}