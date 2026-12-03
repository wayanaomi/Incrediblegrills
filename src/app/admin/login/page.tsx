import AdminLoginForm from "@/components/admin/AdminLoginForm";
import { verifyAdminSession } from "@/lib/admin-auth";
import { redirect } from "next/navigation";

export default async function AdminLoginPage() {
  if (await verifyAdminSession()) {
    redirect("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#101010] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#1a1817] p-8 shadow-sm sm:p-10">
        <div className="mb-8 text-center">
          <p className="text-3xl font-black tracking-tight text-white">
            Incrediblegrills<span className="text-orange-500">.</span>
          </p>
          <p className="mt-2 text-sm text-white/55">The Taste Is The Difference</p>
          <div className="mx-auto mt-7 h-1 w-12 rounded-full bg-orange-500" />
          <h1 className="mt-7 text-2xl font-bold text-white">
            Admin dashboard
          </h1>
        </div>

        <AdminLoginForm />

        <p className="mt-8 text-center text-xs text-white/35">
          Incrediblegrills · Authorised access only
        </p>
      </div>
    </main>
  );
}
