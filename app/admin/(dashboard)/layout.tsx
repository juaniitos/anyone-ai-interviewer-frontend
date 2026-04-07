import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminNavbar } from "@/components/admin/navbar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("admin_access_token")?.value;

  if (!accessToken) {
    redirect("/admin/login");
  }

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <AdminSidebar />
      <AdminNavbar />

      <main className="ml-64 pt-24 pb-12 px-12 min-h-screen">{children}</main>
    </div>
  );
}
