import type { LucideIcon } from "lucide-react";

export interface MenuItem {
  label: string;
  icon: LucideIcon;
  path: string;
}

export interface SidebarProps {
  items: MenuItem[];
  portalLabel: string;
  loginPath: string;
}