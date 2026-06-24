import { useState } from 'react';

function TaskInput({ onAdd }) {
  const [title, setTitle] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd(title);
    setTitle('');
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        className="flex-1 px-4 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-indigo-400"
      />
      <button
        onClick={handleSubmit}
        className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 cursor-pointer"
      >
        Add
      </button>
    </div>
  );
}

export default TaskInput;