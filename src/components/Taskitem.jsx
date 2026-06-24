function TaskItem({ task, onDelete, onToggle }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-100">
      <input
        type="checkbox"
        checked={task.done === 1}
        onChange={() => onToggle(task.id, task.done)}
        className="w-4 h-4 accent-indigo-600 cursor-pointer"
      />
      <span className={`flex-1 text-sm ${task.done === 1 ? 'line-through text-gray-400' : 'text-gray-800'}`}>
        {task.title}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        className="text-red-400 hover:text-red-600 text-sm font-medium cursor-pointer"
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;