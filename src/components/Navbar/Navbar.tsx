import Link from "next/link"
import { verifyTokenForPage } from "@/utils/generateToken"
import { jwtPayload } from "@/utils/types"
import Image, { StaticImageData } from "next/image"
import LogoutButton from "./LogoutButton"
import image from "@/assets/images/unknown.jpg"

const Navbar = async () => {
   const userPayload: jwtPayload | null = await verifyTokenForPage()
   const pic: string | StaticImageData = userPayload?.image || image


   return (
      <nav className="py-4 px-6 sticky-top z-20 bg-transparent backdrop-blur-2xl shadow-md border-slate-700 border-b">
         <div className="container mx-auto flex items-center justify-between">

            {/* logo */}
            <h1 className="text-3xl font-bold italic">Todo</h1>

            {/* other links */}
            <div className="flex items-center space-x-5">

               {!userPayload && (
                  <>
                     <Link className="text-md py-2 px-4 rounded  dark:bg-black/30 border hover:bg-slate-400 dark:hover:bg-black hover:border-white hover:scale-105 transition-all duration-200" href={"/login"}>Login</Link>
                     <Link className="text-md py-2 px-4 rounded  dark:bg-black/30 border hover:bg-slate-400 dark:hover:bg-black hover:border-white hover:scale-105 transition-all duration-200" href={"/register"}>Register</Link>


                  </>
               )}

               {/* // ADD PROFILE IMAGE AND USERNAME IF USER IS LOGGED IN  */}
               {userPayload && (
                  <div className="flex items-center space-x-4 p-1">
                     <Image src={pic} width={30} height={30} alt="user-picture" className="rounded-full" />
                     <h4 className="font-bold text-xl">{userPayload.username}</h4>
                     <LogoutButton />
                  </div>
               )}


            </div>

         </div>

      </nav>
   )
}

export default Navbar