**Job Portal App**

A MERN-stack web application where intern/part-time/full-time job applicants can register and apply with a access for admins.

# Features

- User authentication with JWT (register & login)

- Role-based access: Admin vs. User

- Intern/Volunteer application form

- Admin dashboard to view all applicants

- Success modal and confirmation flows

# Tech Stack

- Frontend: React (Vite) + Tailwind CSS

- Backend: Node.js + Express

- Database: MongoDB Atlas

- Authentication: JSON Web Tokens (JWT)

# Prerequisites

- Node.js v16 or higher

- npm or yarn

- MongoDB Atlas account (or local MongoDB)

# Getting Started

- Clone the repository

- git clone 
- cd intern-app

# Install dependencies

- cd server
- npm install
- cd ../client
- npm install

# Configure environment variables

- Create a .env file in the server/ folder with:

MONGODB_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
JWT_EXPIRATION=1h
PORT=5001

# Run in development

# In one terminal:
cd server && npm run dev
# In another:
cd client && npm run dev

# Open the app

- Frontend: http://localhost:5173

- Backend API: http://localhost:5001

# Project Structure

intern-app/
├── server/               # Express backend
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API route handlers
│   ├── middleware/       # Auth middleware
│   ├── server.js         # Main server entry
│   ├── package.json
│   └── .env              # Environment variables
│
├── client/               # React + Vite frontend
│   ├── src/               # React source files
│   ├── public/            # Static assets
│   ├── tailwind.config.cjs
│   ├── vite.config.js
│   └── package.json
└── .gitignore            # Git ignore patterns

**Available Scripts**

# Server

npm run dev — start Express with nodemon

npm start — run in production

# Client

npm run dev — start Vite dev server

npm run build — build for production
