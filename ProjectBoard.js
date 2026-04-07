import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000"); // Backend websocket URL

export default function ProjectBoard() {
  const { id } = useParams(); // project id
  const [project, setProject] = useState(null);
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const token = localStorage.getItem("token");

  const fetchProject = async () => {
    const res = await axios.get(`/api/projects/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setProject(res.data);
    setTasks(res.data.tasks || []);
  };

  const addTask = async () => {
    if (!newTask) return;
    const res = await axios.post(
      `/api/projects/${id}/tasks`,
      { title: newTask },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setNewTask("");
    socket.emit("newTask", res.data);
  };

  useEffect(() => {
    fetchProject();

    socket.on("taskAdded", (task) => {
      if (task.project === id) {
        setTasks((prev) => [...prev, task]);
      }
    });

    return () => {
      socket.off("taskAdded");
    };
  }, []);

  if (!project) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">{project.name}</h1>
      <div className="flex gap-6">
        <div className="bg-white p-4 rounded shadow w-full">
          <h2 className="font-semibold mb-4">Tasks</h2>
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task._id}
                className="p-2 border rounded hover:bg-gray-50 transition"
              >
                {task.title}
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="New Task"
              className="border p-2 rounded flex-1"
            />
            <button
              onClick={addTask}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}