import { NextResponse } from 'next/server';

const PROTECTED = ['/dashboard', '/risk-assessment', '/threats', '/ml-simulation'];
const AUTH_ONLY = ['/auth/login', '/auth/register'];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Cookie yoki header orqali sessiyani tekshirish
  const token = request.cookies.get('cs-token')?.value
    || request.cookies.get('cybershield-token')?.value;

  const isProtected = PROTECTED.some(r => pathname.startsWith(r));
  const isAuthRoute  = AUTH_ONLY.some(r => pathname.startsWith(r));

  // Himoyalangan sahifaga token yo\'q bo'lsa — login ga yo'naltir
  if (isProtected && !token) {
    const url = new URL('/auth/login', request.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  // Token bor bo'lsa auth sahifalariga kirmaslik
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/risk-assessment/:path*',
    '/threats/:path*',
    '/ml-simulation/:path*',
    '/auth/:path*',
  ],
};
