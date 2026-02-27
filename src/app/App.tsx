import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { LandingPage } from "./components/LandingPage";
import { AuthPage } from "./components/Authpage";
import { Dashboard } from "./components/Dashboard";
import { AuthProvider, useAuth } from "./components/AuthContext";

function ProtectedDashboard() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  return <Dashboard />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<ProtectedDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
