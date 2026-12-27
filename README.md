# GapShap

GapShap is a full-stack developer community social app built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Authentication**: Sign up, log in, log out, and session persistence with HTTP-only JWT cookies.
- **Posts & Code Snippets**: Create posts with Markdown content, syntax-highlighted code snippets, tags, and images (uploaded via Cloudinary).
- **Polls**: Create time-bound polls (2–6 options) and vote once per poll.
- **Interactions**: Like/unlike posts, comment on posts, follow/unfollow users, and follow tags.
- **Feeds & Discovery**: Switch between Latest and Following feeds, view user profiles (posts & liked posts), and see trending tags and suggested users.
- **Notifications**: Real-time unread count badge, notification feed (likes and follows), and bulk delete.

## Tech Stack

- **Backend**: Node.js, Express 4, MongoDB (Mongoose 8), JWT, bcryptjs, Cloudinary, cookie-parser, dotenv
- **Frontend**: React 18, Vite 5, React Router 6, TanStack React Query 5, Tailwind CSS 3, DaisyUI 4, react-hot-toast, react-markdown, react-syntax-highlighter

## Project Structure

```text
Gapshap/
├── backend/
│   ├── controllers/     # Route handlers (auth, users, posts, notifications)
│   ├── db/              # MongoDB connection
│   ├── lib/utils/       # JWT token & cookie helper
│   ├── middleware/      # protectRoute auth middleware
│   ├── models/          # Mongoose schemas (User, Post, Notification)
│   ├── routes/          # Express routers
│   └── server.js        # Entry point (serves API + built frontend in production)
├── frontend/
│   ├── src/             # React application source
│   ├── vite.config.js   # Dev proxy (/api -> http://localhost:5000)
│   └── package.json     # Frontend dependencies & scripts
├── .env                 # Environment variables (not committed)
└── package.json         # Backend dependencies & scripts
```

## Prerequisites

- **Node.js** 18+ (tested on Node 22) and **npm**
- A **MongoDB** database (local or MongoDB Atlas)
- A **Cloudinary** account (for image uploads)

## Environment Variables

Create a `.env` file in the project root (`e:\Gapshap\.env`) with:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_string
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

> **Note:** In `development` mode, auth cookies are set with `secure: false` so they work over `http://localhost`. Use `NODE_ENV=production` only behind HTTPS.

## Running End-to-End (Development)

### 1. Install Dependencies

```bash
# Root (backend) dependencies
npm install

# Frontend dependencies
npm --prefix frontend install
```

### 2. Start the Backend Server

From the project root:

```bash
npm run dev
```

This runs `nodemon backend/server.js` on `http://localhost:5000` (or the `PORT` in `.env`) and connects to MongoDB.

### 3. Start the Frontend Dev Server

Open a second terminal and run:

```bash
npm --prefix frontend run dev
```

Vite starts at `http://localhost:5173` and proxies all `/api` requests to `http://localhost:5000`.

### 4. Verify

- Open `http://localhost:5173` in your browser.
- Sign up for an account, create a post or poll, like/comment, and check notifications.

## Running in Production

Build the frontend and start the Express server (which serves `frontend/dist` when `NODE_ENV=production`):

```bash
# Build frontend
npm --prefix frontend run build

# Start backend in production mode
# PowerShell:
$env:NODE_ENV="production"; npm start
# Bash / macOS / Linux:
NODE_ENV=production npm start
```

The app will be available on `http://localhost:5000` (or your configured `PORT`).

## Available Scripts

### Root (`package.json`)
| Script | Description |
| --- | --- |
| `npm run dev` | Start backend with `nodemon` |
| `npm start` | Start backend with `node` |

### Frontend (`frontend/package.json`)
| Script | Description |
| --- | --- |
| `npm --prefix frontend run dev` | Start Vite dev server with HMR |
| `npm --prefix frontend run build` | Build production bundle into `frontend/dist` |
| `npm --prefix frontend run preview` | Preview the production build locally |
| `npm --prefix frontend run lint` | Run ESLint across the frontend |



```bash
Thanks 😊❤️