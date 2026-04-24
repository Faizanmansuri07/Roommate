import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Event from "./eventModel.js";
import User from "./userModel.js";

const EventParticipant = sequelize.define(
  "EventParticipant",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    event_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Event,
        key: "id",
      },
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },

    status: {
      type: DataTypes.ENUM("pending", "approved", "rejected"),
      allowNull: false,
      defaultValue: "pending", // ✅ important
    },

    joined_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "event_participants",
    timestamps: false,
    underscored: true,
  }
);

// ✅ Many-to-Many (keep this)
User.belongsToMany(Event, {
  through: EventParticipant,
  foreignKey: "user_id",
  as: "events",
});

Event.belongsToMany(User, {
  through: EventParticipant,
  foreignKey: "event_id",
  as: "participants",
});

// ✅ ADD THIS (this was missing — fixes your error)
Event.hasMany(EventParticipant, {
  foreignKey: "event_id",
  as: "eventParticipants",
});

EventParticipant.belongsTo(Event, {
  foreignKey: "event_id",
});

// ✅ OPTIONAL but good
User.hasMany(EventParticipant, {
  foreignKey: "user_id",
});

EventParticipant.belongsTo(User, {
  foreignKey: "user_id",
});

export default EventParticipant;