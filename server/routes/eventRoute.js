import express from 'express';
import { userAuth } from '../middleware/userAuth.middleware.js';
import { eventsFunction } from '../controllers/eventController.js';

const router = express.Router();

router.post("/create", userAuth,eventsFunction.createEvent)
router.get("/getAll", userAuth, eventsFunction.getAllEvents)
router.delete("/delete/:id", eventsFunction.deleteEvent)
router.post("/getAllEvents", eventsFunction.getParticipantEvent)
router.post("/request", eventsFunction.eventRequest)
router.post("/showRequest", userAuth,eventsFunction.showRequest)
router.post("/outcome", eventsFunction.outcomeOfRequest)
router.post("/getParticipants", userAuth, eventsFunction.getParticipants)
router.post("/specificParticipants", eventsFunction.getSpecificParticipant)
export default router;