import { memo, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import OptionSelect from "@/component/OptionSelect";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { STATUS_LABELS } from "@/utils/taskOptions";
import DueDate from "./DueDate";
import PriorityBadge from "./PriorityBadge";

function TaskItem({ task, onUpdate, onEdit, onDelete }) {
  const [isSaving, setIsSaving] = useState(false);

  async function handleStatusChange(status) {
    setIsSaving(true);
    try {
      await onUpdate(task.id, { status });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <li>
      <Card size="sm">
        <CardContent className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div className="grid min-w-0 flex-1 basis-60 gap-1.5 wrap-anywhere">
            <h2
              className={cn(
                "font-medium",
                task.status === "done" && "text-muted-foreground line-through",
              )}
            >
              {task.title}
            </h2>
            {task.description && (
              <p className="whitespace-pre-line text-muted-foreground">
                {task.description}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2.5">
              <PriorityBadge priority={task.priority} />
              <DueDate task={task} />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <OptionSelect
              size="sm"
              aria-label={`Status of ${task.title}`}
              options={STATUS_LABELS}
              value={task.status}
              onValueChange={handleStatusChange}
              disabled={isSaving}
            />
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Edit ${task.title}`}
              onClick={() => onEdit(task)}
            >
              <Pencil />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Delete ${task.title}`}
              onClick={() => onDelete(task)}
            >
              <Trash2 />
            </Button>
          </div>
        </CardContent>
      </Card>
    </li>
  );
}

// memo: changing one task or typing in the search box doesn't redraw the rest.
export default memo(TaskItem);
