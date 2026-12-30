import { getDateString } from "./dates";

export function isOverdue(task) {
  return Boolean(
    task.dueDate && task.status !== "done" && task.dueDate < getDateString(),
  );
}

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

function compareNewest(a, b) {
  return new Date(b.createdAt) - new Date(a.createdAt);
}

function compareDoneLast(a, b) {
  return (a.status === "done") - (b.status === "done");
}

// "due-date" and "priority" show what to do next, so finished tasks go last.
const COMPARE_BY = {
  newest: compareNewest,
  // "9999" puts tasks without a due date after the others.
  "due-date": (a, b) =>
    compareDoneLast(a, b) ||
    (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999") ||
    compareNewest(a, b),
  priority: (a, b) =>
    compareDoneLast(a, b) ||
    PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
    compareNewest(a, b),
};

export function getVisibleTasks(tasks, { search, status, priority, sort }) {
  const text = search.trim().toLowerCase();

  return tasks
    .filter((task) => {
      const matchesStatus =
        status === "all" ||
        (status === "overdue" ? isOverdue(task) : task.status === status);
      const matchesPriority = priority === "all" || task.priority === priority;
      const matchesSearch =
        task.title.toLowerCase().includes(text) ||
        task.description?.toLowerCase().includes(text);
      return matchesStatus && matchesPriority && matchesSearch;
    })
    .sort(COMPARE_BY[sort]);
}

export function getTaskStats(tasks) {
  const stats = {
    total: tasks.length,
    todo: 0,
    "in-progress": 0,
    done: 0,
    overdue: 0,
  };
  for (const task of tasks) {
    stats[task.status] += 1;
    if (isOverdue(task)) {
      stats.overdue += 1;
    }
  }
  return stats;
}

// Unfinished tasks that are overdue or due in the next 7 days.
export function getTasksDueSoon(tasks) {
  const lastDay = getDateString(7);
  return tasks
    .filter(
      (task) =>
        task.dueDate && task.status !== "done" && task.dueDate <= lastDay,
    )
    .sort(COMPARE_BY["due-date"]);
}

export function getNewestTasks(tasks) {
  return tasks.toSorted(compareNewest);
}
