// src/components/cards/StatCard.jsx
import React from "react";

const StatCard = ({
  title,
  value,
  change,
  isPositive = true,
  icon,
  trendData = [], // Optional: array of numbers for mini-sparkline
  loading = false,
}) => {
  // Format large numbers
  const formatValue = (val) => {
    if (typeof val === "string") return val;
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(1)}K`;
    return `$${val}`;
  };

  // Generate mini sparkline if data provided
  const renderSparkline = () => {
    if (!trendData || trendData.length === 0) return null;

    const max = Math.max(...trendData);
    const min = Math.min(...trendData);
    const range = max - min || 1;

    return (
      <div className="absolute bottom-0 left-0 right-0 h-10 opacity-20">
        <svg width="100%" height="100%" className="text-blue-500">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            points={trendData
              .map(
                (val, i) =>
                  `${(i / (trendData.length - 1)) * 100},${
                    100 - ((val - min) / range) * 80
                  }`
              )
              .join(" ")}
          />
        </svg>
      </div>
    );
  };

  // Skeleton loader
  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-5 relative overflow-hidden">
        <div className="animate-pulse">
          <div className="flex justify-between items-start mb-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
        </div>
      </div>
    );
  }

  // Sample trend data (would come from props in real app)
  const sampleTrend = [30, 40, 35, 50, 49, 60, 70, 91, 125];

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 p-5 relative overflow-hidden">
      {/* Background sparkline */}
      {renderSparkline()}

      {/* Card content */}
      <div className="relative z-10">
        {/* Header: Title and Icon */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </h3>
          <div className="text-2xl p-2 rounded-lg bg-gray-50 dark:bg-gray-700/50 group-hover:scale-110 transition-transform duration-200">
            {icon}
          </div>
        </div>

        {/* Main Value */}
        <div className="mb-2">
          <p className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
            {formatValue(value)}
          </p>
        </div>

        {/* Change Indicator */}
        <div className="flex items-center">
          <span
            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
            ${
              isPositive
                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
            }`}
          >
            {isPositive ? (
              <svg
                className="w-3 h-3 mr-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                className="w-3 h-3 mr-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            {change}
          </span>

          {/* Time period */}
          <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
            from last month
          </span>
        </div>

        {/* Additional Info Tooltip (on hover) */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
      </div>

      {/* Status indicator dot */}
      <div
        className={`absolute top-4 right-4 w-2 h-2 rounded-full
        ${isPositive ? "bg-green-500 animate-pulse" : "bg-red-500"}`}
      />
    </div>
  );
};

// Prop types validation (for development)
StatCard.defaultProps = {
  title: "Metric Title",
  value: "0",
  change: "+0.0%",
  isPositive: true,
  icon: "📊",
};

export default StatCard;
