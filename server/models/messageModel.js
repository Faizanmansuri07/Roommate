import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Event from "./eventModel.js";
import User from "./userModel.js";

const Message = sequelize.define(
  "Message",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    event_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Event, key: "id" },
    },
    sender_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: User, key: "id" },
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: true, 
    },
    file_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    file_type: {
      type: DataTypes.STRING,
      allowNull: true, 
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "messages",
    timestamps: false,
    underscored: true,
  }
);

// Associations
Message.belongsTo(Event, { foreignKey: "event_id", as: "event" });
Message.belongsTo(User, { foreignKey: "sender_id", as: "sender" });

Event.hasMany(Message, { foreignKey: "event_id", as: "messages" });
User.hasMany(Message, { foreignKey: "sender_id", as: "messages" });

export default Message;
