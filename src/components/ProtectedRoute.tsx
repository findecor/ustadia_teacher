import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthProvider";

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-6">Loading...</div>;
  if (!user) return <Navigate to="/auth/login" replace />;
  return <>{children}</>;
};

export default ProtectedRoute;