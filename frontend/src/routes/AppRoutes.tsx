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

import AdminDashboard from "../features/admin/pages/AdminDashboard";
import ManageUsers from "../features/admin/pages/ManageUsers";
import ManageItems from "../features/admin/pages/ManageItems";
import Profile from "../features/admin/pages/Profile";
import Reports from "../features/admin/pages/Reports";
import CoursesSections from "../features/admin/pages/CoursesSections";
import VerifyClaims from "../features/admin/pages/VerifyClaims";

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
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: "users", element: <ManageUsers /> },
          { path: "manage-items", element: <ManageItems /> },
          { path: "verify-claims", element: <VerifyClaims /> },
          { path: "courses-sections", element: <CoursesSections /> },
          { path: "reports", element: <Reports /> },
          { path: "profile", element: <Profile /> },
        ],
      },
    ],
  },

  { path: "*", element: <NotFound /> },
]);

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};
