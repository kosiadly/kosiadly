import { ROLES } from "@/lib/constants";
import { redirect } from "next/navigation";

export default function DashboardRedirect() {
  redirect(ROLES[0].dashboardPath);
}
