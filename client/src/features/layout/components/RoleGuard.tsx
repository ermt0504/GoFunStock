import { Navigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import type { UserRoleType } from "@shared/schema";

interface RoleGuardProps {
  allowedRoles: UserRoleType[];
  children: React.ReactNode;
}

export function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-100">
        <div className="flex flex-col items-center gap-4">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="text-base-content/60 text-sm">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!user || !allowedRoles.includes(user.role as UserRoleType)) {
    return <Navigate to="/app" replace />;
  }

  return <>{children}</>;
}
