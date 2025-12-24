import { redirect } from "next/navigation";
import { getCurrentRole } from "@/lib/mockAuth";

export default function Home() {
  const role = getCurrentRole();

  if (role === "admin") redirect("/admin");
  redirect("/dashboard");
}
