"use client"
import {
   Table,
   TableBody,
   TableCaption,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from "@/components/ui/table"
import { Button } from "../ui/button"
import { Trash } from "lucide-react"
import { Task } from "@/generated/prisma/client"
import { jwtPayload } from "@/utils/types"
import { handeDeleteTask, handeUpdateTask } from "@/apiCalls"
import { useRouter } from "next/navigation"
import UpdateDialog from "./UpdateDialoge"
import { UpdateTaskDto } from "@/utils/dto"


export function TableTasks({ tasks, user }: { tasks: Task[], user: jwtPayload }) {


   const router = useRouter()

   const handleDeleteClick = (taskId: string) => {
      handeDeleteTask(taskId, router)
   }

   const handleToggleStatus = (task: UpdateTaskDto, taskId: string) => {
      handeUpdateTask(taskId, {isCompleted: !task.isCompleted}, router)
   }

   return (
      <Table>
         <TableCaption className="font-bold text-xl">Table To Show My Tasks</TableCaption>
         <TableHeader>
            <TableRow>
               <TableHead className="font-bold">Title</TableHead>
               <TableHead className="font-bold">Content</TableHead>
               <TableHead className="font-bold ">Status</TableHead>
               <TableHead className="font-bold text-center">Date</TableHead>
               <TableHead className="font-bold text-center">Actions</TableHead>
            </TableRow>
         </TableHeader>
         <TableBody >
            {tasks.map((task) => (
               <TableRow key={task.id}>
                  <TableCell>{task.title}</TableCell>
                  <TableCell className="w-1/2">{task.description}</TableCell>
                  <TableCell><Button onClick={() => handleToggleStatus(task, task.id)} className={`${task.isCompleted ? "bg-green-700" : "bg-black"} mx-auto cursor-pointer`}>{task.isCompleted ? "Completed" : "Pending"} </Button></TableCell>
                  <TableCell>{new Date(task.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-center w-full flex items-center justify-center space-x-4">
                     <Button onClick={() => handleDeleteClick(task.id)} className={"px-4 bg-red-700 cursor-pointer hover:bg-red-800 transition-all text-red-950"} variant={"default"}><Trash /></Button>

                     {/* button for edit */}
                     <UpdateDialog router={router} task={task} />


                  </TableCell>
               </TableRow>
            ))}
         </TableBody>

      </Table>
   )
}
