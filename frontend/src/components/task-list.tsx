import TaskCard from "./task-card";

function TaskList({ tasks, selected, setSelected }: any) {
  const toggleSelect = (id: any) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item: any) => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {tasks?.map((task: any) => (
        <TaskCard
          key={task._id}
          task={task}
          selected={selected}
          toggleSelect={toggleSelect}
        />
      ))}
    </div>
  );
}

export default TaskList;