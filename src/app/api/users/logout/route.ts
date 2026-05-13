import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
export async function GET(request: NextRequest) {
   try {
      
      // delete cookies to logout from session
      const cookieStore = await cookies()
      cookieStore.delete("token")
      return NextResponse.json(
         { messae: "You are logged out successfully" },
         { status: 200 }
      )

   } catch (error) {
      console.log(error)
      return NextResponse.json(
         { message: "Internal server error" },
         { status: 500 }
      )
   }
}