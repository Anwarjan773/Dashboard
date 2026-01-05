// src/components/cards/TeamCard.jsx
import React from "react";
import { teamMembers } from "../../data/Mock";

const TeamCard = ({ index, member, loading = false }) => {
  // Use provided member data or get from mock data by index
  const memberData = member || teamMembers[index - 1] || teamMembers[0];

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
          </div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
        </div>
      </div>
    );
  }

  const { name, role, status, avatarColor } = memberData;

  // Get status styles
  const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
      case "online":
        return {
          dot: "bg-green-500",
          ring: "ring-2 ring-green-500/30",
          text: "text-green-600 dark:text-green-400",
          bg: "bg-green-100 dark:bg-green-900/30",
        };
      case "offline":
        return {
          dot: "bg-gray-400",
          ring: "ring-2 ring-gray-400/30",
          text: "text-gray-600 dark:text-gray-400",
          bg: "bg-gray-100 dark:bg-gray-700",
        };
      case "busy":
        return {
          dot: "bg-red-500",
          ring: "ring-2 ring-red-500/30",
          text: "text-red-600 dark:text-red-400",
          bg: "bg-red-100 dark:bg-red-900/30",
        };
      case "away":
        return {
          dot: "bg-yellow-500",
          ring: "ring-2 ring-yellow-500/30",
          text: "text-yellow-600 dark:text-yellow-400",
          bg: "bg-yellow-100 dark:bg-yellow-900/30",
        };
      default:
        return {
          dot: "bg-gray-400",
          ring: "",
          text: "text-gray-600 dark:text-gray-400",
          bg: "bg-gray-100 dark:bg-gray-700",
        };
    }
  };

  // Get user initials for avatar
  const getInitials = (fullName) => {
    return fullName
      .split(" ")
      .map((name) => name[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  // Get random activity (for demo purposes)
  const getRandomActivity = () => {
    const activities = [
      "Working on tasks",
      "In a meeting",
      "Available",
      "Focus time",
      "Reviewing PRs",
    ];
    return activities[Math.floor(Math.random() * activities.length)];
  };

  // Get last active time
  const getLastActive = (status) => {
    if (status === "online") return "Active now";
    if (status === "busy") return "In a call";

    const times = ["2 min ago", "10 min ago", "1 hour ago", "2 hours ago"];
    return `Last seen ${times[Math.floor(Math.random() * times.length)]}`;
  };

  const statusStyles = getStatusStyles(status);
  const initials = getInitials(name);
  const activity = getRandomActivity();
  const lastActive = getLastActive(status);

  return (
    <div className="group p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
      <div className="flex items-center space-x-3">
        {/* Avatar with status indicator */}
        <div className="relative">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${avatarColor} ${statusStyles.ring}`}
          >
            {initials}
          </div>

          {/* Status dot */}
          <div
            className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-gray-800 ${statusStyles.dot}`}
          >
            {/* Pulse animation for online status */}
            {status === "online" && (
              <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></div>
            )}
          </div>
        </div>

        {/* Member Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-800 dark:text-white truncate">
              {name}
            </h4>
            {status === "online" && (
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${statusStyles.bg} ${statusStyles.text} font-medium`}
              >
                {status}
              </span>
            )}
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
            {role}
          </p>

          {/* Activity info - shows on hover */}
          <div className="mt-1">
            <p className="text-xs text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {activity}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {lastActive}
            </p>
          </div>
        </div>

        {/* Action buttons - appear on hover */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex space-x-1">
          <button
            className="p-1.5 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:bg-blue-900/30 transition-colors"
            aria-label="Message"
            title="Send message"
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
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </button>

          <button
            className="p-1.5 rounded-lg text-gray-500 hover:text-green-600 hover:bg-green-50 dark:text-gray-400 dark:hover:text-green-400 dark:hover:bg-green-900/30 transition-colors"
            aria-label="View profile"
            title="View profile"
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
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Skills/Tags (optional - shows for certain roles) */}
      {(role.includes("Dev") || role.includes("Designer")) && (
        <div className="mt-3 flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {role.includes("Frontend") && (
            <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 rounded">
              React
            </span>
          )}
          {role.includes("Backend") && (
            <span className="px-2 py-1 text-xs bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 rounded">
              Node.js
            </span>
          )}
          {role.includes("Designer") && (
            <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 rounded">
              Figma
            </span>
          )}
          <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 rounded">
            +{Math.floor(Math.random() * 3) + 2} more
          </span>
        </div>
      )}
    </div>
  );
};

// Prop validation
TeamCard.defaultProps = {
  index: 1,
  member: null,
  loading: false,
};

export default TeamCard;
