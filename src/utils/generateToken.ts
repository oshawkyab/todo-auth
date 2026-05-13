import jwt from "jsonwebtoken";
import { serialize } from "cookie";
import { jwtPayload } from "./types";
import { cookies } from "next/headers";

// get a scret key
const key = process.env.PRIVATE_SCRET_KEY

// generate a new token for 10 days
export function generateToken(payload: jwtPayload): string | null {
   if (!key) return null
   const token = jwt.sign(payload, key, {
      expiresIn: "10d"
   })
   return token
}

// handle verify token
export function verifyToken(token: string ): jwtPayload | null {
   if (!key) return null;
   if(!token) return null
   return jwt.verify(token, key) as jwtPayload;
}

export async function verifyTokenForPage(): Promise<jwtPayload | null> {
   const cookieStore = await cookies()
   const token = cookieStore.get("token")?.value
   if(!token) return null
   const payload = verifyToken(token)
   return payload
}



// use generate token and return cookies to set in headers
export function setCookie(payload: jwtPayload): string {
   const token = generateToken(payload) as string
   const cookie = serialize("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
   });
   return cookie
}