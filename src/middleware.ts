export default function middleware(req: any) {
  return intlMiddleware(req);
}

export const config = {
  matcher: [
    "/((?!.+\\.[\\w]+$|_next).*)",
    "/",
    "/server-api/(.*)",
    "/(api|trpc)(.*)",
    "/(ja|ko|hi|ru|de|es|pt|ar|id|fr)/:path*",
  ],
};
