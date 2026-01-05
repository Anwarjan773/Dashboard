// src/pages/DashboardPage.jsx
import React from "react";
import StatCard from "../components/cards/StatCard";
import SimpleChart from "../components/charts/SimpleChart";
import ActivityTable from "../components/tables/ActivityTable";
import ProgressCard from "../components/cards/ProgressCard";
import TeamCard from "../components/cards/TeamCard";
import { statCardsData } from "../data/Mock";

const DashboardPage = () => {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCardsData.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 md:p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Revenue Overview
            </h2>
            <select className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1 text-sm text-gray-700 dark:text-gray-300">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <SimpleChart />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 md:p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Recent Activity
          </h2>
          <ActivityTable />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 md:p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Projects Progress
          </h2>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <ProgressCard key={i} index={i} />
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 md:p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Team Members
          </h2>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <TeamCard key={i} index={i} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
