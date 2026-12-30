import { Button } from "@/components/ui/button";

// Shown when data could not be loaded. `children` is for extra actions.
function LoadError({ message, onRetry, children }) {
  return (
    <div role="alert" className="grid justify-items-center gap-4 py-16 text-center">
      <p>{message}</p>
      <div className="flex gap-2">
        <Button onClick={onRetry}>Try again</Button>
        {children}
      </div>
    </div>
  );
}

export default LoadError;
