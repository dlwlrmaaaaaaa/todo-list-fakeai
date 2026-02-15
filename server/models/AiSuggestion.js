const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const AiSuggestion = sequelize.define(
  "AiSuggestion",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    taskId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "tasks",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    suggestion_text: {
      type: DataTypes.TEXT("long"),
      allowNull: false,
    },
  },
  {
    tableName: "ai_suggestions",
    timestamps: true,
    updatedAt: false,
  },
);

module.exports = AiSuggestion;
