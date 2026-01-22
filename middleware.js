import { NextResponse } from "next/server";

export function middleware(request){
    const token=request.cookies.get('token');
    const pathname = request.nextUrl.pathname;

    // Protect dashboard route
    if (pathname.startsWith("/dashboard") && !token) {
        return NextResponse.redirect(
        new URL("/", request.url)
        );
    }
}