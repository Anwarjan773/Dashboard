// src/pages/LogoutPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const LogoutPage = () => {
  const navigate = useNavigate();

  const handleLoginAgain = () => {
    // In a real app, you would:
    // 1. Clear authentication tokens
    // 2. Clear user data from context/state
    // 3. Redirect to login page

    console.log("Redirecting to login...");
    // For demo, just go to dashboard
    navigate("/");
  };

  const handleGoHome = () => {
    navigate("/");
  };

  const handleLogout = () => {
    // Simulate logout process
    console.log("Logging out...");

    // In a real app, you would:
    // localStorage.removeItem('token');
    // localStorage.removeItem('user');

    // Show success message
    alert("You have been logged out successfully!");

    // Redirect to home/dashboard
    navigate("/");
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Logout
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Manage your session and authentication.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Session Info */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Current Session
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div>
                <p className="font-medium text-gray-800 dark:text-white">
                  Device
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Chrome on Windows
                </p>
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div>
                <p className="font-medium text-gray-800 dark:text-white">
                  Location
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  New York, USA
                </p>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Active now
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div>
                <p className="font-medium text-gray-800 dark:text-white">
                  Last Activity
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Just now
                </p>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Online
              </span>
            </div>
          </div>
        </div>

        {/* Logout Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900/30 dark:to-orange-900/30 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
              ⚠️
            </div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Logout Options
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Choose what you want to do
            </p>
          </div>

          <div className="space-y-3">
            {/* Logout Current Device */}
            <button
              onClick={handleLogout}
              className="w-full p-4 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <p className="font-medium text-red-700 dark:text-red-400 group-hover:text-red-800 dark:group-hover:text-red-300">
                    Logout This Device
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    End your current session
                  </p>
                </div>
                <span className="text-red-500 group-hover:text-red-600">→</span>
              </div>
            </button>

            {/* Logout All Devices */}
            <button
              onClick={() => {
                if (
                  window.confirm(
                    "Are you sure you want to logout from all devices?"
                  )
                ) {
                  alert("Logged out from all devices!");
                  navigate("/");
                }
              }}
              className="w-full p-4 border border-orange-200 dark:border-orange-800 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <p className="font-medium text-orange-700 dark:text-orange-400 group-hover:text-orange-800 dark:group-hover:text-orange-300">
                    Logout All Devices
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    End all active sessions
                  </p>
                </div>
                <span className="text-orange-500 group-hover:text-orange-600">
                  →
                </span>
              </div>
            </button>

            {/* Quick Actions */}
            <div className="flex space-x-3 pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={handleLoginAgain}
                className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <span>🔄</span>
                <span>Switch Account</span>
              </button>

              <button
                onClick={handleGoHome}
                className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2"
              >
                <span>🏠</span>
                <span>Go Home</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Security Note */}
      <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <span className="text-blue-500 text-lg">🔒</span>
          <div>
            <p className="font-medium text-blue-800 dark:text-blue-300">
              Security Note
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-400">
              Logging out will remove your authentication token from this
              device. Make sure to save any unsaved work before proceeding.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LogoutPage;
