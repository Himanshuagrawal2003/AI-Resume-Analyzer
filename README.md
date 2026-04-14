# 🤖 AI Resume Analyzer (ATS Checker)

> 🚀 Improve your resume’s ATS score using AI-powered analysis and get shortlisted faster

A full-stack AI-powered web application that analyzes resumes and evaluates their compatibility with Applicant Tracking Systems (ATS).

Built using the MERN stack and integrated with LLM (Llama 3 via Groq), this project helps users improve their resumes by providing actionable insights and increasing their chances of getting shortlisted.

---

## 🚀 Key Features

* 📄 Upload PDF resumes and extract content automatically
* 🧠 AI-based ATS score generation (0–100)
* 🔍 Detects key technical skills from resume
* ⚠️ Identifies missing skills and improvement areas
* 📝 Provides structured feedback for resume improvement
* ⚡ Fast AI responses using Groq (Llama 3)

---

## 🛠️ Tech Stack

**Frontend**

* React.js (Vite)
* Tailwind CSS
* Framer Motion

**Backend**

* Node.js
* Express.js
* MongoDB

**AI & Tools**

* Llama 3 (via Groq API)
* pdf-parse
* Multer (file upload)

---

## 🏗️ How It Works

1. User uploads a resume (PDF)

2. Backend extracts text using pdf-parse

3. AI model analyzes the resume

4. System returns:

   * ATS Score
   * Detected Skills
   * Missing Skills
   * Improvement Suggestions

5. Results displayed in an interactive dashboard

---

## 📸 Screenshots

<p align="center">
  <table>
    <tr>
      <td align="center">
        <img src="https://i.ibb.co/fd0HqZWL/home.png" width="400"/><br/>
        <b>🏠 Home Page</b>
      </td>
      <td align="center">
        <img src="https://i.ibb.co/tPNsSnkZ/dashboard.png" width="400"/><br/>
        <b>📊 ATS Dashboard</b>
      </td>
    </tr>
  </table>
</p>

---

## 📁 Project Structure

```text
AI-Resume-Analyzer/
│
├── ⚙️ backend/              # Express server, APIs, AI logic
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── 🎨 frontend/             # React (Vite) application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   └── index.html
│
└── 📄 README.md
```

---

## ⚙️ Run Locally

```bash
# Clone repo
git clone https://github.com/Himanshuagrawal2003/AI-Resume-Analyzer.git

# Install dependencies
cd ai-resume-analyzer/backend && npm install
cd ../frontend && npm install
```

Create `.env` in backend:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai_resume_analyzer
GROQ_API_KEY=your_api_key
```

Run servers:

```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm run dev
```

---

## 💡 Why This Project?

* 💼 Solves a real-world recruitment problem
* 🤖 Demonstrates LLM + full-stack integration
* ⚡ Focus on performance and user experience
* 🧩 Built as a production-like application

---

## 👨‍💻 Developer

**Himanshu Agrawal**
B.Tech CSE Student

* 🔗 GitHub: https://github.com/Himanshuagrawal2003
* 📧 Email: [himanshuagrawal7766@gmail.com](mailto:himanshuagrawal7766@gmail.com)

---

<p align="center">
⭐ If you found this project useful, consider giving it a star!
</p>
