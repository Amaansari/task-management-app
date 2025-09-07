const Task = require("../models/Task");

// Get all tasks
// GET /tasks?search=abc&page=2&limit=5
exports.getTasks = async (req, res) => {
  try {
    const { search = "", page = 1, limit = 5 } = req.query;

    const query = {
      title: { $regex: search, $options: "i" }, // case-insensitive search
      user: req.user
    };

    const tasks = await Task.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Task.countDocuments(query);

    res.json({
      tasks,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching tasks" });
  }
};


// Create task
exports.createTask = async (req, res) => {
  const { title, description,completed } = req.body;
  const task = await Task.create({ title, description,completed, user: req.user });
  res.status(201).json(task);
};

// Get single task
exports.getTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};

// Update task
exports.updateTask = async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    req.body,
    { new: true }
  );
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};

// Delete task
exports.deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
};
