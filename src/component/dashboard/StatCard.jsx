import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// A number that links to the tasks behind it.
function StatCard({ label, value, icon: Icon, to, isAlert, className }) {
  return (
    <Link
      to={to}
      className={cn(
        "rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <Card className="transition-colors hover:bg-muted/50">
        <CardContent className="grid gap-1">
          <span className="flex items-center justify-between gap-2 text-muted-foreground">
            {label}
            <Icon className={cn("size-4", isAlert && "text-destructive")} />
          </span>
          <span className="text-3xl font-semibold">{value}</span>
        </CardContent>
      </Card>
    </Link>
  );
}

export default StatCard;
