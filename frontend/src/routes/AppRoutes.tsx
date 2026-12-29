import { createBrowserRouter, RouterProvider } from "react-router";

import { ProtectedRoute } from "./ProtectedRoutes";
import { MemberLayout } from "../layouts/MemberLayout";
import { AdminLayout } from "../layouts/AdminLayout";

import StudentFacultyLogin from "../features/auth/pages/StudentFacultyLogin";
import AdminLogin from "../features/auth/pages/AdminLogin";
import NotFound from "../features/auth/pages/NotFound";

import MemberDashboard from "../features/users/pages/MemberDashboard";
import MemberItems from "../features/users/pages/MemberIBrowseItems";
import MemberReportLostItem from "../features/users/pages/MemberReportLostItem";
import MemberReportFoundItem from "../features/users/pages/MemberReportFoundItem";
import MemberMyReports from "../features/users/pages/MemberMyReports";
import MemberMyClaims from "../features/users/pages/MemberMyClaims";
import MemberProfile from "../features/users/pages/MemberProfile";

import { AdminDashboard } from "../features/admin/pages/AdminDashboard";

const router = createBrowserRouter([
  //Public
  { path: "/", element: <StudentFacultyLogin /> },
  { path: "/login", element: <StudentFacultyLogin /> },
  { path: "/admin/login", element: <AdminLogin /> },
  {
    element: <ProtectedRoute allowedRoles={["FACULTY", "STUDENT"]} />,
    children: [
      {
        path: "/member",
        element: <MemberLayout />,
        children: [
          { index: true, element: <MemberDashboard /> },
          { path: "items", element: <MemberItems /> },
          { path: "report-lost", element: <MemberReportLostItem /> },
          { path: "report-found", element: <MemberReportFoundItem /> },
          { path: "reports", element: <MemberMyReports /> },
          { path: "claims", element: <MemberMyClaims /> },
          { path: "profile", element: <MemberProfile /> },
        ],
      },
    ],
  },

  {
    element: (
      <ProtectedRoute allowedRoles={["ADMIN"]} loginPath="/admin/login" />
    ),
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [{ index: true, element: <AdminDashboard /> }],
      },
    ],
  },

  { path: "*", element: <NotFound /> },
]);

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};
