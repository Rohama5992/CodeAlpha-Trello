const Project = require("../models/project");
const User = require("../models/user");

// Create Project
exports.createProject = async (req, res) => {
  try {
    const { title, description, members } = req.body;
    const project = await Project.create({
      title,
      description,
      owner: req.user._id,
      members: members || []
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Projects of User
exports.getUserProjects = async (req, res) => {
  try {
    const projects = await Project.find({ 
      $or: [{ owner: req.user._id }, { members: req.user._id }] 
    }).populate("owner members", "name email");
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add Member to Project
exports.addMember = async (req, res) => {
  try {
    const { projectId, userId } = req.body;
    const project = await Project.findById(projectId);
    if(!project) return res.status(404).json({ message: "Project not found" });
    
    if(!project.members.includes(userId)) project.members.push(userId);
    await project.save();
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};