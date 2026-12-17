import 'server-only';
import { NextResponse } from 'next/server';

export function notFound(caseId: string) {
  return NextResponse.json({ error: `Case "${caseId}" not found` }, { status: 404 });
}

export function ok<T>(data: T) {
  return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } });
}
