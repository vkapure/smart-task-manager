import { Check } from "lucide-react";

function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-semibold tracking-tight">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Check className="size-5" strokeWidth={3} />
      </span>
      Smart Task Manager
    </span>
  );
}

export default Logo;
