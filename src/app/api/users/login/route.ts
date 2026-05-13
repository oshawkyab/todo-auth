import { prisma } from "@/lib/prisma";
import { loginDto } from "@/utils/dto";
import { loginSchema } from "@/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { User } from "@/generated/prisma/client";
import { setCookie } from "@/utils/generateToken";
import { jwtPayload } from "@/utils/types";

export async function POST(request: NextRequest) {
   try {
      const body = await request.json() as loginDto
      // validation
      const result = loginSchema.safeParse(body)
      if (!result.success) {
         return NextResponse.json(
            { error: result.error.issues[0].message },
            { status: 401 }
         )
      }

      // get user from db by email
      const userFromDB: User | null = await prisma.user.findUnique({
         where: {
            email: body.email
         }
      })
      if (!userFromDB) {
         return NextResponse.json(
            { message: "This account is not found, can register new account" },
            { status: 401 }
         )
      }

      // check for password 

      const isPasswordMatched = await bcrypt.compare(body.password, userFromDB.password);
      if (!isPasswordMatched) {
         return NextResponse.json(
            { message: "password or email is not correct" },
            { status: 401 }
         )
      }

      // add login auth logic
      const payload: jwtPayload = {
         username: userFromDB.username,
         email: userFromDB.email,
         image: userFromDB.image,
         id: userFromDB.id
      }
      const cookie = setCookie(payload)
      return NextResponse.json({ message: "You are logged in successfully" }, {
         status: 200, headers: {
            "Set-Cookie": cookie
         }
      })

   } catch (error) {
      console.log(error)
      return NextResponse.json(
         { message: "Internal server error" },
         { status: 500 }
      )
   }
}