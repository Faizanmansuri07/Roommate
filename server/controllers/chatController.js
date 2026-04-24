import Message from "../models/messageModel.js";
import User from "../models/userModel.js";

// Fetch chat history for an event
export async function getEventMessages(req, res) {
  const { eventId } = req.params;
  try {
    const messages = await Message.findAll({
      where: { event_id: eventId },
      include: [{ model: User, as: "sender", attributes: ["id", "name", "role"] }],
      order: [["created_at", "ASC"]],
    });
    return res.status(200).json({ success: true, messages });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Upload a file and save message
export async function uploadFileMessage(req, res) {
  const { eventId, message } = req.body;
  const user = req.user;
  const file = req.file;

  try {
    if (!file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const fileUrl = `/uploads/${file.filename}`;
    // Basic type check
    const fileType = file.mimetype.startsWith('image/') ? 'image' : 'document';

    const newMessage = await Message.create({
      event_id: eventId,
      sender_id: user.id,
      message: message || "",
      file_url: fileUrl,
      file_type: fileType,
    });

    // Fetch the message again to include sender info for socket emission
    const savedMessage = await Message.findOne({
      where: { id: newMessage.id },
      include: [{ model: User, as: "sender", attributes: ["id", "name", "role"] }]
    });

    return res.status(200).json({ success: true, message: savedMessage });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Send standard text message
export async function sendTextMessage(req, res) {
  const { eventId, message } = req.body;
  const user = req.user;

  try {
    const newMessage = await Message.create({
      event_id: eventId,
      sender_id: user.id,
      message: message,
    });

    const savedMessage = await Message.findOne({
      where: { id: newMessage.id },
      include: [{ model: User, as: "sender", attributes: ["id", "name", "role"] }]
    });

    return res.status(200).json({ success: true, message: savedMessage });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}
