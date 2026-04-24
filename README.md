# Roommate - Event & Task Management Platform

A full-stack web application designed for comprehensive event and task management. It allows users to register as either **Organizers** or **Participants**, offering tailored dashboards and functionalities for each role.

## 🚀 Features

### General
- **Secure Authentication**: OTP-based email verification (via Nodemailer) and JWT-based session management.
- **Real-time Chat**: Integrated live chat within events using Socket.io.
- **Responsive Design**: Built with modern UI patterns using Tailwind CSS v4.

### For Organizers
- **Event Management**: Easily create, update, and oversee events.
- **Task Delegation**: Assign specific tasks to participants within an event.
- **Participant Management**: Review join requests and manage accepted participants.
- **Real-Time Communication**: Broadcast updates and chat with event members.

### For Participants
- **Explore Events**: Browse and request to join available events.
- **Task Tracking**: View and manage assigned tasks.
- **Event Interaction**: Participate in event-specific real-time group chats.

## 🛠️ Tech Stack

**Frontend**
- React 19 (via Vite)
- Tailwind CSS v4
- React Router DOM
- Socket.io Client
- Lucide React (Icons)

**Backend**
- Node.js & Express
- Sequelize ORM (MySQL Database)
- Socket.io (Real-time WebSockets)
- JsonWebToken (JWT) & Cookie Parser
- Nodemailer (Email/OTP services)
- Multer (File Uploads)

## 📂 Project Structure

```text
.
├── client/          # React frontend (Vite)
│   ├── src/         # Components, Pages, Context, Hooks
│   ├── public/      # Static assets
│   └── package.json
└── server/          # Node.js/Express backend
    ├── config/      # Database configuration
    ├── controllers/ # API logic & business handlers
    ├── middleware/  # Authentication & route protection
    ├── models/      # Sequelize database models
    ├── routes/      # Express API routes
    ├── uploads/     # Local storage for Multer uploads
    └── package.json
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- MySQL Server

### 1. Clone the Repository
```bash
git clone https://github.com/Faizanmansuri07/Roommate.git
cd Roommate
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory and configure your environment variables:
```env
DB_NAME=roommate
DB_USER=root
DB_PASS=your_db_password
DB_HOST=localhost
DB_DIALECT=mysql

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
JWT_SECRET=your_jwt_secret_key
```
Start the backend server:
```bash
node Server.js
```

### 3. Frontend Setup
Open a new terminal window and navigate to the client folder:
```bash
cd client
npm install
npm run dev
```
The frontend should now be running on `http://localhost:5173` and the backend on `http://localhost:5000`.
