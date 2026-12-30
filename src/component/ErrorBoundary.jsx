import { Component } from "react";
import { Button } from "@/components/ui/button";

// Shows a message instead of a blank page when a component crashes or a page
// fails to download. React only supports this with a class component.
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div role="alert" className="grid justify-items-center gap-3 px-4 py-20 text-center">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="text-muted-foreground">
          Reload the page to try again.
        </p>
        <Button onClick={() => window.location.reload()}>Reload page</Button>
      </div>
    );
  }
}

export default ErrorBoundary;
