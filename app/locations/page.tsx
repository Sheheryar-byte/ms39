import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/site";

export default function LocationsIndexPage() {
  redirect(ROUTES.locations);
}
