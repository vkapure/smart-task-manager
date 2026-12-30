import { Outlet, useLocation } from "react-router-dom";
import ErrorBoundary from "@/component/ErrorBoundary";
import Footer from "@/component/Footer";
import Header from "@/component/Header";
import Sidebar from "@/component/Sidebar";
import { Toaster } from "@/components/ui/sonner";
import TasksProvider from "@/context/TasksProvider";

function AppLayout() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-6">
            <TasksProvider>
              {/* The key clears an error when the user opens another page. */}
              <ErrorBoundary key={pathname}>
                <Outlet />
              </ErrorBoundary>
            </TasksProvider>
          </main>
          <Footer />
        </div>
      </div>
      <Toaster />
    </div>
  );
}

export default AppLayout;
