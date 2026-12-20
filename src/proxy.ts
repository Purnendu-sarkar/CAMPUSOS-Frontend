import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function proxy(request: NextRequest) {
	const pathname = request.nextUrl.pathname;
	const hasAccessToken = Boolean(request.cookies.get("accessToken")?.value);
	if (hasAccessToken && (pathname === "/login" || pathname === "/register")) {
		return NextResponse.redirect(new URL("/student", request.url));
	}
	return NextResponse.next();
}

export const config = { matcher: ["/login", "/register"] };
