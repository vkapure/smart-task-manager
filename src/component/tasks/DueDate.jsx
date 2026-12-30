import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDueDate } from "@/utils/dates";
import { isOverdue } from "@/utils/tasks";

function DueDate({ task }) {
  if (!task.dueDate) {
    return null;
  }

  const overdue = isOverdue(task);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs",
        overdue ? "font-medium text-destructive" : "text-muted-foreground",
      )}
    >
      <CalendarDays className="size-3.5" />
      {overdue ? "Overdue:" : "Due"} {formatDueDate(task.dueDate)}
    </span>
  );
}

export default DueDate;
