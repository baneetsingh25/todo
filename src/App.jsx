import { useEffect, useState } from 'react';
import TaskInput from './components/TaskInput';
import TaskItem from './components/TaskItem';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState(null);

  const fetchTasks = () => {
    setError(null);
    fetch(`${API_BASE}/tasks`)
      .then((res) => {
        if (!res.ok) throw new Error(`Unable to fetch tasks (${res.status})`);
        return res.json();
      })
      .then((data) => setTasks(data))
      .catch(() => {
        setError('Could not connect to the backend at http://localhost:3000. Start the API server or update VITE_API_BASE_URL.');
      });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = (title) => {
    setError(null);
    fetch(`${API_BASE}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Unable to add task (${res.status})`);
        return res.json();
      })
      .then((newTask) => setTasks((prev) => [...prev, newTask]))
      .catch(() => {
        setError('Could not add task. Make sure the backend API is running on port 3000.');
      });
  };

  const deleteTask = (id) => {
    setError(null);
    fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' })
      .then((res) => {
        if (!res.ok) throw new Error(`Unable to delete task (${res.status})`);
        setTasks((prev) => prev.filter((t) => t.id !== id));
      })
      .catch(() => {
        setError('Could not delete task. Make sure the backend API is running on port 3000.');
      });
  };

  const toggleTask = (id, currentDone) => {
    const newDone = currentDone === 1 ? 0 : 1;
    setError(null);
    fetch(`${API_BASE}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: newDone }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Unable to update task (${res.status})`);
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: newDone } : t)));
      })
      .catch(() => {
        setError('Could not update task. Make sure the backend API is running on port 3000.');
      });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h1 className="text-xl font-semibold text-gray-800 mb-6">My Tasks</h1>
        <TaskInput onAdd={addTask} />
        {error && <p className="text-sm text-red-500 mb-4">{error}</p>}
        <div>
          {tasks.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">No tasks yet. Add one above!</p>
          ) : (
            tasks.map((task) => (
              <TaskItem key={task.id} task={task} onDelete={deleteTask} onToggle={toggleTask} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;