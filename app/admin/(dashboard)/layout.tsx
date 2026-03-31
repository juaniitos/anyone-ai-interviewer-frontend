import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminNavbar } from "@/components/admin/navbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <AdminSidebar />
      <AdminNavbar />

      {/* Main Content Workspace */}
      <main className="ml-64 pt-24 pb-12 px-12 min-h-screen">
        {children}
      </main>
    </div>
  );
}
