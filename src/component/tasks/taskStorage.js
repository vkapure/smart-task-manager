const STORAGE_KEY = "tasks";

// Returns null when nothing usable is saved, so the caller can use defaults.
export function loadTasks() {
  try {
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(tasks) ? tasks : null;
  } catch {
    return null;
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks", error);
  }
}
