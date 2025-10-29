import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/videos')) {
    const token = request.cookies.get('member')?.value;
    if (!token) {
      const joinUrl = new URL('/member/join', request.url);
      joinUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(joinUrl);
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ['/videos/:path*'] };
