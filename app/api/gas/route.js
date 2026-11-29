import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    app: 'SOBAT LBH PAKAR API Proxy',
    configured: Boolean(process.env.GAS_API_URL),
  });
}

export async function POST(request) {
  const gasUrl = process.env.GAS_API_URL;
  if (!gasUrl) {
    return NextResponse.json(
      {
        success: false,
        data: null,
        message: 'GAS_API_URL belum diatur di Environment Variables Vercel.',
        code: 'CONFIG',
      },
      { status: 500 }
    );
  }

  try {
    const rawBody = await request.text();
    const upstream = await fetch(gasUrl, {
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
      return NextResponse.json(
        {
          success: false,
          data: null,
          message:
            'Respons Google Apps Script bukan JSON. Pastikan file VercelBridge.gs sudah ditambahkan, versi deployment baru sudah diterbitkan, dan akses Web App diatur ke "Siapa saja".',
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
