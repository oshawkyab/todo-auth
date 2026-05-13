import { prisma } from "@/lib/prisma";
import { UpdateTaskDto } from "@/utils/dto";
import { verifyToken } from "@/utils/generateToken";
import { updateTaskSchema } from "@/utils/validation";
import { NextRequest, NextResponse } from "next/server";

interface props {
   params: Promise<{ taskId: string }>
}

/*
 * method DELETE
 * @url ~/api/tasks/:id 
 * @access private (only user has this task can delete) 
 */
export async function DELETE(request: NextRequest, { params }: props) {
   try {
      const { taskId } = await params

      // get token to get user
      const token = request.cookies.get("token")?.value
      const user = verifyToken(token as string)
      if (!user) {
         return NextResponse.json(
            { message: "You have to login first" },
            { status: 401 }
         )
      }

      // get task from db by taskId
      const task = await prisma.task.findUnique({
         where: {
            id: taskId
         }
      })
      if (!task) {
         return NextResponse.json(
            { message: "the task not found" },
            { status: 401 }
         )
      }

      // check the task has this user or not
      if (task?.userId !== user.id) {
         return NextResponse.json(
            { message: "Your not have access on this task, access denied" },
            { status: 403 }
         )
      }

      // delete task
      await prisma.task.delete({
         where: {
            id: taskId
         }
      })

      return NextResponse.json(
         { message: "The task has been deleted" },
         { status: 201 }
      )

   } catch (error) {
      console.log(error)
      return NextResponse.json(
         { message: "Internal server error" },
         { status: 500 }
      )
   }
}

/*
 * method PUT
 * @url ~/api/tasks/:id 
 * @access private (only user has this task can update) 
 */
export async function PUT(request: NextRequest, { params }: props) {
   try {

      const { taskId } = await params

      const body = await request.json() as UpdateTaskDto
      // validation
      const result = updateTaskSchema.safeParse(body)
      if (!result.success) {
         return NextResponse.json(
            { message: result.error.issues[0].message },
            { status: 404 }
         )
      }

      // get user 
      const token = request.cookies.get("token")?.value
      const user = verifyToken(token as string)
      if (!user) {
         return NextResponse.json(
            { message: "You have to login first" },
            { status: 401 }
         )
      }

      // get task
      const task = await prisma.task.findUnique({
         where: {
            id: taskId
         }
      })
      if (!task) {
         return NextResponse.json(
            { message: "the task not found" },
            { status: 401 }
         )
      }

      // check user has this task or not
      if (user.id !== task.userId) {
         return NextResponse.json(
            { message: "Your not have access on this task, access denied" },
            { status: 403 }
         )
      }

      // update task
      const taskUpdate = await prisma.task.update(
         {
            where: {
               id: taskId
            },
            data: {
               title: body.title,
               description: body.description,
               isCompleted: body.isCompleted
            }
         }
      )

      return NextResponse.json(
         { message: "Task has been updated", taskUpdate },
         { status: 201 }
      )

   } catch (error) {
      console.log(error)
      return NextResponse.json(
         { message: "Internal server error" },
         { status: 500 }
      )
   }
}

// 52fb413b-44af-40a5-be9a-0dc995848e44