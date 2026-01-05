// src/components/cards/ProgressCard.jsx
import React from "react";
import { projectsProgress } from "../../data/Mock";

const ProgressCard = ({ index, project, loading = false }) => {
  // Use provided project data or get from mock data by index
  const projectData =
    project || projectsProgress[index - 1] || projectsProgress[0];

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="flex justify-between items-center mb-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-12"></div>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full mb-3"></div>
        <div className="flex justify-between text-xs">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
        </div>
      </div>
    );
  }

  const { name, progress, color } = projectData;

  // Determine progress color based on percentage
  const getProgressColor = (percent) => {
    if (percent >= 75) return "bg-green-500";
    if (percent >= 50) return "bg-blue-500";
    if (percent >= 25) return "bg-yellow-500";
    return "bg-red-500";
  };

  // Determine text color for progress percentage
  const getProgressTextColor = (percent) => {
    if (percent >= 75) return "text-green-600 dark:text-green-400";
    if (percent >= 50) return "text-blue-600 dark:text-blue-400";
    if (percent >= 25) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  // Get status text based on progress
  const getStatusText = (percent) => {
    if (percent >= 90) return "Almost done";
    if (percent >= 70) return "On track";
    if (percent >= 40) return "In progress";
    if (percent >= 10) return "Started";
    return "Not started";
  };

  // Get status icon
  const getStatusIcon = (percent) => {
    if (percent >= 90) return "✅";
    if (percent >= 70) return "🚀";
    if (percent >= 40) return "⏳";
    if (percent >= 10) return "📋";
    return "⏱️";
  };

  // Format date based on progress (simulated)
  const getDueDate = (percent) => {
    const now = new Date();
    const daysLeft = Math.round((100 - percent) / 10) + 1;
    const dueDate = new Date(now);
    dueDate.setDate(now.getDate() + daysLeft);

    return dueDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const progressColor = getProgressColor(progress);
  const progressTextColor = getProgressTextColor(progress);
  const statusText = getStatusText(progress);
  const statusIcon = getStatusIcon(progress);
  const dueDate = getDueDate(progress);

  return (
    <div className="group p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${color}`}></div>
          <h4 className="font-medium text-gray-800 dark:text-white truncate max-w-[150px]">
            {name}
          </h4>
        </div>

        <span className={`text-sm font-semibold ${progressTextColor}`}>
          {progress}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-blue-500 to-purple-500"></div>

          {/* Progress fill */}
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${progressColor}`}
            style={{ width: `${progress}%` }}
          >
            {/* Animated shine effect */}
            <div className="absolute top-0 left-0 h-full w-10 bg-white/30 animate-shine rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Status and Info */}
      <div className="flex justify-between items-center text-xs">
        <div className="flex items-center space-x-1.5">
          <span className="text-gray-500 dark:text-gray-400">{statusIcon}</span>
          <span className="text-gray-600 dark:text-gray-300 font-medium">
            {statusText}
          </span>
        </div>

        <div className="flex items-center space-x-1.5 text-gray-500 dark:text-gray-400">
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span>Due {dueDate}</span>
        </div>
      </div>

      {/* Team avatars (simulated) */}
      <div className="flex -space-x-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800 bg-gradient-to-br from-blue-400 to-purple-500 text-xs flex items-center justify-center text-white font-medium"
          >
            {["A", "B", "C"][i - 1]}
          </div>
        ))}
        {3 < 5 && (
          <div className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800 bg-gray-300 dark:bg-gray-600 text-xs flex items-center justify-center text-gray-700 dark:text-gray-300 font-medium">
            +{5 - 3}
          </div>
        )}
      </div>

      {/* Hover effect border */}
      <div className="absolute inset-0 border border-transparent group-hover:border-blue-200 dark:group-hover:border-blue-800 rounded-lg pointer-events-none transition-colors duration-200"></div>
    </div>
  );
};

// Prop validation
ProgressCard.defaultProps = {
  index: 1,
  project: null,
  loading: false,
};

export default ProgressCard;
