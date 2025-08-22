# 💬 Full Stack Real-Time Chat Application

A real-time chat application built with the **MERN stack (MongoDB, Express, React, Node.js)** and **Socket.IO** for instant messaging between users.  
Messages are delivered instantly without page reloads, providing a smooth real-time communication experience.

---

## 📖 Overview

This chat app allows users to:
- Register & login securely
- Chat with other users in real time
- Instantly receive messages without refreshing
- Maintain persistent conversations with MongoDB
- Experience a responsive and modern UI

Real-time communication is powered by **Socket.IO**, enabling bi-directional data exchange between client and server.

---

## 🛠️ Tech Stack

**Frontend:** React.js, Tailwind CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB, Mongoose  
**Real-time Messaging:** Socket.IO  
**Authentication:** JWT (JSON Web Tokens) / Clerk *(update if using Clerk)*  
**Hosting:** Vercel (Frontend), Render/Other (Backend)

---

## ✨ Features

- 🔐 User Authentication (Sign up & Login)
- 💬 Real-time messaging with **Socket.IO**
- 📜 Chat history stored in **MongoDB**
- 📱 Responsive UI for mobile and desktop
- 🟢 Online/offline status of users *(optional enhancement)*

---

## 🚀 Installation & Setup

1. **Clone the repository**
```bash
git clone https://github.com/SanchitMangle/Chat-App.git
cd Chat-App
Install dependencies

bash
Copy
Edit
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
Setup environment variables

Create a .env file inside backend:

ini
Copy
Edit
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
For frontend, create .env:

ini
Copy
Edit
VITE_BACKEND_URL=http://localhost:5000
Run the application

bash
Copy
Edit
# Start backend
cd backend
npm run dev

# Start frontend
cd ../frontend
npm run dev
🌐 Live Demo
🔗 Live Site: https://chat-app-weld-six-85.vercel.app/
📂 GitHub Repo: https://github.com/SanchitMangle/Chat-App

