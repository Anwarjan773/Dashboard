// src/pages/AnalyticsPage.jsx
import React from "react";
import SimpleChart from "../components/charts/SimpleChart";

const AnalyticsPage = () => {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Detailed insights and metrics for your business.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Revenue Trends
          </h2>
          <SimpleChart period="30d" />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            User Engagement
          </h2>
          <SimpleChart period="90d" />
        </div>
      </div>
    </>
  );
};

export default AnalyticsPage;
