import TaskAssign from "../models/taskAssignModel.js";
import Task from "../models/taskModel.js";
import User from "../models/userModel.js";
import Event from "../models/eventModel.js";
import { where } from "sequelize";

async function taskAssign(req,res) {
    try {
        const {formData} = req.body;
        console.log(formData);
        

        const task = await Task.create({
            name : formData.name,
            description : formData.discription,
            event_id : formData.eventId,
            deadline : formData.date
        })

        await TaskAssign.bulkCreate(
            formData.assignedTo.map((userId) => ({
                task_id : task.id,
                user_id : userId
            }))
        )

        return res.status(200).json({success : true, message : "Task Assign successfully", task})
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}


async function getAllTasks(req, res) {
  const user = req.user;

  try {
    const tasks = await Task.findAll({
      attributes: ["id", "name", "description", "deadline"],
      include: [
        {
          model: Event,
          attributes: [],
          where: {
            creator_id: user.id,
          },
          required: true,
        },
        {
          model: TaskAssign,
          attributes: ["status"],
          include: [
            {
              model: User,
              attributes: ["name"],
            },
          ],
        },
      ],
    });

    const result = tasks.map(task => {
      const statuses = task.TaskAssigns.map(t => t.status);

      let status = "pending";

      if (statuses.every(s => s === "rejected")) {
        status = "rejected";
      } else if (statuses.every(s => s === "completed")) {
        status = "completed";
      } else if (statuses.includes("accepted") || statuses.includes("completed")) {
        status = "in_progress";
      }

  return {
    id: task.id,
    name: task.name,
    description: task.description,
    deadline: task.deadline,

    status, // overall status

    assignedUsers: task.TaskAssigns.map(ta => ({
      name: ta.User.name,
      status: ta.status,
    })),
  };
    });

    return res.status(200).json({ tasks: result });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getUserTasks(req, res) {
  const user = req.user;
  console.log(user);
  

  try {
   const tasks = await TaskAssign.findAll({
  where: {
    user_id: user.id, // 👈 current user
  },
  attributes: ["id", "status"], // current user's status
  include: [
    {
      model: Task,
      attributes: ["id", "name", "description", "deadline"],
      required: true,
      include: [
        {
          model: TaskAssign,
          attributes: ["status"],
          include: [
            {
              model: User,
              attributes: ["id", "name"],
            },
          ],
        },
      ],
    },
  ],
});


    return res.status(200).json(tasks);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error fetching user tasks",
      error: error.message,
    });
  }
}


async function updateTaskStatus(req, res) {
  const { id } = req.params; // TaskAssign ID
  const { status, description } = req.body;
  const user = req.user;

  try {
    const taskAssign = await TaskAssign.findOne({
      where: { id, user_id: user.id }
    });

    if (!taskAssign) {
      return res.status(404).json({ message: "Task assignment not found" });
    }

    taskAssign.status = status;
    if (description !== undefined) {
      taskAssign.description = description;
    }
    await taskAssign.save();

    return res.status(200).json({ success: true, message: "Task status updated successfully", taskAssign });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export const taskFunction = {
    taskAssign,
    getAllTasks,
    getUserTasks,
    updateTaskStatus
};