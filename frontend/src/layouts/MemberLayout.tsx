import { Outlet } from "react-router";
import Sidebar from "../features/components/ui/Sidebar";

export const MemberLayout = () => {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar/>

      <main className="flex-1 p-5">
        <Outlet />
      </main>
    </div>
  );
};