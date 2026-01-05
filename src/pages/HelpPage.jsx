// src/pages/HelpPage.jsx
import React from "react";

const HelpPage = () => {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Help & Support
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Get help and support for using the dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 text-2xl mb-4">
            📚
          </div>
          <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
            Documentation
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Read our detailed guides and tutorials.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400 text-2xl mb-4">
            🎥
          </div>
          <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
            Video Tutorials
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Watch step-by-step video guides.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center text-purple-600 dark:text-purple-400 text-2xl mb-4">
            💬
          </div>
          <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
            Contact Support
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Get in touch with our support team.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {[
            {
              q: "How do I reset my password?",
              a: "Go to Settings > Security > Reset Password.",
            },
            {
              q: "How to export my data?",
              a: "Navigate to Analytics page and click Export button.",
            },
            {
              q: "Can I add more team members?",
              a: 'Yes, go to Team page and click "Add Member".',
            },
          ].map((faq, i) => (
            <div
              key={i}
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <p className="font-medium text-gray-800 dark:text-white mb-2">
                {faq.q}
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HelpPage;
