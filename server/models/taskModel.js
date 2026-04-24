import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Event from "./eventModel.js";

const Task = sequelize.define(
  "tasks",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    event_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM("pending", "accepted", "completed", "rejected"), // organizer-level status
      allowNull: false,
      defaultValue: "pending",
    },
    deadline: {
      type: DataTypes.STRING,
      allowNull: false,
    }
  },
  {
    tableName: "tasks",
    timestamps: false,
  }
);


Event.hasMany(Task, { foreignKey: "event_id" });
Task.belongsTo(Event, { foreignKey: "event_id" });

export default Task;