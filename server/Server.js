import 'dotenv/config';
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import otpRoutes from "./routes/otpRoutes.js"
import cors from "cors"
import { connectDB } from './config/db.js';
import eventRouter from './routes/eventRoute.js';
import userRoute from "./routes/userRoute.js"
import taskRouter from "./routes/taskRoute.js"
import dashboardRouter from "./routes/dashboardRoute.js"
import chatRouter from "./routes/chatRoute.js"
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

// Resolving __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import "./models/eventModel.js"
import "./models/userModel.js"
import './models/PartcipentModel.js'
import "./models/taskModel.js"
import "./models/taskAssignModel.js"
import "./models/messageModel.js" // Import Message Model

await connectDB()

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  }
});

app.use(cookieParser())
app.use(
  cors({
    origin: "http://localhost:5173", // EXACT frontend origin
    credentials: true,               // MUST be true
  })
);

// Middleware
app.use(express.json());

// Serve uploads statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/otp', otpRoutes);
app.use("/api/user", userRoute)
app.use("/event", eventRouter)
app.use("/task", taskRouter)
app.use("/dashboard", dashboardRouter)
app.use("/chat", chatRouter)

// Socket.io Logic
io.on("connection", (socket) => {
  console.log("User connected to socket:", socket.id);

  socket.on("join_event", (eventId) => {
    socket.join(`event_${eventId}`);
    console.log(`User ${socket.id} joined event ${eventId}`);
  });

  socket.on("send_message", (data) => {
    // Broadcast message to everyone in the room (event)
    io.to(`event_${data.eventId}`).emit("receive_message", data.message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});