export type createUserDto = {
   username: string;
   email: string;
   password: string;
   image?: string;
}
export interface loginDto {
   email: string;
   password: string
}
export interface createTaskDto {
   title: string;
   description: string;
   userId: string
}

export interface UpdateTaskDto {
   title?: string;
   description?: string;
   isCompleted?: boolean
}