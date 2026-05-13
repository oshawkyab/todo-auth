"use client"

import { handeUpdateTask } from "@/apiCalls"
import { Button } from "../ui/button"
import {
   Dialog,
   DialogClose,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Task } from '@/generated/prisma/client'
import { Pencil } from "lucide-react"
import React, { useState } from "react"
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime"

const UpdateDialog = ({ task, router }: { task: Task, router: AppRouterInstance }) => {
   const [updateData, setUpdateData] = useState({ title: task.title, description: task.description, isCompleted: task.isCompleted, userId: task.userId })
   const [open, setOpen] = useState(false)

   // handle submit form
   const handleSubmitForm = async (e: React.FormEvent) => {
      e.preventDefault()
      await handeUpdateTask(task.id, updateData, router)
      setOpen(false)
   }

   return (
      <Dialog open={open} onOpenChange={setOpen}>
         <form>

            <DialogTrigger className={"rounded bg-blue-700 cursor-pointer hover:bg-blue-800 transition-all text-blue-950 py-1 px-3"}>
               <Pencil />
            </DialogTrigger>

            <DialogContent className="sm:max-w-sm">
               <DialogHeader>
                  <DialogTitle>Edit Task</DialogTitle>
                  <DialogDescription>
                     Make changes to your task here. Click save when you&apos;re
                     done.
                  </DialogDescription>
               </DialogHeader>
               <FieldGroup>
                  <Field>
                     <Label htmlFor="title">Title</Label>
                     <Input id="title" onChange={(e) => setUpdateData({ ...updateData, title: e.target.value })} value={updateData.title} name="title" autoFocus />
                  </Field>
                  <Field>
                     <Label htmlFor="content">Content</Label>
                     <Input onChange={(e) => setUpdateData({ ...updateData, description: e.target.value })} id="content" name="content" value={updateData.description} />
                  </Field>
               </FieldGroup>
               <DialogFooter>
                  <DialogClose >
                     <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button onClick={handleSubmitForm} type="submit">Save changes</Button>
               </DialogFooter>
            </DialogContent>
         </form>
      </Dialog>
   )
}

export default UpdateDialog