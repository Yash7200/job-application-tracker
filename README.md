# 🚀 Job Application Tracker - Frontend
A full-stack, production-ready web application designed for job seekers to track, manage, and analyze their job application pipeline.

## 📝 Candidate Notes / Clarifications

* The assignment specified JavaScript, but I requested and received the interviewer's permission to use **TypeScript** instead.
* I also requested and received permission to use **Redux Toolkit** for state management, since it's built on top of `useReducer` internally.
* I asked the interviewer whether the delete operation should be a **soft delete** or a **hard delete**. He confirmed it was up to my discretion as the candidate, so I chose **soft delete** accordingly.

## 📋 Project Overview

This application provides a centralized dashboard for tracking job applications. It features secure authentication, real-time analytics for pipeline status, and full CRUD operations for managing job applications.


## 🛠️ Tech Stack

* **Frontend:** React 19 (Vite), TypeScript, Tailwind CSS v4, ShadCN UI, Redux Toolkit, React Router v7, Axios, Formik.
* **Backend:** Node.js, Express.js, MongoDB, Mongoose, Zod (Validation), JSON Web Tokens (Auth), Bcrypt.

## ✨ Features

* **Dashboard Analytics:** Real-time metrics panel showing application counts, pipeline stages, and overall response rate.
* **Inline Status Editor:** Instantly update application statuses (Applied, Screening, Interview, Offer, Closed) directly from the list view.
* **Smart Follow-ups:** Automatically highlights rows visually when an application is due for a follow-up.
* **Advanced Filtering:** Debounced search by company/role and pipeline status filtering.
* **Strict Validation:** Frontend validation mirrors backend Zod schemas flawlessly, preventing unnecessary API calls.

## 🛠 Prerequisites

Ensure you have the following installed before starting:

1. **Node.js:** Version 18.x or higher.
2. **Package Manager:** `pnpm`
3. **Database:** MongoDB (Local installation or MongoDB Atlas URI).

## ⚙️ Backend Setup (Server)

1. Navigate to the server directory:
   \`\`\`bash
   cd server
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   pnpm install
   \`\`\`
3. Create a `.env` file and add these variables:
   * `PORT`: The port the server runs on (e.g., `3000`).
   * `MONGODB_URI`: Your MongoDB connection string.
   * `JWT_SECRET`: A secure, long string used for token signing.
   * `FRONTEND_URL`: URL for CORS allow-listing (e.g., `http://localhost:5173`).
   * **Note:** According to best practices we're supposed to set `FRONTEND_URL` from env but it was a demo project as well as I am going to host it so to save time I've set origin to "`*`" in CORS.
4. Start the server:
   \`\`\`bash
   pnpm run dev
   \`\`\`

## 💻 Frontend Setup (Client)

1. Navigate to the client directory:
   \`\`\`bash
   cd client
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   pnpm install
   \`\`\`
3. Create a `.env` file and add these variables:
   * `VITE_API_BASE_URL`: The full URL to your backend API (e.g., `http://localhost:3000/api`).
4. Start the development server:
   \`\`\`bash
   pnpm run dev
   \`\`\`
