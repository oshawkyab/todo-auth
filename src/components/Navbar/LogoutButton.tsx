"use client"
import { handleLogoutRequest } from '@/apiCalls'
import { Button } from '../ui/button'
import { useRouter } from 'next/navigation'

const LogoutButton = () => {
   const router = useRouter()
   const handleLogoutClick = () => {
      handleLogoutRequest(router)
   }
  return (
     <Button onClick={handleLogoutClick} variant={"destructive"} className={"shadow cursor-pointer ml-5"}>Sign out</Button>
  )
}

export default LogoutButton