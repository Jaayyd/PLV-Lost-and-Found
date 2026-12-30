import { Outlet } from "react-router";
import Sidebar from "../features/components/ui/Sidebar";
import { adminMenuItems } from "../features/components/ui/itemMenu";

export const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar
        items={adminMenuItems}
        portalLabel="Admin Portal"
        loginPath="/admin/login"
      />
      <main className="flex-1 p-5">
        <Outlet />
      </main>
    </div>
  );
};
