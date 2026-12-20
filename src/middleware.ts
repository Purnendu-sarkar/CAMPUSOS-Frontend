import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
	const pathname = request.nextUrl.pathname;
	if ((pathname === "/login" || pathname === "/register") && request.cookies.has("accessToken")) {
		return NextResponse.redirect(new URL("/student", request.url));
	}
	return NextResponse.next();
}

export const config = { matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"] };
