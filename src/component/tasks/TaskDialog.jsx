import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTasks } from "@/hooks/useTasks";
import TaskForm from "./TaskForm";

// Creates a task, or edits one when `task` is passed.
function TaskDialog({ open, onOpenChange, task }) {
  const { addTask, updateTask } = useTasks();
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(values) {
    setIsSaving(true);
    try {
      if (task) {
        await updateTask(task.id, values);
        toast.success("Task updated");
      } else {
        await addTask(values);
        toast.success("Task added");
      }
      onOpenChange(false);
    } finally {
      setIsSaving(false);
    }
  }

  // Stays open while saving, so the user sees the error if it fails.
  function handleOpenChange(nextOpen) {
    if (!isSaving) {
      onOpenChange(nextOpen);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{task ? "Edit task" : "New task"}</DialogTitle>
        </DialogHeader>
        <TaskForm
          key={task?.id}
          task={task}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

export default TaskDialog;
