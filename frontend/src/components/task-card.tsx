import { useState } from "react";
import TaskDetailsModal from "./task-details";

function TaskCard({ task, selected, toggleSelect }: any) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const handleOpenDetails = () => {
    setIsDetailsOpen(true);
  };

  return (
    <div className="bg-white p-4 rounded shadow relative">
      <div onClick={handleOpenDetails} className="cursor-pointer">
        <input
          type="checkbox"
          className="absolute top-2 right-2 z-10"
          checked={selected?.includes(task._id)}
          onChange={(e) => {
            e.stopPropagation();
            toggleSelect(task._id);
          }}
          onClick={(e) => e.stopPropagation()}
        />

        <h2 className="text-xl font-semibold mb-2">
          {task.title}
        </h2>

        <p className="text-gray-600 mb-2">
          {task.description}
        </p>
      </div>

      <TaskDetailsModal
        taskId={task._id}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
      />
    </div>
  );
}

export default TaskCard;