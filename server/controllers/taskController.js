const { Task, AiSuggestion } = require("../models");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const aiService = require("../services/aiService");

const VALID_STATUS = ["todo", "in-progress", "done"];
const VALID_PRIORITY = ["low", "medium", "high"];

const parseSuggestion = (row) => {
  try {
    return JSON.parse(row.suggestion_text);
  } catch (_error) {
    return {
      raw: row.suggestion_text,
    };
  }
};

const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.findAll({
    where: { userId: req.user.id },
    order: [["createdAt", "DESC"]],
  });

  return res.status(200).json({ tasks });
});

const createTask = asyncHandler(async (req, res) => {
  const { title, description = "", status = "todo", priority = "medium" } = req.body;

  if (!title) {
    throw new ApiError(400, "Task title is required.");
  }

  if (!VALID_STATUS.includes(status)) {
    throw new ApiError(400, "Invalid task status.");
  }

  if (!VALID_PRIORITY.includes(priority)) {
    throw new ApiError(400, "Invalid task priority.");
  }

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    userId: req.user.id,
  });

  return res.status(201).json({
    message: "Task created.",
    task,
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority } = req.body;

  const task = await Task.findOne({
    where: {
      id,
      userId: req.user.id,
    },
  });

  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  if (status && !VALID_STATUS.includes(status)) {
    throw new ApiError(400, "Invalid task status.");
  }

  if (priority && !VALID_PRIORITY.includes(priority)) {
    throw new ApiError(400, "Invalid task priority.");
  }

  task.title = title ?? task.title;
  task.description = description ?? task.description;
  task.status = status ?? task.status;
  task.priority = priority ?? task.priority;

  await task.save();

  return res.status(200).json({
    message: "Task updated.",
    task,
  });
});

const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const task = await Task.findOne({
    where: {
      id,
      userId: req.user.id,
    },
  });

  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  await task.destroy();

  return res.status(200).json({
    message: "Task deleted.",
  });
});

const improveTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const task = await Task.findOne({
    where: {
      id,
      userId: req.user.id,
    },
  });

  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  const suggestion = await aiService.generateTaskImprovement(task);

  const suggestionRecord = await AiSuggestion.create({
    taskId: task.id,
    suggestion_text: JSON.stringify(suggestion),
  });

  return res.status(200).json({
    message: "AI suggestion generated.",
    suggestion: {
      id: suggestionRecord.id,
      taskId: task.id,
      ...suggestion,
      createdAt: suggestionRecord.createdAt,
    },
  });
});

const getTaskSuggestions = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const task = await Task.findOne({
    where: {
      id,
      userId: req.user.id,
    },
  });

  if (!task) {
    throw new ApiError(404, "Task not found.");
  }

  const suggestions = await AiSuggestion.findAll({
    where: { taskId: id },
    order: [["createdAt", "DESC"]],
  });

  return res.status(200).json({
    suggestions: suggestions.map((row) => ({
      id: row.id,
      taskId: row.taskId,
      createdAt: row.createdAt,
      payload: parseSuggestion(row),
    })),
  });
});

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  improveTask,
  getTaskSuggestions,
};
