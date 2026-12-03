import { get } from '@vercel/blob';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sqlClient } from '@/lib/db';
import { currentTutor } from '@/lib/session';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  if (!await currentTutor()) return new NextResponse('Sign in required', { status: 401, headers: { 'Cache-Control': 'no-store' } });
  const parsed = z.string().uuid().safeParse(new URL(request.url).searchParams.get('id'));
  if (!parsed.success) return new NextResponse('Invalid student', { status: 400 });
  const rows = await sqlClient()`SELECT avatar_image_path FROM students WHERE id=${parsed.data} AND archived_at IS NULL LIMIT 1`;
  const pathname = rows[0]?.avatar_image_path;
  if (typeof pathname !== 'string') return new NextResponse('Avatar image not found', { status: 404 });
  const blob = await get(pathname, { access: 'private' });
  if (!blob) return new NextResponse('Avatar image not found', { status: 404 });
  const type = pathname.endsWith('.png') ? 'image/png' : pathname.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
  return new NextResponse(blob.stream, { headers: { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'private, no-store' } });
}
