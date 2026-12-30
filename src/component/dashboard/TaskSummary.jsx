import { Link } from "react-router-dom";
import DueDate from "@/component/tasks/DueDate";
import PriorityBadge from "@/component/tasks/PriorityBadge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const MAX_TASKS = 5;

// A short list of tasks. Clicking one opens it for editing.
function TaskSummary({ title, tasks, emptyText, to, onOpen }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{title}</h2>
        </CardTitle>
        <CardAction>
          <Link
            to={to}
            aria-label={`View all: ${title}`}
            className={buttonVariants({ variant: "link", size: "xs" })}
          >
            View all
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        {tasks.length === 0 && (
          <p className="text-muted-foreground">{emptyText}</p>
        )}
        <ul className="-mx-2 grid">
          {tasks.slice(0, MAX_TASKS).map((task) => (
            <li key={task.id} className="min-w-0">
              <button
                type="button"
                onClick={() => onOpen(task)}
                className="grid w-full cursor-pointer gap-1.5 rounded-lg p-2 text-left outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="truncate font-medium">{task.title}</span>
                <span className="flex items-center gap-2.5">
                  <PriorityBadge priority={task.priority} />
                  <DueDate task={task} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default TaskSummary;
