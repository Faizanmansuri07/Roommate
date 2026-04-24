import express from "express"
import { taskFunction } from "../controllers/taskController.js";
import {userAuth} from "../middleware/userAuth.middleware.js"

const router = express.Router();

router.post("/assign", taskFunction.taskAssign)
router.post("/getAllTasks", userAuth, taskFunction.getAllTasks)
router.get("/my-tasks", userAuth, taskFunction.getUserTasks);
router.put("/update-status/:id", userAuth, taskFunction.updateTaskStatus);

export default router