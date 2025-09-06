"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiUsers,
  FiBook,
  FiClipboard,
  FiBarChart2,
  FiChevronDown,
  FiHome,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

export default function AdminSidebar({ collapsed }) {
  const [openSubmenu, setOpenSubmenu] = useState("");

  const menuItems = [
    { title: "Dashboard", icon: <FiHome />, link: "/dashboard/admin" },
    {
      title: "Users",
      icon: <FiUsers />,
      submenu: [
        { title: "Admins", link: "/dashboard/admin/users/admins" },
        { title: "Teachers", link: "/dashboard/admin/users/teachers" },
        { title: "Students", link: "/dashboard/admin/users/students" },
        { title: "Parents", link: "/dashboard/admin/users/parents" },
      ],
    },
    { title: "Classes", icon: <FiBook />, link: "/dashboard/admin/classes" },
    { title: "Assignments", icon: <FiClipboard />, link: "/dashboard/admin/assignments" },
    { title: "Reports", icon: <FiBarChart2 />, link: "/dashboard/admin/reports" },
    { title: "Settings", icon: <FiSettings />, link: "/dashboard/admin/settings" },
    { title: "Logout", icon: <FiLogOut />, link: "/auth/logout" },
  ];

  const toggleSubmenu = (title) => {
    setOpenSubmenu(openSubmenu === title ? "" : title);
  };

  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-64"
      } bg-[var(--color-card)] dark:bg-[var(--color-card)] p-4 transition-all duration-300 fixed top-16 bottom-0 z-50`}
    >
      <nav className="flex flex-col gap-2 relative">
        {menuItems.map((item, idx) => (
          <div key={idx} className="relative group">
            {/* Parent menu item */}
            {item.submenu ? (
              <>
                <button
                  onClick={() => toggleSubmenu(item.title)}
                  className={`w-full flex items-center justify-between gap-2 p-2 rounded transition hover:bg-[var(--color-primary)] hover:text-white ${
                    collapsed ? "justify-center" : ""
                  } text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]`}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {!collapsed && <span>{item.title}</span>}
                  </span>
                  {!collapsed && (
                    <FiChevronDown
                      className={`${openSubmenu === item.title ? "rotate-180" : ""} transition-transform`}
                    />
                  )}
                </button>

                {/* Submenu links */}
                {openSubmenu === item.title && !collapsed && (
                  <div className="ml-6 mt-1 flex flex-col gap-1">
                    {item.submenu.map((sub, i) => (
                      <Link
                        key={i}
                        href={sub.link}
                        className="p-2 rounded hover:bg-[var(--color-primary)] hover:text-white transition text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Tooltip when collapsed */}
                {collapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded bg-[var(--color-card)] dark:bg-[var(--color-card)] text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)] shadow-md opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap z-50">
                    {item.title}
                  </div>
                )}
              </>
            ) : (
              <Link
                href={item.link}
                className={`flex items-center gap-2 p-2 rounded hover:bg-[var(--color-primary)] hover:text-white transition ${
                  collapsed ? "justify-center relative group" : ""
                } text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]`}
              >
                {item.icon}
                {!collapsed && <span>{item.title}</span>}

                {/* Tooltip when collapsed */}
                {collapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded bg-[var(--color-card)] dark:bg-[var(--color-card)] text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)] shadow-md opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap z-50">
                    {item.title}
                  </div>
                )}
              </Link>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="absolute bottom-4 left-4 text-xs text-[var(--color-text-secondary)]">
          Powered by eALIF Team
        </div>
      )}
    </aside>
  );
}
