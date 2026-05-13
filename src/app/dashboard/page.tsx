import { TableTasks } from '@/components/TableTasks/TableTasks'
import axios from 'axios'
import { cookies } from 'next/headers'
import jwt from 'jsonwebtoken'
import { redirect } from 'next/navigation'
import { Task } from '@/generated/prisma/client'
import { jwtPayload } from '@/utils/types'
import { DialogForm } from '@/components/Dialog/Dialog'

const DashboarPage = async () => {

  const res = await axios.get("http://localhost:3000/api/tasks")
  const tasks: Task[] = await res.data.tasks
  const token = (await cookies()).get("token")?.value
  if (!token) {
    redirect("/login")
  }
  const user = jwt.verify(token, process.env.PRIVATE_SCRET_KEY as string) as jwtPayload
  const filterTasks = tasks.filter((task) => {
    return task.userId === user.id
  })


  return (
    <div className='container mx-auto pt-5'>
      {/* icon for add tasks */}
      <DialogForm user={user} />
      {/* show tasks in table */}
      <TableTasks user={user} tasks={filterTasks} />

    </div>
  )
}

export default DashboarPage