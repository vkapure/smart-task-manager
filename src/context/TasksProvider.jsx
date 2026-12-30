import { useCallback, useEffect, useMemo, useState } from "react";
import * as taskService from "@/services/taskService";
import { TasksContext } from "./TasksContext";

// Loads the user's tasks once and shares them between the pages. addTask,
// updateTask and deleteTask throw if the API rejects the change.
function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading", "ready" or "error"

  useEffect(() => {
    if (status !== "loading") {
      return;
    }

    let ignore = false; // set if the user logs out before the answer arrives
    taskService.getTasks().then(
      (loadedTasks) => {
        if (!ignore) {
          setTasks(loadedTasks);
          setStatus("ready");
        }
      },
      () => {
        if (!ignore) {
          setStatus("error");
        }
      },
    );
    return () => {
      ignore = true;
    };
  }, [status]);

  const retry = useCallback(() => setStatus("loading"), []);

  const addTask = useCallback(async (values) => {
    const newTask = await taskService.createTask(values);
    setTasks((previousTasks) => [newTask, ...previousTasks]);
  }, []);

  const updateTask = useCallback(async (id, changes) => {
    const updatedTask = await taskService.updateTask(id, changes);
    setTasks((previousTasks) =>
      previousTasks.map((task) => (task.id === id ? updatedTask : task)),
    );
  }, []);

  const deleteTask = useCallback(async (id) => {
    try {
      await taskService.deleteTask(id);
    } catch (error) {
      // 404 means it's already gone, for example deleted in another tab.
      if (error.status !== 404) {
        throw error;
      }
    }
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
  }, []);

  const value = useMemo(
    () => ({ tasks, status, retry, addTask, updateTask, deleteTask }),
    [tasks, status, retry, addTask, updateTask, deleteTask],
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}

export default TasksProvider;
