# PrimeTradeAI - Full-Stack AI Protocol Management

PrimeTradeAI is a production-grade MERN (MongoDB, Express, React, Node.js) application featuring a premium "Stock.ai"(Figma Template) inspired aesthetic, robust security, and high-performance task management capabilities.

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js**: v18+ recommended
- **MongoDB**: A running instance (local or Atlas)

### 2. Environment Setup
Create a `.env` file in the `./server` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Installation & Run
From the root directory, run:
```powershell
# Install root dependencies
npm install

# Build and run both Client & Server concurrently
npm run dev
```
The application will automatically open at `http://localhost:5173`.

---

## 🛠️ Implementation Overview

### ✅ Frontend (React.js + TailwindCSS)
- **High-End UI**: Custom "Stock.ai" inspired aesthetic with indigo/purple gradients, ultra-rounded corners (`rounded-[2rem]`), and premium glassmorphism.
- **Dynamic UX**: Responsive design with liquid transitions and animated theme switching.
- **State Management**: Context API for Auth, Search, Language, and Theme persistence.
- **Protected Routes**: Secure navigation using an `Outlet`-based protection middleware.

### ✅ Backend (Node.js/Express)
- **Modular Architecture**: Layered separation of Concerns (Controllers -> Services -> Models).
- **JWT Authentication**: Fully state-less authentication flow using `jsonwebtoken` and custom `protect` middleware.
- **Security Protocols**:
    - **Password Hashing**: `bcryptjs` salt-and-hash automation on the User model.
    - **Mongo Sanitize**: Custom safe-version middleware to prevent NoSQL Injection (Express 5 compatible).
    - **Error Handling**: Centralized `errorMiddleware` with `ErrorResponse` wrappers.
- **Validation**: Strict schema validation using **Joi** for all CRUD and Auth operations.

### ✅ Features & Scalability
- **Dashboard**: Real-time stats counting "Active Projects" (in-progress tasks) and "Total Protocols."
- **Full CRUD**: Initialization, Matrix Updates, and Protocol Termination for task entities.
- **Search & Filter**: Real-time matrix filtering by search query and protocol status.
- **Localization**: Extensible Language Context for global translation support.

---

## 📁 Project Structure
- `/client`: React frontend powered by Vite for instant HMR.
- `/server`: Express backend with robust logging (Winston + Morgan).
- `/server/logs`: Persistent application logging system.

Developed with a focus on **Security, Aesthetics, and Scalability**.
