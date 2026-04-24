import express from 'express';
import { userAuth } from "../middleware/userAuth.middleware.js";
import { getOrganizerOverview, getParticipantOverview } from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/organizer", userAuth, getOrganizerOverview);
router.get("/participant", userAuth, getParticipantOverview);

export default router;
