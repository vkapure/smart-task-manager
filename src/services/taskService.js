import { request } from "./apiClient";

// The API uses snake_case names, the components use camelCase.
function fromApi({ due_date, created_at, ...task }) {
  return { ...task, dueDate: due_date, createdAt: created_at };
}

// An empty date input gives "", but the API expects null for "no due date".
function toApi({ dueDate, ...task }) {
  return dueDate === undefined ? task : { ...task, due_date: dueDate || null };
}

export async function getTasks() {
  const tasks = await request("/tasks");
  return tasks.map(fromApi);
}

export async function createTask(values) {
  const body = toApi(values);
  return fromApi(await request("/tasks", { method: "POST", body }));
}

// `changes` only needs the fields that should change.
export async function updateTask(id, changes) {
  const body = toApi(changes);
  return fromApi(await request(`/tasks/${id}`, { method: "PATCH", body }));
}

export async function deleteTask(id) {
  await request(`/tasks/${id}`, { method: "DELETE" });
}
