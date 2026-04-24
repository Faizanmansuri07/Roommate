import Event from "../models/eventModel.js";
import EventParticipant from "../models/PartcipentModel.js";
import Task from "../models/taskModel.js";
import TaskAssign from "../models/taskAssignModel.js";
import { Op } from "sequelize";

export async function getOrganizerOverview(req, res) {
  const user = req.user;

  try {
    const events = await Event.findAll({ where: { creator_id: user.id, isDeleted: false } });
    const eventIds = events.map(e => e.id);

    let pendingRequests = 0;
    let approvedParticipants = 0;
    let activeTasks = 0;
    let completedTasks = 0;

    if (eventIds.length > 0) {
      pendingRequests = await EventParticipant.count({
        where: { event_id: { [Op.in]: eventIds }, status: 'pending' }
      });

      approvedParticipants = await EventParticipant.count({
        where: { event_id: { [Op.in]: eventIds }, status: 'approved' }
      });

      const tasks = await Task.findAll({ 
        where: { event_id: { [Op.in]: eventIds } },
        include: [{ model: TaskAssign, attributes: ["status"] }]
      });

      tasks.forEach(task => {
        const statuses = task.TaskAssigns.map(t => t.status);
        if (statuses.length > 0) {
          if (statuses.every(s => s === "completed")) {
            completedTasks++;
          } else if (statuses.includes("accepted") || statuses.includes("completed")) {
            activeTasks++;
          }
        }
      });
    }

    // Graph Data
    const graphData = [];
    for (const event of events) {
      const participants = await EventParticipant.count({
        where: { event_id: event.id, status: 'approved' }
      });
      graphData.push({
        name: event.name,
        participants: participants,
        limit: event.participant_limit || 0
      });
    }

    return res.status(200).json({
      stats: {
        totalParticipants: approvedParticipants,
        pendingRequests,
        activeTasks,
        completedTasks,
      },
      graphData
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function getParticipantOverview(req, res) {
  const user = req.user;

  try {
    const tasksAssigned = await TaskAssign.count({ where: { user_id: user.id } });
    const tasksCompleted = await TaskAssign.count({ where: { user_id: user.id, status: 'completed' } });
    const pendingTasks = await TaskAssign.count({ where: { user_id: user.id, status: 'pending' } });
    const activeTasks = await TaskAssign.count({ where: { user_id: user.id, status: 'accepted' } }); // In progress

    return res.status(200).json({
      stats: {
        tasksAssigned,
        tasksCompleted,
        pendingTasks,
        activeTasks
      }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}
