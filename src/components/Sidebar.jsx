// components/Sidebar.jsx
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

import {
  LayoutGrid,
  Shield,
  Database,
  Monitor,
} from "lucide-react";

const menuItems = [
  {
    id: 1,
    icon: <LayoutGrid size={18} />,
    path: "/dashboard",
  },
  {
    id: 2,
    icon: <Database size={18} />,
    path: "/",
  },
  {
    id: 3,
    icon: <Shield size={18} />,
    path: "/UsersRoles",
  },
  {
    id: 4,
    icon: <Monitor size={18} />,
    path: "/monitor",
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => navigate(item.path)}
            className={`menu-btn ${
              location.pathname === item.path
                ? "active"
                : ""
            }`}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </aside>
  );
}