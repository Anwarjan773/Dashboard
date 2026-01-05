// src/App.jsx
import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { DashboardProvider } from "./context/DashboardContext";
import DashboardLayout from "./components/layout/DashboardLayout";

// Import all pages
import DashboardPage from "./pages/DashboardPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import TeamPage from "./pages/TeamPage";
import ProjectsPage from "./pages/ProjectsPage";
import CalendarPage from "./pages/CalendarPage";
import MessagesPage from "./pages/MessagesPage";
import SettingsPage from "./pages/SettingsPage";
import HelpPage from "./pages/HelpPage";
import LogoutPage from "./pages/LogoutPage";
import ContactPage from "./pages/ContactPage";

function App() {
  return (
    <Router>
      <DashboardProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors   transition: background-color 0.3s ease, color 0.2s ease ">
          <Routes>
            <Route
              path="/"
              element={
                <DashboardLayout>
                  <DashboardPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/analytics"
              element={
                <DashboardLayout>
                  <AnalyticsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/team"
              element={
                <DashboardLayout>
                  <TeamPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/projects"
              element={
                <DashboardLayout>
                  <ProjectsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/calendar"
              element={
                <DashboardLayout>
                  <CalendarPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/messages"
              element={
                <DashboardLayout>
                  <MessagesPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/settings"
              element={
                <DashboardLayout>
                  <SettingsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/help"
              element={
                <DashboardLayout>
                  <HelpPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/logout"
              element={
                <DashboardLayout>
                  <LogoutPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/contact"
              element={
                <DashboardLayout>
                  <ContactPage />
                </DashboardLayout>
              }
            />
          </Routes>
        </div>
      </DashboardProvider>
    </Router>
  );
}

export default App;
