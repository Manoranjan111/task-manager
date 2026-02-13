import { useEffect, useState } from "react";
import TaskList from "../components/task-list";
import { deleteTasks, getTasks } from "../services/api";
import TaskForm from "../components/task-form";
import { decryptPayload } from "../utils/decrypt-payload";
import { toast } from "react-toastify";
import BeatLoadingAnimation from "../components/loading";

function Task() {
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState<any[]>([]);
  const [selectedTask, setSelectedTask] = useState<any>([]);

  const loadTasks = async () => {
    setIsLoading(true);
    const res = await getTasks();
    if (res.success) {
      const data = decryptPayload(res.data);
      setTasks(data);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleDeleteSelected = async () => {
    try {
      setIsLoading(true);
      const res = await deleteTasks(selectedTask);
      if (!res.success) {
        if (res.error) {
          toast.error(res.error);
          return
        } else if (Array.isArray(res.errors) && res.errors.length > 0) {
          toast.error(`Error code: ${res.errors[0].code}`);
          return
        } else {
          toast.error("An unknown error occurred");
          return
        }
      }
      toast.success("Tasks deleted successfully!");
      window.location.reload();
    } catch (error) {
      console.error("Error deleting tasks:", error);
    } finally {
      loadTasks()
    }
  };

  useEffect(() => {
    if (selectedTask?.length > 0) {
      console.log(selectedTask);
    }
  }, [selectedTask]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {isLoading && <BeatLoadingAnimation resion="Loading tasks..." />}
      <div className="grid grid-cols-3 items-center mb-6">
        <div></div>
        <h1 className="text-2xl font-bold text-center">Task Manager</h1>
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            + Add Task
          </button>

          {selectedTask.length > 0 && (
            <button
              onClick={handleDeleteSelected}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
            >
              Delete Tasks
            </button>
          )}
        </div>
      </div>
      <TaskForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <TaskList
        tasks={tasks}
        selected={selectedTask}
        setSelected={setSelectedTask}
      />
    </div>
  )
}

export default Task
