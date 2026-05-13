import * as z from "zod";

export const createUserSchema = z.object({
   username: z.string().min(5, "minimum 5 char for username"),
   email: z.string().email("invalid email address").min(10, "minimum 10 char for email input"),
   password: z.string().min(6, "minimum 6 char for password input"),
})

export const loginSchema = z.object({
   email: z.string().email("invalid email address"),
   password: z.string().min(6, "minimum 6 char for password input"),
})

export const createTaskSchema = z.object({
   title: z.string("Must be string").min(1, "title is required").max(100, "title must be less than 100 characters"),
   description: z.string("Must be a string").min(1, "description is required").max(500, "description must be less than 500 characters"),
   userId: z.string()
})

export const updateTaskSchema = z.object({
   title: z.string().min(1, "title is required").max(100, "title must be less than 100 characters").optional(),
   description: z.string().min(1, "description is required").max(500, "description must be less than 500 characters").optional(),
   isComepleted: z.boolean().optional().default(false)
})

