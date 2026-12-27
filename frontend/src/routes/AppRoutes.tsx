import { createBrowserRouter, RouterProvider } from "react-router";

import { MemberLayout } from "../layouts/MemberLayout";
import StudentFacultyLogin from "../features/auth/pages/StudentFacultyLogin";
import NotFound from "../features/auth/pages/NotFound";
import MemberDashboard from "../features/users/pages/MemberDashboard";
import MemberItems from "../features/users/pages/MemberIBrowseItems";
import MemberReportLostItem from "../features/users/pages/MemberReportLostItem";
import MemberReportFoundItem from "../features/users/pages/MemberReportFoundItem";
import MemberMyReports from "../features/users/pages/MemberMyReports";
import MemberMyClaims from "../features/users/pages/MemberMyClaims";
import MemberProfile from "../features/users/pages/MemberProfile";

const router = createBrowserRouter([ 
  { path: "/", element: <StudentFacultyLogin /> },
  { path: "/login", element: <StudentFacultyLogin /> },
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
  { path: "*", element: <NotFound /> },
]);

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};