import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { homePathForRole } from "../lib/roles";
import type { Role } from "../types";

interface ProtectedRouteProps {
  allowedRoles?: Role[];
}

export default function ProtectedRoute({
  allowedRoles = [],
}: ProtectedRouteProps) {
  const { user, isAuthenticated, isRestoring } = useAuth();

  // A hard reload starts with no user even when a valid Supabase session is
  // stored. Redirecting before restore finishes stranded signed-in visitors on
  // /login, so hold the guard until the session check has settled.
  if (isRestoring) {
    return <p>Loading…</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && user && !allowedRoles.includes(user.role)) {
    return <Navigate to={homePathForRole(user.role)} replace />;
  }

  return <Outlet />;
}
