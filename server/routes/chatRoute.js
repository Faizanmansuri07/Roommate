import express from 'express';
import { userAuth } from "../middleware/userAuth.middleware.js";
import { getEventMessages, uploadFileMessage, sendTextMessage } from "../controllers/chatController.js";
import multer from "multer";
import path from "path";

const router = express.Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Ensure this directory exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); 
  }
});

const upload = multer({ storage: storage });

router.get("/:eventId", userAuth, getEventMessages);
router.post("/send", userAuth, sendTextMessage);
router.post("/upload", userAuth, upload.single("file"), uploadFileMessage);

export default router;
