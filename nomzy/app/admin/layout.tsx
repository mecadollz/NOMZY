import AdminSidebar from "@/components/admin/AdminSidebar";
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (<div className="fixed inset-0 z-50 overflow-auto bg-gray-100"><AdminSidebar /><main className="min-h-full p-4 pt-16 lg:ml-64 lg:p-8">{children}</main></div>);
}
