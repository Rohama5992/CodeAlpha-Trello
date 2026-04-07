import React from "react";
import TaskCard from "./TaskCard";

const Column = ({ title, tasks, onTaskClick }) => {
  return (
    <div className="bg-gray-100 rounded p-4 w-72 flex-shrink-0">
      <h2 className="font-bold text-lg mb-4">{title}</h2>
      <div className="space-y-2">
        {tasks.map((task) => (
          <TaskCard key={task._id} task={task} onClick={onTaskClick} />
        ))}
      </div>
    </div>
  );
};

export default Column;