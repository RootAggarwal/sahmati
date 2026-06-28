export { clerkMiddleware as middleware } from "@clerk/nextjs/server";

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"]
};

