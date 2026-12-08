import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { authApi } from "../services/api";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const location = useLocation();
  const [status, setStatus] = useState<"checking" | "ok" | "denied" | "error">("checking");

  useEffect(() => {
    authApi
      .verifySession()
      .then((valid) => {
        if (!valid) authApi.logout();
        setStatus(valid ? "ok" : "denied");
      })
      .catch(() => setStatus("error"));
  }, []);

  if (status === "denied") {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (status === "checking") return <p style={{ padding: 40 }}>Checking your session...</p>;
  if (status === "error") {
    return <p style={{ padding: 40 }}>Cannot reach the server. Refresh to try again.</p>;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
