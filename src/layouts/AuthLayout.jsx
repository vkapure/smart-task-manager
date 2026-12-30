import { Outlet } from "react-router-dom";
import Logo from "@/component/Logo";
import { isDemoMode } from "@/services/apiClient";

function AuthLayout() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-4 dark:bg-background">
      <Logo />
      <div className="w-full max-w-sm">
        <Outlet />
      </div>
      {isDemoMode && (
        <p className="max-w-sm text-center text-sm text-muted-foreground">
          Demo mode: everything stays in this browser. Log in with
          test@example.com and 12345678, or sign up. Don&apos;t use a real
          password.
        </p>
      )}
    </main>
  );
}

export default AuthLayout;
