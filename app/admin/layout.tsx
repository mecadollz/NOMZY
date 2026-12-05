import AdminSidebar from "@/components/admin/AdminSidebar";
import { AdminTabBar, AdminTopbar } from "@/components/admin/AdminTopbar";
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (<div className="admin-bg fixed inset-0 z-50 overflow-auto"><AdminSidebar /><div className="lg:ml-64"><AdminTopbar /><main className="p-4 pb-28 lg:p-8 lg:pb-8">{children}</main></div><AdminTabBar /></div>);
}
