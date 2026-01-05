// src/pages/ProjectsPage.jsx
import React from "react";
import ProgressCard from "../components/cards/ProgressCard";

const ProjectsPage = () => {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Projects
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Track and manage all your projects in one place.
        </p>
      </div>

      <div className="space-y-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6"
          >
            <ProgressCard index={i} />
          </div>
        ))}
      </div>
    </>
  );
};

export default ProjectsPage;
