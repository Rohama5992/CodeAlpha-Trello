const Comment = require("../models/comment");
const Task = require("../models/task");

// Create Comment
exports.createComment = async (req, res) => {
  try {
    const { text, taskId } = req.body;

    const task = await Task.findById(taskId);
    if(!task) return res.status(404).json({ message: "Task not found" });

    const comment = await Comment.create({
      text,
      task: taskId,
      user: req.user._id
    });

    // Optional: Real-time notification using socket.io
    if(req.io){
      req.io.to(task.project.toString()).emit("newComment", comment);
    }

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Comments by Task
exports.getCommentsByTask = async (req, res) => {
  try {
    const comments = await Comment.find({ task: req.params.taskId })
      .populate("user", "name email");
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};