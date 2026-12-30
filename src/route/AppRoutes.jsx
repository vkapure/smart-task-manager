import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PageLoader from "@/component/PageLoader";
import AuthLayout from "@/layouts/AuthLayout";
import ForgotPassword from "@/pages/ForgotPassword";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import ResetPassword from "@/pages/ResetPassword";
import Signup from "@/pages/Signup";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

// The pages behind the login are a separate download, which keeps the login
// page small.
const loadAppPages = () => import("./appPages");

function lazyAppPage(name) {
  return lazy(async () => ({ default: (await loadAppPages())[name] }));
}

const AppLayout = lazyAppPage("AppLayout");
const Dashboard = lazyAppPage("Dashboard");
const Settings = lazyAppPage("Settings");
const Tasks = lazyAppPage("Tasks");

function AppRoutes() {
  // Start that download in the background, so it's ready after logging in. If
  // it fails here, the page itself tries again when it's opened.
  useEffect(() => {
    loadAppPages().catch(() => {});
  }, []);

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route element={<AuthLayout />}>
            <Route element={<PublicRoute />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
            </Route>
            {/* Reset links must also work for someone who is logged in. */}
            <Route path="/reset-password" element={<ResetPassword />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRoutes;
