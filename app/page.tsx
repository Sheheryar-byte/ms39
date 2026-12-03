import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/site";

export default function Home() {
  redirect(ROUTES.pillar);
}
