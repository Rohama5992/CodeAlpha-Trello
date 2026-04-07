import React, { useState } from "react";

const TaskCard = ({ task, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`bg-white shadow-md rounded p-3 mb-2 cursor-pointer ${
        isHovered ? "border-blue-400 border" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(task)}
    >
      <h3 className="font-semibold">{task.title}</h3>
      <p className="text-sm text-gray-600">{task.description}</p>
      <div className="mt-2 flex justify-between text-xs text-gray-500">
        <span>Assigned to: {task.assignee || "Unassigned"}</span>
        <span>Status: {task.status}</span>
      </div>
    </div>
  );
};

export default TaskCard;