import { redirect } from "next/navigation";
import { verifyAdminSession } from "@/lib/admin-auth";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authenticated = await verifyAdminSession();

  if (!authenticated) {
    redirect("/admin/login");
  }

  return <AdminDashboard />;
}
