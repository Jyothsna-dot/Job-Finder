# 🧭 Job Finder — Full Stack Project (React + FastAPI)

A simple and elegant **Job Finder application** built using a modern full-stack setup:
- ⚛️ **React + Vite** — for a fast and clean frontend  
- 🚀 **FastAPI** — for a high-performance backend  
- 🔗 REST APIs to fetch job listings  
- 🎨 Minimal UI with clean job cards  

This project showcases my skills in **frontend development, backend API design, full-stack integration, and clean code architecture**.

---

## ✨ Features

✅ Fetch job listings from FastAPI backend  
✅ Display job cards with title, company & location  
✅ Clean React component structure  
✅ API communication using Axios  
✅ Modern and responsive UI  
✅ Easy to deploy & beginner-friendly architecture  

---

## 🛠️ Tech Stack

**Frontend:**  
- React  
- Vite  
- Axios  
- CSS  
- JavaScript  

**Backend:**  
- Python  
- FastAPI  
- Uvicorn  
- Pydantic  

**Tools:**  
- Git & GitHub  
- VS Code  
- Render / Vercel (for deployment)  

---

## 📁 Project Structure

job-finder/
│
├── backend/
│ ├── main.py
│ ├── requirements.txt
│
├── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ ├── components/JobCard.jsx
│ │ └── pages/Home.jsx
│ ├── package.json
│ ├── vite.config.js
│
└── README.md


---

## 🚀 How to Run the Project Locally

### 1️⃣ Backend Setup (FastAPI)

```bash
cd backend
py -m venv venv
venv\Scripts\activate    # On Windows
pip install -r requirements.txt
py -m uvicorn main:app --reload

Backend runs at:
👉 http://127.0.0.1:8000/jobs

<img width="1909" height="589" alt="Screenshot 2025-11-15 193911" src="https://github.com/user-attachments/assets/247c4a39-d0c4-436e-b4a7-1be662e3182b" />
<img width="1896" height="1022" alt="Screenshot 2025-11-15 193811" src="https://github.com/user-attachments/assets/bffffadd-a509-4b0e-be89-0d7c9ecf716f" />

2️⃣ Frontend Setup (React + Vite)
cd frontend
npm install
npm run dev


Frontend runs at:
👉 http://localhost:5173

<img width="1909" height="589" alt="image" src="https://github.com/user-attachments/assets/f58bad23-e999-4447-8fd8-b95f60e8444a" />


