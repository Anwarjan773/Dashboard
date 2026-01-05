// src/components/tables/ActivityTable.jsx
import React, { useState } from "react";
import { recentActivity } from "../../data/Mock";

const ActivityTable = ({ data, loading = false, itemsPerPage = 5 }) => {
  const tableData = data || recentActivity;
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("time");
  const [sortOrder, setSortOrder] = useState("desc");

  // Calculate pagination
  const totalPages = Math.ceil(tableData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Sort data
  const sortedData = [...tableData].sort((a, b) => {
    if (sortBy === "time") {
      // Parse time strings to sort properly
      const timeToValue = (time) => {
        if (time.includes("min")) return parseInt(time) * 60;
        if (time.includes("hour")) return parseInt(time) * 3600;
        if (time.includes("day")) return parseInt(time) * 86400;
        return 0;
      };

      const aValue = timeToValue(a.time);
      const bValue = timeToValue(b.time);
      return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
    }

    if (sortBy === "user") {
      return sortOrder === "asc"
        ? a.user.localeCompare(b.user)
        : b.user.localeCompare(a.user);
    }

    return 0;
  });

  // Paginated data
  const paginatedData = sortedData.slice(startIndex, endIndex);

  // Get user avatar color based on name
  const getAvatarColor = (name) => {
    const colors = [
      "bg-blue-500",
      "bg-green-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-yellow-500",
      "bg-indigo-500",
      "bg-red-500",
      "bg-teal-500",
    ];
    const index = name
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[index % colors.length];
  };

  // Get user initials
  const getUserInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  // Get action icon
  const getActionIcon = (action) => {
    const iconMap = {
      added: "➕",
      completed: "✅",
      uploaded: "📤",
      commented: "💬",
      updated: "✏️",
      created: "🆕",
      deleted: "🗑️",
      modified: "🔧",
    };

    for (const [key, icon] of Object.entries(iconMap)) {
      if (action.toLowerCase().includes(key)) {
        return icon;
      }
    }

    return "📝";
  };

  // Get time badge color
  const getTimeBadgeColor = (time) => {
    if (time.includes("min"))
      return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
    if (time.includes("hour"))
      return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
    if (time.includes("day"))
      return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400";
    return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400";
  };

  // Handle sort
  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="flex justify-between items-center mb-4">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-32"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-32"></div>
        </div>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="flex items-center py-3 border-b border-gray-200 dark:border-gray-700"
          >
            <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full mr-4"></div>
            <div className="flex-1">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {/* Table Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            Recent Activity
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {tableData.length} activities found
          </p>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center space-x-3">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Sort by:
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => handleSort("user")}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                sortBy === "user"
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              User {sortBy === "user" && (sortOrder === "asc" ? "↑" : "↓")}
            </button>
            <button
              onClick={() => handleSort("time")}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                sortBy === "time"
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              Time {sortBy === "time" && (sortOrder === "asc" ? "↑" : "↓")}
            </button>
          </div>
        </div>
      </div>

      {/* Activity List */}
      <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
        {paginatedData.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No activities found
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800/50">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      User
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Action
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {paginatedData.map((item, index) => (
                    <tr
                      key={item.id || index}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold mr-3 ${getAvatarColor(
                              item.user
                            )}`}
                          >
                            {getUserInitials(item.user)}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {item.user}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              User ID: {item.id || index + 1}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          <span className="mr-2 text-lg">
                            {getActionIcon(item.action)}
                          </span>
                          <span className="text-gray-700 dark:text-gray-300">
                            {item.action}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${getTimeBadgeColor(
                            item.time
                          )}`}
                        >
                          {item.time}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          <div
                            className={`w-2 h-2 rounded-full mr-2 ${
                              item.time.includes("min")
                                ? "bg-green-500 animate-pulse"
                                : item.time.includes("hour")
                                ? "bg-blue-500"
                                : "bg-gray-400"
                            }`}
                          ></div>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {item.time.includes("min")
                              ? "Recent"
                              : item.time.includes("hour")
                              ? "Today"
                              : "Older"}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden">
              {paginatedData.map((item, index) => (
                <div
                  key={item.id || index}
                  className="p-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors"
                >
                  <div className="flex items-start">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold mr-4 ${getAvatarColor(
                        item.user
                      )}`}
                    >
                      {getUserInitials(item.user)}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {item.user}
                        </h4>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getTimeBadgeColor(
                            item.time
                          )}`}
                        >
                          {item.time}
                        </span>
                      </div>
                      <div className="flex items-center mb-2">
                        <span className="mr-2">
                          {getActionIcon(item.action)}
                        </span>
                        <p className="text-gray-700 dark:text-gray-300">
                          {item.action}
                        </p>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <div
                          className={`w-2 h-2 rounded-full mr-2 ${
                            item.time.includes("min")
                              ? "bg-green-500 animate-pulse"
                              : item.time.includes("hour")
                              ? "bg-blue-500"
                              : "bg-gray-400"
                          }`}
                        ></div>
                        {item.time.includes("min")
                          ? "Recent activity"
                          : item.time.includes("hour")
                          ? "Today"
                          : "Older activity"}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-6 gap-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {startIndex + 1} to {Math.min(endIndex, tableData.length)}{" "}
            of {tableData.length} entries
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed
                       bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600
                       transition-colors"
            >
              Previous
            </button>

            {/* Page Numbers */}
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === pageNum
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {totalPages > 5 && currentPage < totalPages - 2 && (
                <>
                  <span className="px-2 text-gray-500">...</span>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    className="w-10 h-10 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 
                             dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    {totalPages}
                  </button>
                </>
              )}
            </div>

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-2 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed
                       bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600
                       transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Export/View All */}
      <div className="flex justify-end mt-6">
        <button
          className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 
                         font-medium flex items-center space-x-1 px-3 py-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 
                         rounded-lg transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <span>Export as CSV</span>
        </button>
        <button
          className="text-sm text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 
                         font-medium flex items-center space-x-1 px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 
                         rounded-lg transition-colors ml-3"
        >
          <span>View all activities</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Prop validation
ActivityTable.defaultProps = {
  data: null,
  loading: false,
  itemsPerPage: 5,
};

export default ActivityTable;
