import { useId, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PRIORITY_LABELS } from "./taskOptions";

// Creates a task, or edits one when `task` is passed.
function TaskForm({ task, onSubmit, onCancel }) {
  const id = useId();
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [priority, setPriority] = useState(task?.priority ?? "medium");
  const isEditing = Boolean(task);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
    });

    if (!isEditing) {
      setTitle("");
      setDescription("");
      setPriority("medium");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={isEditing ? "Edit task" : "Create new task"}
      className="space-y-4 rounded-lg border p-5"
    >
      <h2 className="text-lg font-semibold">
        {isEditing ? "Edit Task" : "Create New Task"}
      </h2>

      <div className="space-y-2">
        <Label htmlFor={`${id}-title`}>Task Title *</Label>
        <Input
          id={`${id}-title`}
          placeholder="Enter task title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          autoFocus={isEditing}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${id}-description`}>Description</Label>
        <Textarea
          id={`${id}-description`}
          placeholder="Enter task description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${id}-priority`}>Priority</Label>
        <Select
          items={PRIORITY_LABELS}
          value={priority}
          onValueChange={setPriority}
        >
          <SelectTrigger id={`${id}-priority`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={!title.trim()}>
          {isEditing ? "Save Changes" : "Add Task"}
        </Button>
        {isEditing && (
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
