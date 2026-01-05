// src/pages/MessagesPage.jsx
import React from "react";

const MessagesPage = () => {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Messages
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Chat with your team members.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          Messaging interface would go here.
        </div>
      </div>
    </>
  );
};

export default MessagesPage;
