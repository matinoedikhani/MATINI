import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const userAgent = request.headers.get('user-agent') || ''

  // تشخیص اگر دستگاه موبایل است
  const isMobile = /mobile|android|iphone|ipad|ipod|blackberry|windows phone/i.test(userAgent)

  // اگر کاربر به root صفحه رفت، صفحه HTML رو بده
  if (pathname === '/') {
    return NextResponse.rewrite(new URL('/index.html', request.url))
  }

  // اگر کاربر به /dashboard رفت
  if (pathname === '/dashboard') {
    // اگر موبایل است، به /mobile هدایت کن
    if (isMobile) {
      return NextResponse.redirect(new URL('/mobile', request.url))
    }
    // اگر desktop است، نسخه desktop رو نشان بده
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/dashboard']
}
