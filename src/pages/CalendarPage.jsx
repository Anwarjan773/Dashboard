// src/pages/CalendarPage.jsx
import React from "react";

const CalendarPage = () => {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Calendar
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Schedule and manage your events.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          Calendar view would go here.
        </div>
      </div>
    </>
  );
};

export default CalendarPage;
