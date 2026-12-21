import { NextResponse } from 'next/server';

const API_BASE_URL = (
  process.env.API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://fcadmin.fctesting.space'
).replace(/\/+$/, '');

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload?.email === 'string' ? payload.email.trim() : '';
  const phone = typeof payload?.phone === 'string' ? payload.phone.trim() : '';

  if (!name || !email || !phone) {
    return NextResponse.json(
      { success: false, message: 'Valid name, email and phone are required.' },
      { status: 400 }
    );
  }

  try {
    const upstreamRes = await fetch(`${API_BASE_URL}/api/school-inquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ name, email, phone }),
      cache: 'no-store',
    });

    const rawText = await upstreamRes.text();
    let data = null;
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      data = null;
    }

    if (!data) {
      return NextResponse.json(
        {
          success: upstreamRes.ok,
          message: upstreamRes.ok
            ? 'Inquiry submitted successfully.'
            : `Upstream server error (${upstreamRes.status}).`,
        },
        { status: upstreamRes.status }
      );
    }

    return NextResponse.json(data, { status: upstreamRes.status });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to reach inquiry service. Please try again later.',
      },
      { status: 502 }
    );
  }
}
