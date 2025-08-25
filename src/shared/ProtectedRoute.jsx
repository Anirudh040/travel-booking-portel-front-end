import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRole }) {
  const role = localStorage.getItem("role");

  // Not logged in → go to login
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  // Role mismatch → send to their correct dashboard
  if (allowedRole && role !== allowedRole) {
    if (role === "USER") {
      return <Navigate to="/user/dashboard" replace />;
    }
    if (role === "ADMIN") {
      return <Navigate to="/admin" replace />;
    }
  }

  // Allowed → render page
  return children;
}
