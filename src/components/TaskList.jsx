
import TaskItem from './TaskItem';
import { useState } from 'react';

export default function TaskList({ tasks, setTasks }) {
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);

  const addTask = () => {
    if (!input.trim()) return;
    if (editId !== null) {
      setTasks(tasks.map(task => task.id === editId ? { ...task, text: input } : task));
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), text: input }]);
    }
    setInput('');
  };

  const deleteTask = id => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = id => {
    const task = tasks.find(t => t.id === id);
    setInput(task.text);
    setEditId(id);
  };

  return (
    <div className="space-y-4">
      <div className="flex space-x-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          className="border p-2 rounded w-full text-black dark:text-white bg-white dark:bg-gray-800"
          placeholder="Enter a task..."
        />
        <button onClick={addTask} className="bg-blue-500 text-white px-4 py-2 rounded">
          {editId !== null ? 'Update' : 'Add'}
        </button>
      </div>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      ))}
    </div>
  );
}
