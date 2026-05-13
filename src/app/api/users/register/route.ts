import { prisma } from "@/lib/prisma";
import { setCookie } from "@/utils/generateToken";
import { jwtPayload } from "@/utils/types";
import { createUserSchema } from "@/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { User } from "@/generated/prisma/browser";

export async function POST(request: NextRequest) {
   try {
      const body = await request.json() as User
      // validation step
      const result = createUserSchema.safeParse(body)
      if (!result.success) {
         return NextResponse.json(
            { error: result.error.issues[0].message },
            { status: 401 }
         )
      }

      // if user want create an account with the same email
      const user: User | null = await prisma.user.findUnique({
         where: {
            email: body.email
         }
      })

      if (user) {
         return NextResponse.json(
            { message: "This account already has existed" },
            { status: 401 }
         )
      }

      // hashing password 
      const salt = bcrypt.genSaltSync(10);
      const passwordHashing = bcrypt.hashSync(body.password, salt);

      // add user
      const payload: jwtPayload = {
         email: body.email,
         username: body.username,
         image: body.image || null
      }

      const cookie = setCookie(payload)

      const newUser = await prisma.user.create({
         data: {
            username: body.username,
            email: body.email,
            password: passwordHashing,
            image: body.image
         },
         select: {
            username: true,
            image: true
         }
      })

      return NextResponse.json(
         { message: "The account has been created successfully", newUser },
         {
            status: 201, headers: {
               "Set-Cookie": cookie
            }
         }
      )
   } catch (error) {
      console.log(error)
      return NextResponse.json(
         { message: "Internal server error" },
         { status: 500 }
      )
   }
}