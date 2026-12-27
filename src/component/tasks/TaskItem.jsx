import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import TaskForm from "./TaskForm";
import { PRIORITY_LABELS, STATUS_LABELS } from "./taskOptions";

const PRIORITY_VARIANTS = {
  low: "secondary",
  medium: "outline",
  high: "destructive",
};

function TaskItem({ task, onUpdateTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);

  function handleSave(changes) {
    onUpdateTask(task.id, changes);
    setIsEditing(false);
  }

  function handleDelete() {
    if (window.confirm(`Delete "${task.title}"?`)) {
      onDeleteTask(task.id);
    }
  }

  if (isEditing) {
    return (
      <TaskForm
        task={task}
        onSubmit={handleSave}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <CardTitle>{task.title}</CardTitle>
            <CardDescription>{task.description}</CardDescription>
          </div>

          <Badge variant={PRIORITY_VARIANTS[task.priority] || "secondary"}>
            {PRIORITY_LABELS[task.priority] ?? task.priority}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <Select
          items={STATUS_LABELS}
          value={task.status}
          onValueChange={(status) => onUpdateTask(task.id, { status })}
        >
          <SelectTrigger size="sm" aria-label={`Status of ${task.title}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardContent>

      <CardFooter className="justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          aria-label={`Edit ${task.title}`}
          onClick={() => setIsEditing(true)}
        >
          <Pencil />
          Edit
        </Button>

        <Button
          variant="destructive"
          size="sm"
          aria-label={`Delete ${task.title}`}
          onClick={handleDelete}
        >
          <Trash2 />
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}

export default TaskItem;
