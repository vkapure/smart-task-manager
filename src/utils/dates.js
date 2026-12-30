// Due dates are plain "YYYY-MM-DD" strings in the user's own time zone, so they
// can be compared with < and >.
export function getDateString(daysFromToday = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

// Reads well after "Due": "today", "tomorrow" or "2 Jan 2027".
export function formatDueDate(dateString) {
  if (dateString === getDateString(0)) return "today";
  if (dateString === getDateString(1)) return "tomorrow";
  if (dateString === getDateString(-1)) return "yesterday";

  // The time makes the browser read it as a local date instead of UTC.
  return new Date(`${dateString}T00:00`).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
