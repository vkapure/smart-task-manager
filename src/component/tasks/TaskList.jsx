import TaskItem from "./TaskItem";

function TaskList({ tasks, onUpdate, onEdit, onDelete }) {
  return (
    <ul className="grid gap-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
