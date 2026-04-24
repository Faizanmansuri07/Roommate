import express from 'express';
import { userAuth } from '../middleware/userAuth.middleware.js';
import { user } from '../controllers/userController.js';

const router = express.Router();

router.post("/getUser", userAuth, user.getUser)
router.post("/logout", user.logoutUser)

export default router;