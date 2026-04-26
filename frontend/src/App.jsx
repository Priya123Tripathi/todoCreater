import { useState,useEffect } from 'react' 
import './App.css'


function App() {

    const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

    const API = "http://localhost:5000/todos";

 const fetchTasks = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.log("error", err);
    }
  };

 const addTask = async () => {
    if (!input.trim()) return;

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: input }),
    });

    setInput("");
    fetchTasks();
  };
   const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);
return (
  <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center">
    
    <div className="bg-white p-6 rounded-2xl shadow-lg w-96">

      <h2 className="text-2xl font-semibold text-center mb-5 text-gray-700">
        Priya Task Manager
      </h2>

      
      <div className="flex gap-2 mb-5">
        <input
          className="border border-gray-300 p-2 flex-1 rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />

        <button
          onClick={addTask}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 rounded-lg transition"
        >
          Add
        </button>
      </div>

  
      {tasks.length === 0 && (
        <p className="text-gray-400 text-center text-sm">
          No tasks yet 
        </p>
      )}

      
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg shadow-sm hover:shadow-md transition"
          >
            <span className="text-gray-700">{task.text}</span>

            <button
              onClick={() => deleteTask(task.id)}
              className="text-red-500 hover:text-red-600 text-sm"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

    </div>
  </div>
);
}
export default App
