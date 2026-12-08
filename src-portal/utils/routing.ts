import { PortalSurface } from '../types/portal';

const MEMBER_HOST_HINT = 'nutifood-thanhvien.vercel.app';
const ADMIN_HOST_HINT = 'nutifood-quantri.vercel.app';

export function getPortalSurface(): PortalSurface {
  if (typeof window === 'undefined') return 'member';
  const pathname = window.location.pathname.toLowerCase();
  const hostname = window.location.hostname.toLowerCase();

  if (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    hostname.includes('-admin') ||
    hostname.includes('-quantri')
  ) {
    return 'admin';
  }
  return 'member';
}

export function buildMemberPortalUrl(email?: string): string {
  if (typeof window === 'undefined') return '';
  const hostname = window.location.hostname.toLowerCase();
  let baseUrl = `${window.location.origin}/thanh-vien`;

  if (hostname === ADMIN_HOST_HINT || hostname === MEMBER_HOST_HINT) {
    baseUrl = `https://${MEMBER_HOST_HINT}`;
  } else if (hostname.includes('-quantri')) {
    baseUrl = `${window.location.protocol}//${hostname.replace('-quantri', '-thanhvien')}`;
  } else if (hostname.includes('-admin')) {
    baseUrl = `${window.location.protocol}//${hostname.replace('-admin', '-thanhvien')}`;
  }

  const url = new URL(baseUrl);
  if (email) {
    url.searchParams.set('email', email);
  }
  return url.toString();
}

export function buildAdminPortalUrl(): string {
  if (typeof window === 'undefined') return '';
  const hostname = window.location.hostname.toLowerCase();
  if (hostname === MEMBER_HOST_HINT || hostname === ADMIN_HOST_HINT) {
    return `https://${ADMIN_HOST_HINT}`;
  }
  if (hostname.includes('-thanhvien')) {
    return `${window.location.protocol}//${hostname.replace('-thanhvien', '-quantri')}`;
  }
  return `${window.location.origin}/admin`;
}
