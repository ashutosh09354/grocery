import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ role }) {
  return role ? <Outlet /> : <Navigate to="/login" replace />;
}
