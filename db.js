// db.js
const mongoose = require('mongoose');

// MongoDB connection URI (hardcoded, since no .env file is used)
const MONGO_URI = "mongodb://localhost:27017/collab_tool";

// Connection options
const options = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of hanging
};

// Connect to MongoDB
mongoose.connect(MONGO_URI, options)
    .then(() => console.log("✅ MongoDB connected successfully"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));

// CONNECTION EVENTS
mongoose.connection.on('connected', () => {
    console.log("📡 Mongoose default connection is open");
});

mongoose.connection.on('error', (err) => {
    console.error("❌ Mongoose default connection error:", err);
});

mongoose.connection.on('disconnected', () => {
    console.log("⚠️ Mongoose default connection disconnected");
});

// Gracefully handle app termination
process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log("🛑 Mongoose connection closed due to app termination");
    process.exit(0);
});

/* =======================
   SCHEMA DEFINITIONS
======================= */

// USER SCHEMA
const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'member'], default: 'member' },
    createdAt: { type: Date, default: Date.now }
});

// PROJECT SCHEMA
const projectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now }
});

// TASK SCHEMA
const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    dueDate: { type: Date },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }],
    createdAt: { type: Date, default: Date.now }
});

// COMMENT SCHEMA
const commentSchema = new mongoose.Schema({
    task: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

// EXPORTING MODELS
const User = mongoose.model('User', userSchema);
const Project = mongoose.model('Project', projectSchema);
const Task = mongoose.model('Task', taskSchema);
const Comment = mongoose.model('Comment', commentSchema);

module.exports = {
    mongoose,
    User,
    Project,
    Task,
    Comment
};