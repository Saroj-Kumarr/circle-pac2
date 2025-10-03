import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Check for authentication token in cookies
  const authToken = request.cookies.get("cpac_auth_token")?.value;

  // For client-side auth, we'll also check localStorage in the components
  // but for server-side middleware, we can only check cookies

  const isAuthenticated = !!authToken;
  const isLoginPage = request.nextUrl.pathname === "/";

  // For demo purposes, we'll allow access to all pages
  // In a real app, you would implement proper authentication checks
  return NextResponse.next();

  /* Uncomment this for real authentication logic
  // If not authenticated and trying to access a protected page, redirect to login
  if (!isAuthenticated && !isLoginPage && !request.nextUrl.pathname.startsWith('/_next')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // If authenticated and trying to access login page, redirect to dashboard
  if (isAuthenticated && isLoginPage) {
    return NextResponse.redirect(new URL('/voter-database', request.url))
  }

  return NextResponse.next()
  */
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
