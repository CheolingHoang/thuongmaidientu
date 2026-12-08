import { put } from '@vercel/blob';
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { UserRole } from '../src-portal/types/portal';

interface TokenClaims {
  uid: string;
  role: UserRole;
  exp: number;
}

const MAX_UPLOAD_BYTES = 4.2 * 1024 * 1024;

function getSigningSecret(): string {
  return process.env.PORTAL_AUTH_SECRET || process.env.BLOB_READ_WRITE_TOKEN || 'nutifood-local-secret';
}

function verifyToken(token: string | null): TokenClaims | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = createHmac('sha256', getSigningSecret()).update(payload).digest('base64url');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as TokenClaims;
    if (!claims.uid || !claims.exp || claims.exp < Date.now()) return null;
    return claims;
  } catch {
    return null;
  }
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export async function POST(request: Request): Promise<Response> {
  try {
    const authHeader = request.headers.get('authorization') || '';
    const token = authHeader.toLowerCase().startsWith('bearer ')
      ? authHeader.slice(7).trim()
      : null;
    const claims = verifyToken(token);
    if (!claims) {
      return jsonResponse(
        { ok: false, error: 'Bạn cần đăng nhập trước khi tải ảnh lên.' },
        401
      );
    }

    const formData = await request.formData();
    const fileEntry = formData.get('file');
    const rawPath = String(formData.get('path') || `uploads/${Date.now()}.jpg`);

    if (!(fileEntry instanceof File)) {
      return jsonResponse({ ok: false, error: 'Không tìm thấy tệp ảnh.' }, 400);
    }
    if (!fileEntry.type.startsWith('image/')) {
      return jsonResponse(
        { ok: false, error: 'Chỉ hỗ trợ tải lên tệp hình ảnh (JPG, PNG, WEBP).' },
        400
      );
    }
    if (fileEntry.size > MAX_UPLOAD_BYTES) {
      return jsonResponse(
        { ok: false, error: 'Ảnh tải lên quá lớn. Vui lòng chọn ảnh nhẹ hơn.' },
        413
      );
    }

    const safePath = rawPath
      .replace(/\.\./g, '')
      .replace(/^\/+/, '')
      .replace(/[^a-zA-Z0-9._/-]/g, '_');

    const blob = await put(`uploads/${safePath}`, fileEntry, {
      access: 'public',
      addRandomSuffix: true,
      contentType: fileEntry.type
    });

    return jsonResponse({
      ok: true,
      url: blob.url,
      storagePath: blob.url
    });
  } catch (err) {
    return jsonResponse(
      { ok: false, error: err instanceof Error ? err.message : 'Lỗi tải ảnh lên.' },
      500
    );
  }
}
