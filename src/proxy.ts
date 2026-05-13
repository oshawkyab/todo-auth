import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
   try {
      // هات التوكن من الكوكي
      const token = request.cookies.get("token")?.value;

      // لو مفيش توكن
      if (!token) {
        return NextResponse.redirect(new URL("/login", request.url))
      }

      return NextResponse.next();

   } catch (error) {
      console.log(error)
      return NextResponse.redirect(
         new URL("/login", request.url)
      );
   }
}


export const config = {
  matcher: [
    "/dashboard",
    "/"
  ],
};