const Task = require("../models/task");
const Project = require("../models/project");

// Create Task
exports.createTask = async (req, res) => {
  try {
    const { title, description, projectId, assignees, dueDate } = req.body;

    const project = await Project.findById(projectId);
    if(!project) return res.status(404).json({ message: "Project not found" });

    const task = await Task.create({
      title,
      description,
      project: projectId,
      assignees: assignees || [],
      dueDate
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Tasks by Project
exports.getTasksByProject = async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId })
      .populate("assignees", "name email");
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.taskId, req.body, { new: true });
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};