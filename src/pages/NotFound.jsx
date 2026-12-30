import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { usePageTitle } from "@/hooks/usePageTitle";

function NotFound() {
  usePageTitle("Page not found");

  return (
    <main className="grid min-h-svh place-content-center justify-items-center gap-3 p-4 text-center">
      <p className="text-5xl font-bold">404</p>
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link to="/dashboard" className={buttonVariants()}>
        Go to dashboard
      </Link>
    </main>
  );
}

export default NotFound;
