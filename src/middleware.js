import { NextResponse } from 'next/server';

export function middleware(request) {
    // Add authentication or logging logic
    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/users/:path*', '/devices/:path*'],
};
