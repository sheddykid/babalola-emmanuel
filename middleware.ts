import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const protectedPath = request.nextUrl.pathname.startsWith("/admin/dashboard");

  if (!url || !key) {
    if (protectedPath) {
      const target = request.nextUrl.clone();
      target.pathname = "/admin";
      target.searchParams.set("setup", "required");
      return NextResponse.redirect(target);
    }
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  if (protectedPath && !user) {
    const target = request.nextUrl.clone();
    target.pathname = "/admin";
    target.searchParams.set("next", "/admin/dashboard");
    return NextResponse.redirect(target);
  }
  if (request.nextUrl.pathname === "/admin" && user) {
    const target = request.nextUrl.clone();
    target.pathname = "/admin/dashboard";
    target.search = "";
    return NextResponse.redirect(target);
  }
  return response;
}

export const config = { matcher: ["/admin/:path*"] };
