// src/components/layout/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { useDashboard } from "../../context/DashboardContext";

const Sidebar = () => {
  const { isSidebarOpen, toggleSidebar } = useDashboard();

  const navigationItems = [
    { path: "/", name: "Dashboard", icon: "📊" },
    { path: "/analytics", name: "Analytics", icon: "📈" },
    { path: "/team", name: "Team", icon: "👥" },
    { path: "/projects", name: "Projects", icon: "📁" },
    { path: "/calendar", name: "Calendar", icon: "📅" },
    { path: "/messages", name: "Messages", icon: "💬" },
    { path: "/settings", name: "Settings", icon: "⚙️" },
     { path: '/contact', name: 'Contact Us', icon: '📞' }
  ];

  const bottomItems = [
    { path: "/help", name: "Help & Support", icon: "❓" },
    { path: "/logout", name: "Logout", icon: "🚪" },
  ];

  // Handle link click - prevent default if using button
  const handleLinkClick = (e) => {
    // On mobile, close sidebar
    if (window.innerWidth < 768) {
      toggleSidebar();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-800 shadow-lg z-30 transition-all duration-300 flex flex-col
          ${
            isSidebarOpen
              ? "w-64 translate-x-0"
              : "-translate-x-full md:translate-x-0 md:w-16"
          }`}
      >
        {/* Logo Section */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          {isSidebarOpen ? (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">D</span>
              </div>
              <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                Dashboard
              </h1>
            </div>
          ) : (
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mx-auto">
              <span className="text-white font-bold">D</span>
            </div>
          )}

          {/* Close Button - Visible on mobile and when sidebar is open */}
          <button
            onClick={toggleSidebar}
            className="md:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        {/* Navigation Items - IMPORTANT: Use NavLink correctly */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-2">
            {navigationItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"} // 'end' prop for exact match on dashboard
                  onClick={handleLinkClick}
                  className={({ isActive }) =>
                    `flex items-center rounded-lg px-3 py-3 text-sm font-medium transition-colors
                    ${
                      isActive
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                    }
                    ${
                      isSidebarOpen
                        ? "justify-start space-x-3"
                        : "justify-center"
                    }`
                  }
                >
                  <span className="text-lg">{item.icon}</span>
                  {isSidebarOpen && (
                    <span className="truncate">{item.name}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Divider */}
          {isSidebarOpen && (
            <div className="my-4 border-t border-gray-200 dark:border-gray-700"></div>
          )}

          {/* Bottom Navigation Items */}
          <ul className="space-y-2">
            {bottomItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={handleLinkClick}
                  className={({ isActive }) =>
                    `flex items-center rounded-lg px-3 py-3 text-sm font-medium transition-colors
                    ${
                      isActive
                        ? "bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white"
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                    }
                    ${
                      isSidebarOpen
                        ? "justify-start space-x-3"
                        : "justify-center"
                    }`
                  }
                >
                  <span className="text-lg">{item.icon}</span>
                  {isSidebarOpen && (
                    <span className="truncate">{item.name}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Toggle Button (Desktop) */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 hidden md:block">
          <button
            onClick={toggleSidebar}
            className={`w-full flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium
              text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700
              ${isSidebarOpen ? "justify-between" : "justify-center"}`}
          >
            {isSidebarOpen ? (
              <>
                <span>Collapse</span>
                <span>◀</span>
              </>
            ) : (
              <span>▶</span>
            )}
          </button>
        </div>

        {/* User Profile (Only shown when sidebar is open) */}
        {isSidebarOpen && (
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  Anwar
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  anwarjan@gmail.com
                </p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
