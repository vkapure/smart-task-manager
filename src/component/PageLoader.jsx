import { LoaderCircle } from "lucide-react";

// The spinner fades in after a short delay, so quick loads don't flicker.
function PageLoader() {
  return (
    <div
      role="status"
      className="grid min-h-60 place-content-center text-muted-foreground animate-in delay-300 duration-300 fade-in fill-mode-both"
    >
      <LoaderCircle className="size-6 animate-spin" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default PageLoader;
