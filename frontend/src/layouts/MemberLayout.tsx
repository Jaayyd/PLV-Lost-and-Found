import { Outlet } from "react-router";
import Sidebar from "../features/components/ui/Sidebar";
import { memberMenuItems } from "../features/components/ui/itemMenu";

export const MemberLayout = () => {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar
        items={memberMenuItems}
        portalLabel="Member Portal"
        loginPath="/login"
      />
      <main className="flex-1 p-5">
        <Outlet />
      </main>
    </div>
  );
};
