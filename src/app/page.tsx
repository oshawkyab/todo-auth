import { verifyTokenForPage } from "@/utils/generateToken";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await verifyTokenForPage()
  if(!user) redirect("/login")
  if(user) redirect("/dashboard")
}
