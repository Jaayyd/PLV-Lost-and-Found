import { Navigate, Outlet, useLocation } from "react-router";
import { getSession } from "../features/auth/services/session";
import type { Role } from "../features/auth/components/types/student.type";

interface ProtectedRouteProps {
  allowedRoles: Role[];
  loginPath?: string;
}

export const ProtectedRoute = ({
  allowedRoles,
  loginPath = "/login",
}: ProtectedRouteProps) => {
  useLocation(); // para mag-check ulit kada lipat ng page
  const session = getSession();

  if (!session || !allowedRoles.includes(session.user.role)) {
    return <Navigate to={loginPath} replace />;
  }

  return <Outlet />;
};
