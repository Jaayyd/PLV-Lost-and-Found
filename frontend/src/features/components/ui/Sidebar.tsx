import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import PLVLogo from "../../../assets/images/plvLogo.png";
import { clearSession, getSession } from "../../auth/services/session";
import type { SidebarProps } from "../types/menu.type";

const Sidebar = ({ items, portalLabel, loginPath }: SidebarProps) => {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const user = getSession()?.user;

  const subtitle =
    user?.role === "ADMIN"
      ? `Admin · ${user.profile.department.departmentCode}`
      : user?.role === "FACULTY"
        ? `Faculty · ${user.profile.department.departmentCode}`
        : `${user?.profile.course?.courseCode} ${user?.profile.section?.sectionName} · Student`;

  const handleLogout = () => {
    clearSession();
    navigate(loginPath, { replace: true });
  };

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
        <span>{portalLabel}</span>
      </div>

      <nav className="mt-[10px] space-y-[1px]" aria-label={portalLabel}>
        {items.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/member" || path === "/admin"}
            title={label}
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
              {subtitle}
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
