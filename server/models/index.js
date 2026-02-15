const User = require("./User");
const Task = require("./Task");
const AiSuggestion = require("./AiSuggestion");

User.hasMany(Task, {
  foreignKey: "userId",
  as: "tasks",
});

Task.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

Task.hasMany(AiSuggestion, {
  foreignKey: "taskId",
  as: "suggestions",
});

AiSuggestion.belongsTo(Task, {
  foreignKey: "taskId",
  as: "task",
});

module.exports = {
  User,
  Task,
  AiSuggestion,
};
