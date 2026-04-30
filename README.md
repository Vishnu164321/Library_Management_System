# Lumina Library Management System

A full-stack, modern Library Management System built with the MERN stack (MongoDB, Express.js, React.js, Node.js) and styled with Tailwind CSS v4.

This project was built with a specific focus on demonstrating Data Structures and Algorithms in a real-world application by implementing a **custom Binary Search algorithm** for searching the library's catalog.

## ✨ Features

### 👥 Role-Based Authentication
- Secure JWT-based authentication system.
- **Admin Role:** Full access to manage the library catalog (Add, View, Delete books).
- **User Role:** Can browse available books and issue/return them.

### 📚 Book Management & Transactions
- **Catalog Management:** Admins can easily add new books with details (Title, Author, ISBN, Category).
- **Issue/Return System:** Users can issue available books. The system automatically calculates a 14-day due date and tracks the transaction status.
- **Dynamic Book Covers:** Automatically fetches high-quality book covers using the Open Library Covers API.

### 🔍 Custom Binary Search Implementation
Instead of relying on standard database text search, this application features a true custom-built Binary Search algorithm:
- When searching, the backend fetches all books and sorts them alphabetically by title.
- It then executes a classic `O(log n)` Binary Search to find the exact match.
- **Educational UI:** The frontend features a dedicated search page that displays a real-time, step-by-step terminal log of the algorithm's execution, visualizing how the search space is halved until the book is found.

### 🎨 Modern UI/UX
- Built with the latest **Tailwind CSS v4**.
- Features a premium "glassmorphism" aesthetic with a sleek dark mode.
- Fully responsive design for both desktop and mobile devices.

## 🛠️ Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- React Router DOM
- Axios
- Lucide React (Icons)

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Tokens (JWT) & bcryptjs for security

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your machine.
- MongoDB running locally or a MongoDB Atlas URI.

### 1. Backend Setup
Navigate to the backend directory:
```bash
cd backend
```
Install dependencies:
```bash
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/library_management
JWT_SECRET=your_super_secret_key
```
Seed the database with sample books and demo users:
```bash
node seed.js
```
Start the backend server:
```bash
npm start
```

### 2. Frontend Setup
Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```
Install dependencies:
```bash
npm install
```
Start the Vite development server:
```bash
npm run dev
```

### 3. Usage
Access the application at `http://localhost:5175`.

**Demo Accounts:**
- **Admin:** `admin@example.com` / `admin123`
- **User:** `user@example.com` / `user123`
