import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';
import { requireTutor } from '@/lib/session';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export async function POST(request: Request) {
  try {
    const body = await request.json() as HandleUploadBody;
    if (body.type !== 'blob.upload-completed') await requireTutor();
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        await requireTutor();
        const payload = JSON.parse(clientPayload || '{}') as { studentId?: string };
        const id = payload.studentId || '';
        if (!/^[0-9a-f-]{36}$/i.test(id) || !pathname.startsWith(`student-avatars/${id}/`) || !/^student-avatars\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|jpeg|png|webp)$/i.test(pathname)) {
          throw new Error('Invalid student avatar path.');
        }
        return { allowedContentTypes: IMAGE_TYPES, maximumSizeInBytes: 5 * 1024 * 1024, addRandomSuffix: false, allowOverwrite: false };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error('Student avatar upload endpoint failed', error);
    const message = error instanceof Error && error.message === 'Authentication required' ? 'Sign in to upload a student avatar.' : 'Could not prepare this avatar upload.';
    return NextResponse.json({ error: message }, { status: message.startsWith('Sign in') ? 401 : 400 });
  }
}
