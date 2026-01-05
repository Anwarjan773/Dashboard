// src/pages/TeamPage.jsx
import React from "react";
import TeamCard from "../components/cards/TeamCard";

const TeamPage = () => {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Team
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Manage your team members and their roles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6"
          >
            <TeamCard index={i} />
          </div>
        ))}
      </div>
    </>
  );
};

export default TeamPage;
