import { useEffect, useState } from "react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Tasks() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">
        <h1 className="text-4xl font-bold mb-8">
          Tasks
        </h1>

        <div className="grid grid-cols-2 gap-6">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h2 className="text-2xl font-semibold">
                {task.title}
              </h2>

              <p className="mt-3">
                {task.description}
              </p>

              <p className="mt-3 text-blue-600">
                Status: {task.status}
              </p>

              <p className="mt-3 text-gray-600">
                Assigned To: {task.assignedTo.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tasks;
