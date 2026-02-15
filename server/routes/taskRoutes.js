const express = require("express");
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  improveTask,
  getTaskSuggestions,
} = require("../controllers/taskController");

const router = express.Router();

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.post("/:id/improve", improveTask);
router.get("/:id/suggestions", getTaskSuggestions);

module.exports = router;
