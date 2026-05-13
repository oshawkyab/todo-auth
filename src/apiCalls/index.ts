
import { User } from "@/generated/prisma/client";
import { createTaskDto, UpdateTaskDto } from "@/utils/dto";
import axios, { AxiosError } from "axios";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { toast } from "react-toastify";


// login request
export async function loginHandleRequest(payload: { email: string, password: string }, router: AppRouterInstance) {

   try {
      const res = await axios.post("http://localhost:3000/api/users/login",
         {
            email: payload.email,
            password: payload.password
         }
      )
      toast.success(res.data.message)
      console.log("Hello world")
      router.replace("/dashboard")
      router.refresh()
   } catch (error) {
      const axiosError = error as AxiosError<any>
      const message = axiosError?.response?.data?.message || axiosError?.response?.data?.error || "An error occurred"
      toast.error(message)
   }

}

// register new user
export async function registerHandleRequest(payload: { username: string; password: string; image?: string; email: string }, router: AppRouterInstance) {

   try {
      const res = await axios.post("http://localhost:3000/api/users/register",
         {
            email: payload.email,
            password: payload.password,
            username: payload.username,
            image: payload.image
         }
      )
      toast.success(res.data.message)
      router.replace("/dashboard")
      router.refresh()
   } catch (error) {
      const axiosError = error as AxiosError<any>
      const message = axiosError?.response?.data?.message || axiosError?.response?.data?.error || "An error occurred"
      toast.error(message)
   }

}

// handle logout request
export async function handleLogoutRequest(router: AppRouterInstance) {
   try {
      const res = await axios.get("http://localhost:3000/api/users/logout")
      toast.success(res.data.message)
      router.refresh()
   } catch (error) {
      console.log(error)
      toast.error("Somthing went wrong")
   }
}

// HANDLE DELETE TASK REQUEST
export async function handeDeleteTask(taskId: string, router: AppRouterInstance) {
   try {
      const res = await axios.delete(`http://localhost:3000/api/tasks/${taskId}`)
      toast.success(res.data.message)
      router.refresh()
   } catch (error) {
      const axiosError = error as AxiosError<any>
      const message = axiosError?.response?.data?.message || axiosError?.response?.data?.error || "An error occurred"
      toast.error(message)
   }

}

// HANDLE UPDATE TASK REQUEST
export async function handeUpdateTask(taskId: string, data: UpdateTaskDto, router: AppRouterInstance) {
   try {
      const res = await axios.put(`http://localhost:3000/api/tasks/${taskId}`, data)
      toast.success(res.data.message)
      router.refresh()
   } catch (error) {
      const axiosError = error as AxiosError<any>
      const message = axiosError?.response?.data?.message || axiosError?.response?.data?.error || "An error occurred"
      toast.error(message)
   }

}

// HANDLE CREATE A NEW TASK
export async function addTaskRequest(data: createTaskDto, router: AppRouterInstance) {
   try {
      const res = await axios.post(`http://localhost:3000/api/tasks`, data)
      toast.success(res.data.message)
      router.refresh()
   } catch (error) {
      const axiosError = error as AxiosError<any>
      const message = axiosError?.response?.data?.message || axiosError?.response?.data?.error || "An error occurred"
      toast.error(message)
   }

}


