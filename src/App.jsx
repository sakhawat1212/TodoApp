import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Add new task
  const addTask = () => {
    if (task.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };
    setTodos([...todos, newTask]);
    setTask("");
  };

  // Toggle task complete
  const toggleTask = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-6">
        <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          To-Do App
        </h1>

        {/* Input */}
        <div className="flex mb-4">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task..."
            className="flex-1 border rounded-l-xl px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={addTask}
            className="bg-indigo-500 text-white px-4 py-2 rounded-r-xl hover:bg-indigo-600"
          >
            Add
          </button>
        </div>

        {/* Tasks List */}
        <ul className="space-y-3">
          {todos.map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-xl shadow-sm"
            >
              <span
                onClick={() => toggleTask(t.id)}
                className={`cursor-pointer flex-1 ${
                  t.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {t.text}
              </span>
              <button
                onClick={() => deleteTask(t.id)}
                className="ml-3 text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <p className="text-center text-gray-400 mt-4">
            No tasks yet. Add one!
          </p>
        )}
      </div>
    </div>
  );
}
