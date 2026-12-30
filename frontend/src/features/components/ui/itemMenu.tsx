import {
  Archive,
  BadgeCheck,
  ChartNoAxesColumnIncreasing,
  CircleAlert,
  CircleCheck,
  CircleUserRound,
  ClipboardList,
  GraduationCap,
  LayoutGrid,
  Search,
  Users,
} from "lucide-react";
import type { MenuItem } from "../types/menu.type";

export const memberMenuItems: MenuItem[] = [
  { label: "Dashboard", icon: LayoutGrid, path: "/member" },
  { label: "Browse Items", icon: Search, path: "/member/items" },
  { label: "Report Lost Item", icon: CircleAlert, path: "/member/report-lost" },
  { label: "Report Found Item", icon: CircleCheck, path: "/member/report-found" },
  { label: "My Reports", icon: ClipboardList, path: "/member/reports" },
  { label: "My Claims", icon: BadgeCheck, path: "/member/claims" },
  { label: "Profile", icon: CircleUserRound, path: "/member/profile" },
];

export const adminMenuItems: MenuItem[] = [
  { label: "Dashboard", icon: LayoutGrid, path: "/admin" },
  { label: "Manage Users", icon: Users, path: "/admin/users" },
  { label: "Manage Items", icon: Archive, path: "/admin/manage-items" },
  { label: "Verify Claims", icon: BadgeCheck, path: "/admin/verify-claims" },
  { label: "Courses & Sections", icon: GraduationCap, path: "/admin/courses-sections" },
  { label: "Reports", icon: ChartNoAxesColumnIncreasing, path: "/admin/reports" },
  { label: "Profile", icon: CircleUserRound, path: "/admin/profile" },
];