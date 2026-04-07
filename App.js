// app.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

// Import Routes
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";

// Initialize app
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Change to your frontend domain in production
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/comments", commentRoutes);

// Socket.IO connection
io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  // Join project room for real-time updates
  socket.on("joinProject", (projectId) => {
    socket.join(projectId);
  });

  // Broadcast new task creation
  socket.on("newTask", ({ projectId, task }) => {
    socket.to(projectId).emit("taskCreated", task);
  });

  // Broadcast task updates
  socket.on("updateTask", ({ projectId, task }) => {
    socket.to(projectId).emit("taskUpdated", task);
  });

  // Broadcast new comment
  socket.on("newComment", ({ projectId, comment }) => {
    socket.to(projectId).emit("commentAdded", comment);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// MongoDB connection
const MONGO_URI = "mongodb://127.0.0.1:27017/collab_tool"; // Use your MongoDB URI
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { io }; // Export for controllers if needed