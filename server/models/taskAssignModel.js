import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Task from "./taskModel.js";
import User from "./userModel.js";

const TaskAssign = sequelize.define(
  "TaskAssign",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    task_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM(
        "pending",
        "accepted",
        "completed",
        "rejected"
      ),
      allowNull: false,
      defaultValue: "pending",
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "task_assigns",
    timestamps: false,
  }
);

Task.hasMany(TaskAssign, { foreignKey: "task_id" });
TaskAssign.belongsTo(Task, { foreignKey: "task_id" });

// User ↔ TaskAssign
User.hasMany(TaskAssign, { foreignKey: "user_id" });
TaskAssign.belongsTo(User, { foreignKey: "user_id" });

export default TaskAssign;