import { NextResponse } from "next/server";

export const config = {
  matcher: "/integrations/:path*",
};

export function middleware(request) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-createxyz-project-id", "fbeedf0f-49ca-412b-9b6e-ad615c442968");
  requestHeaders.set("x-createxyz-project-group-id", "53ac4980-7dc4-409f-a60f-4909abbf5872");


  request.nextUrl.href = `https://www.createanything.com/${request.nextUrl.pathname}`;

  return NextResponse.rewrite(request.nextUrl, {
    request: {
      headers: requestHeaders,
    },
  });
}