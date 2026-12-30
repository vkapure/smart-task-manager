// The keys are the values the API uses, the labels are what the user sees.
export const PRIORITY_LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const STATUS_LABELS = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export const STATUS_FILTERS = {
  all: "All statuses",
  ...STATUS_LABELS,
  overdue: "Overdue",
};

export const PRIORITY_FILTERS = {
  all: "All priorities",
  ...PRIORITY_LABELS,
};

export const SORT_OPTIONS = {
  newest: "Newest first",
  "due-date": "Due date",
  priority: "Priority",
};
