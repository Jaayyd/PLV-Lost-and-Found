import { NavLink, useNavigate } from "react-router";
import PLVLogo from "../../../assets/images/plvLogo.png";
import { useState } from "react";
import {
  BadgeCheck,
  CircleAlert,
  CircleCheck,
  CircleUserRound,
  ClipboardList,
  LayoutGrid,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
} from "lucide-react";
import { clearSession, getSession } from "../../auth/services/session";

const Sidebar = () => {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const user = getSession()?.user;

  const handleLogout = () => {
    clearSession();
    navigate("/login", { replace: true });
  };

  const menuItems = [
    { label: "Dashboard", icon: LayoutGrid, path: "/member" },
    { label: "Browse Items", icon: Search, path: "/member/items" },
    {
      label: "Report Lost Item",
      icon: CircleAlert,
      path: "/member/report-lost",
    },
    {
      label: "Report Found Item",
      icon: CircleCheck,
      path: "/member/report-found",
    },
    { label: "My Reports", icon: ClipboardList, path: "/member/reports" },
    { label: "My Claims", icon: BadgeCheck, path: "/member/claims" },
    { label: "Profile", icon: CircleUserRound, path: "/member/profile" },
  ];

  return (
    <aside
      className={`sidebar-shell ${isCollapsed ? "sidebar-collapsed" : ""}`}
    >
      <header className="sidebar-header">
        <div className="sidebar-brand-mark">
          <img src={PLVLogo} alt="" />
        </div>
        <div className="sidebar-brand-text">
          <h1 className="text-[14px] font-bold leading-none">
            Integr<span className="highlights-text">IT</span>y
          </h1>
          <p className="mt-[4px] text-[9px] font-semibold leading-none">
            Campus Lost &amp; Found
          </p>
        </div>
        <button
          type="button"
          className="sidebar-collapse-button"
          onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          aria-label={isCollapsed ? "Expand sidebar" : "Shrink sidebar"}
          title={isCollapsed ? "Expand sidebar" : "Shrink sidebar"}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="sidebar-icon-xs" strokeWidth={2} />
          ) : (
            <PanelLeftClose className="sidebar-icon-xs" strokeWidth={2} />
          )}
        </button>
      </header>

      <div className="sidebar-member-label">
        <span className="h-[6px] w-[6px] rounded-full bg-[#ffc62f]" />
        <span>Member Portal</span>
      </div>

      <nav className="mt-[10px] space-y-[1px]" aria-label="Member portal">
        {menuItems.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/member"}
            type="button"
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "sidebar-nav-item-active" : ""}`
            }
          >
            <Icon className="sidebar-icon-sm" strokeWidth={2} />
            <span className="sidebar-nav-label">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pb-[12px]">
        <div className="sidebar-profile">
          <div className="sidebar-profile-avatar">
            {user?.firstName[0]}
            {user?.lastName[0]}
          </div>
          <div className="sidebar-profile-details min-w-0 leading-none">
            <p className="truncate text-[11px] font-bold leading-tight">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="mt-[3px] whitespace-nowrap text-[8.5px] font-medium leading-tight">
              Member ({user?.profile.course?.courseCode}{" "}
              {user?.profile.section?.sectionName} · {user?.role})
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="sidebar-logout mt-[10px]"
        >
          <LogOut className="sidebar-icon-xs" strokeWidth={2} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
