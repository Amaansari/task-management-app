# 📋 Task Management App (MERN)

A full-stack **Task Management Web App** built using the MERN stack.  
Users can register, log in, and manage their personal tasks with authentication.  

---

## 🚀 Tech Stack
- **Frontend:** React (Vite) · TailwindCSS · React Router · React Query  
- **Backend:** Node.js · Express.js · MongoDB · JWT · Bcrypt  
- **Database:** MongoDB Atlas  
- **Deployment:** Vercel (frontend) · Render (backend)  

---

## 📂 Project Structure
```
task-management-app/
 ├── client/   # React frontend
 ├── server/   # Express backend
 └── README.md # project documentation
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository
```bash
git clone https://github.com/amaansari/task-management-app.git
cd task-management-app
```

### 2. Setup Backend (server)
```bash
cd server
npm install
node server.js
```

Create a `.env` file inside `/server` with the following:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

---

### 3. Setup Frontend (client)
```bash
cd ../client
npm install
npm run dev
```

Create a `.env` file inside `/client` with:
```
VITE_API_URL=http://localhost:5000
```
(Change this to your deployed backend URL after deployment.)

---

## 🌐 Deployment

- **Frontend (Vercel):** [Live Demo](https://task-management-app-amber-pi.vercel.app/)  
- **Backend (Render):** [API Link](https://task-management-app-7209.onrender.com)  

**Deployment Setup:**  
- Frontend deployed from `/client` folder.  
- Backend deployed from `/server` folder.  

---

## ✨ Features
- 🔐 Authentication (Register + Login with JWT)  
- 🔒 Secure password storage (bcrypt)  
- ✅ CRUD operations for tasks  
- 🔍 Search & Filter (by title)  
- 📄 Pagination support  
- 🎨 Responsive UI with TailwindCSS  
- ⚡ Optimistic updates with React Query (bonus)  

---

## 👨‍💻 Author
Developed by **Amaan Ansari**  
GitHub: [@amaanansari](https://github.com/amaansari)  
