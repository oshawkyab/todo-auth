"use client"
import { registerHandleRequest } from '@/apiCalls';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'


const RegisterForm = () => {
   const [registerData, setRegisterData] = useState({ username: "", email: "", image: "", password: "" })
   const router = useRouter()

   // handle upload image
   async function handleUpload(
      e: React.ChangeEvent<HTMLInputElement>
   ) {
      const file = e.target.files?.[0];

      if (!file) return;

      const formData = new FormData();

      formData.append("file", file);
      formData.append(
         "upload_preset",
         "todo-app"
      );

      const res = await fetch(
         "https://api.cloudinary.com/v1_1/dwtz0v6fi/image/upload",
         {
            method: "POST",
            body: formData,
         }
      );

      const data = await res.json();

      setRegisterData({ ...registerData, image: data.secure_url });
   }

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      
      registerHandleRequest({ username: registerData.username, password: registerData.password, image: registerData.image, email: registerData.email }, router)
   }

   return (
      <div>
         <section className="bg-gray-50 dark:bg-gray-900">
            <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

               <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                  <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                     <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                        Craete new user
                     </h1>
                     <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6" action="#">
                        <div>
                           <label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">username</label>
                           <input value={registerData.username} onChange={(e) => setRegisterData({...registerData, username: e.target.value})} type="text" name="username" id="username" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="omar" required />
                        </div>
                        <div>
                           <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                           <input value={registerData.email} onChange={(e) => setRegisterData({...registerData, email: e.target.value})} type="email" name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" required />
                        </div>
                        <div>
                           <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                           <input value={registerData.password} onChange={(e) => setRegisterData({...registerData, password: e.target.value})} type="password" name="password" id="password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                        </div>
                        <div>
                           <label className="block mb-2.5 text-sm font-medium text-heading" htmlFor="file_input">Upload file</label>
                           <input onChange={handleUpload} className="p-2 rounded cursor-pointer bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full shadow-xs placeholder:text-body" aria-describedby="file_input_help" id="file_input" type="file" />
                           <p className="mt-1 text-sm text-gray-500 dark:text-gray-300" id="file_input_help">SVG, PNG, JPG or GIF (MAX. 800x400px).</p>
                        </div>

                        <button type="submit" className="w-full border dark:text-white text-black bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">Sign up</button>

                     </form>
                  </div>
               </div>
            </div>
         </section>
      </div>
   )
}

export default RegisterForm