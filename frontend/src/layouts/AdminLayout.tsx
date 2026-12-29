import { Outlet, useNavigate } from "react-router";
import { clearSession } from "../features/auth/services/session";

export const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen p-5">
      <button type="button" onClick={handleLogout}>Log Out</button>
      <main>
        <Outlet />
      </main>
    </div>
  );
};