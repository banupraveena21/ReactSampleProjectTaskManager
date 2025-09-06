
import { useEffect, useState } from 'react';

export default function TaskItem({ task, onDelete, onEdit }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border p-4 rounded shadow bg-white dark:bg-gray-800 dark:text-white flex justify-between items-center">
      <div>
        <p className="font-semibold">{task.text}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Active for: {seconds}s
        </p>
      </div>
      <div className="flex space-x-2">
        <button onClick={() => onEdit(task.id)} className="text-blue-500">Edit</button>
        <button onClick={() => onDelete(task.id)} className="text-red-500">Delete</button>
      </div>
    </div>
  );
}
