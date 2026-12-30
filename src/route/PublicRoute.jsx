import { Navigate, Outlet, useLocation } from "react-router-dom";
import PageLoader from "@/component/PageLoader";
import { useAuth } from "@/hooks/useAuth";

function PublicRoute() {
  const { user, status } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return <PageLoader />;
  }
  if (user) {
    return <Navigate to={location.state?.from ?? "/dashboard"} replace />;
  }
  return <Outlet />;
}

export default PublicRoute;
