
export default function TaskItem({ task, onToggle, onDelete }) {
  const taskId = `task-${task.id}`;

  return (
    <li className={task.done ? 'task done' : 'task'}>
      <input
        type="checkbox"
        id={taskId}
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />

      <label htmlFor={taskId}>{task.text}</label>

      <button
        type="button"
        className="delete"
        aria-label={`Delete: ${task.text}`}
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  );
}
