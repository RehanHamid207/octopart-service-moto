import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  const hasUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasAnonKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  if (!hasUrl || !hasAnonKey) {
    return NextResponse.json(
      {
        status: 'error',
        service: 'octopart-service-moto',
        owner: 'Muhammad Raihan Hamid',
        nim: '241011700012',
        database: {
          connected: false,
          error: 'Environment variable Supabase belum lengkap',
        },
        env: {
          has_supabase_url: hasUrl,
          has_supabase_anon_key: hasAnonKey,
        },
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }

  const { error } = await supabase
    .from('bookings')
    .select('id', { count: 'exact', head: true });

  const isDbConnected = !error;

  return NextResponse.json(
    {
      status: isDbConnected ? 'ok' : 'degraded',
      service: 'octopart-service-moto',
      owner: 'Muhammad Raihan Hamid',
      nim: '241011700012',
      database: {
        connected: isDbConnected,
        table_checked: 'bookings',
        error: error ? error.message : null,
      },
      env: {
        has_supabase_url: hasUrl,
        has_supabase_anon_key: hasAnonKey,
      },
      timestamp: new Date().toISOString(),
    },
    { status: isDbConnected ? 200 : 503 }
  );
}