import { useState } from "react";
import { Button } from "@/components/ui/button";
import TaskItem from "./TaskItem";

// Drawing hundreds of tasks at once freezes the page, so show them in steps.
const STEP = 50;

function TaskList({ tasks, onUpdate, onEdit, onDelete }) {
  const [limit, setLimit] = useState(STEP);

  return (
    <>
      <ul className="grid gap-3">
        {tasks.slice(0, limit).map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdate={onUpdate}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
      {tasks.length > limit && (
        <Button
          variant="outline"
          className="justify-self-center"
          onClick={() => setLimit(limit + STEP)}
        >
          Show more ({tasks.length - limit} left)
        </Button>
      )}
    </>
  );
}

export default TaskList;
