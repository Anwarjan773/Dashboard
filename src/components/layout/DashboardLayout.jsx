// src/components/layout/DashboardLayout.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { useDashboard } from "../../context/DashboardContext";
import Sidebar from "./Sidebar";
import Header from "./Header";

const DashboardLayout = ({ children }) => {
  const { isSidebarOpen } = useDashboard();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          isSidebarOpen ? "md:ml-64" : "md:ml-16"
        }`}
      >
        {/* Header */}
        <Header />
        {/* Main Content - CHILDREN WILL BE INSERTED HERE */}
        <main className="flex-1 p-4 md:p-6">{children}</main>
        {/* Footer */}

        <footer className="border-t border-gray-200 dark:border-gray-700 py-4 px-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-400">
            <p>© 2024 Dashboard UI. All rights reserved.</p>
            <div className="flex gap-4 mt-2 md:mt-0">
              <a href="#" className="hover:text-gray-800 dark:hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gray-800 dark:hover:text-white">
                Terms of Service
              </a>
              <NavLink
                to="/contact"
                className="hover:text-gray-800 dark:hover:text-white"
              >
                Contact Us
              </NavLink>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;
