import { useEffect, useState } from "react";

import TaskForm from "@/component/tasks/TaskForm";
import TaskList from "@/component/tasks/TaskList";
import { loadTasks, saveTasks } from "@/component/tasks/taskStorage";

const initialTasks = [
  {
    id: "1",
    title: "Complete React interview preparation",
    description: "Revise React hooks and routing",
    priority: "medium",
    status: "todo",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Complete project documentation",
    description: "Update the project README",
    priority: "high",
    status: "in-progress",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Practice JavaScript",
    description: "Revise closures and prototypes",
    priority: "low",
    status: "todo",
    createdAt: new Date().toISOString(),
  },
];

function Tasks() {
  const [tasks, setTasks] = useState(() => loadTasks() ?? initialTasks);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function handleAddTask(values) {
    const newTask = {
      ...values,
      id: crypto.randomUUID(),
      status: "todo",
      createdAt: new Date().toISOString(),
    };
    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  function handleUpdateTask(id, changes) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, ...changes } : task,
      ),
    );
  }

  function handleDeleteTask(id) {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">My Tasks</h1>
        <p className="text-muted-foreground">
          Manage and track your tasks.
        </p>
      </div>

      <TaskForm onSubmit={handleAddTask} />

      <TaskList
        tasks={tasks}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}

export default Tasks;
