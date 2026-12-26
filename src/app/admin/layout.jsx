import { requireAdminPage } from "@/lib/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";

export const metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({ children }) {
  const user = await requireAdminPage();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <AdminSidebar email={user.email} />
      <div className="p-4 md:p-8 lg:ml-64">{children}</div>
    </div>
  );
}
