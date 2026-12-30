import { Navigate, Outlet, useLocation } from "react-router-dom";
import LoadError from "@/component/LoadError";
import PageLoader from "@/component/PageLoader";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

function ProtectedRoute() {
  const { user, status, retry, logout } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return <PageLoader />;
  }
  if (status === "error") {
    return (
      <LoadError
        message="Can't reach the server, so your account couldn't be loaded."
        onRetry={retry}
      >
        <Button variant="outline" onClick={logout}>
          Logout
        </Button>
      </LoadError>
    );
  }
  if (!user) {
    // PublicRoute sends the user back to this page after logging in, unless
    // they chose to log out.
    const from = status === "logged-out" ? undefined : location;
    return <Navigate to="/login" replace state={{ from }} />;
  }
  return <Outlet />;
}

export default ProtectedRoute;
