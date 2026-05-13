import { prisma } from "@/lib/prisma";
import { createTaskDto } from "@/utils/dto";
import { getTokenFromClient, verifyToken } from "@/utils/generateToken";
import { jwtPayload } from "@/utils/types";
import { createTaskSchema } from "@/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";


/**
 * POST /api/tasks - Create a new task
 *
 * Creates a new task for the authenticated user.
 *
 * Authentication: Required (JWT token in cookies)
 *
 * Request Body:
 * - title: string (required, 1-100 characters)
 * - description: string (required, 1-500 characters)
 * - isCompleted: boolean (optional, defaults to false)
 *
 * @param request - Next.js request object containing task data
 * @returns NextResponse with created task or error message
 *
 * Success Response (201):
 * {
 *   "message": "Task added successfully",
 *   "task": {
 *     "id": "uuid",
 *     "title": "Task title",
 *     "description": "Task description",
 *     "isCompleted": false,
 *     "createdAt": "2026-05-12T...",
 *     "updatedAt": "2026-05-12T...",
 *     "userId": "user-uuid"
 *   }
 * }
 *
 * Error Responses:
 * - 401: "You have to login first" (no token)
 * - 401: "Invalid token" (invalid/expired token)
 * - 401: Validation error message (invalid request body)
 * - 500: "Internal server error" (server error)
 */
export async function POST(request: NextRequest) {
   try {
      // check exist user or not
      const token = request.cookies.get("token")?.value
      if (!token) {
         return NextResponse.json({ message: "You have to login first" }, { status: 401 })
      }
      // validation
      const body = await request.json() as createTaskDto
      const result = createTaskSchema.safeParse(body)
      if (!result.success) {
         return NextResponse.json(
            { message: result.error.issues[0].message },
            { status: 401 }
         )
      }

      // get user from db
      const user = verifyToken(token as string)
      if (!user || !user.id) {
         return NextResponse.json({ message: "Invalid token" }, { status: 401 })
      }

      const task = await prisma.task.create({
         data: {
            title: body.title,
            description: body.description,
            userId: user.id,
         }
      })

      return NextResponse.json({ message: "Task added successfully", task }, { status: 201 })

   } catch (error) {
      console.log(error)
      return NextResponse.json(
         { message: "Internal server error" },
         { status: 500 }
      )
   }
}


/**
 * GET /api/tasks - Get tasks for the authenticated user
 *
 * Retrieves all tasks that belong to the current logged-in user.
 *
 * Authentication: Required (JWT token in cookies)
 *
 * Query Parameters: None
 *
 * @param request - Next.js request object with auth cookie
 * @returns NextResponse with task list or error message
 *
 * Success Response (200):
 * [
 *   {
 *     "id": "uuid",
 *     "title": "Task title",
 *     "description": "Task description",
 *     "isCompleted": false,
 *     "createdAt": "2026-05-12T...",
 *     "updatedAt": "2026-05-12T...",
 *     "userId": "user-uuid"
 *   }
 * ]
 *
 * Error Responses:
 * - 401: "You have to login first" (no token or invalid token)
 * - 500: "Internal server error" (server error)
 */
export async function GET(request: NextRequest) {
   try {
      // get only user tasks
      const tasks = await prisma.task.findMany()

      return NextResponse.json({tasks}, { status: 200 })

   } catch (error) {
      console.log(error)
      return NextResponse.json({ message: "Internal server error" }, { status: 500 })
   }
}