"use client"
import { addTaskRequest } from "@/apiCalls"
import { Button } from "@/components/ui/button"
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
import { jwtPayload } from "@/utils/types"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function DialogForm({ user }: { user: jwtPayload }) {
   const [isOpen, setIsOpen] = useState(false)
   const [task, setTask] = useState({ title: "", description: "", userId: user.id })
   const router = useRouter()
   const handleAddTask = () => {
      addTaskRequest(task, router)
      setIsOpen(false)
   }
   return (
      <>

         {/* DIALOG */}
         <Dialog onOpenChange={setIsOpen} open={isOpen}>
            <form onSubmit={() => { setIsOpen(false) }}>
               <DialogTrigger onClick={() => setIsOpen(true)} className={"mb-10 mx-auto w-full"}>
                  <Button variant="outline" className={"cursor-pointer"}>Write new task</Button>
               </DialogTrigger>
               <DialogContent className="sm:max-w-sm">
                  <DialogHeader>
                     <DialogTitle className={"border-b pb-3"}>Create a task</DialogTitle>
                     <DialogDescription className={"my-4"}>
                        Create a new task here
                     </DialogDescription>
                  </DialogHeader>
                  <FieldGroup>
                     <Field>
                        <Label htmlFor="title">Title</Label>
                        <Input onChange={(e) => {
                           setTask({ ...task, title: e.target.value })
                        }} id="title" name="title" value={task.title} required />
                     </Field>
                     <Field>
                        <Label htmlFor="description">Description</Label>
                        <Input onChange={(e) => {
                           setTask({ ...task, description: e.target.value })
                        }} id="description" name="description" value={task.description} required />
                     </Field>
                  </FieldGroup>
                  <DialogFooter>
                     <DialogClose>
                        <Button className={"cursor-pointer"} variant="outline">Cancel</Button>
                     </DialogClose>
                     <Button onClick={handleAddTask} className={"px-6 py-2 cursor-pointer"} type="submit">Add</Button>
                  </DialogFooter>
               </DialogContent>
            </form>
         </Dialog>
      </>
   )
}
