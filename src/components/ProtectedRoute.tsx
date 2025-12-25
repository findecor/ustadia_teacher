import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthProvider";
import FullPageLoader from "@/components/ui/loader";

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <FullPageLoader />;
  if (!user) return <Navigate to="/auth/login" replace />;
  return <>{children}</>;
};

export default ProtectedRoute;