<h1 align="center">🤖 AI Resume Analyzer & Job Matcher</h1>

<p align="center">
  An intelligent <b>AI-powered Resume Analyzer</b> that helps job seekers improve their resumes and discover suitable job roles.<br/>
  Built with the <b>MERN Stack</b> and a clean <b>React + Tailwind CSS</b> interface.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/MERN-Fullstack-blue?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/AI-Resume%20Analysis-purple?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/TailwindCSS-Responsive-blueviolet?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge"/>
</p>

---

## 📌 Overview

**AI Resume Analyzer** is a smart web application that evaluates resumes using **NLP techniques** and provides actionable insights such as:

* ATS compatibility score
* Skill extraction
* Skill gap detection
* Job recommendations based on resume skills

The platform helps **students and job seekers optimize their resumes and align them with industry job requirements.**

---

## 🚀 Key Features

### 📄 Resume Upload & Parsing

* Upload resumes in **PDF format**
* Extracts text using **pdf-parse**
* Automatically processes resume data for analysis

### 📊 ATS Score Analysis

* Calculates **Applicant Tracking System (ATS)** compatibility
* Evaluates:

  * Keywords
  * Resume sections
  * Skills
  * Formatting

### 🧠 Skill Extraction

* Detects important **technical and professional skills**
* Uses NLP techniques to identify technologies and keywords

### ⚠️ Skill Gap Analysis

* Compares extracted skills with **job requirements**
* Identifies missing skills for targeted roles

### 🎯 Smart Job Matching

* Suggests job roles based on **skill matching algorithm**
* Displays **match percentage** for recommended jobs

### 📱 Responsive UI

* Clean dashboard design
* Fully responsive layout
* Built with **Tailwind CSS**

---

## 🛠️ Tech Stack

| Layer              | Technologies                                    |
| ------------------ | ----------------------------------------------- |
| **Frontend**       | React.js (Vite), Tailwind CSS, React Router DOM |
| **Backend**        | Node.js, Express.js                             |
| **Database**       | MongoDB (Mongoose)                              |
| **File Upload**    | Multer                                          |
| **Resume Parsing** | pdf-parse                                       |
| **NLP Processing** | Natural                                         |
| **API Handling**   | Axios                                           |

---

## 🧠 System Workflow

```text
Upload Resume
      ↓
Resume Text Extraction
      ↓
Skill Detection
      ↓
ATS Score Calculation
      ↓
Skill Gap Analysis
      ↓
Job Recommendation
```

---

## 📁 Project Structure

```bash
ai-resume-analyzer
│
├── frontend
│   │
│   ├── src
│   │   ├── components
│   │   │      Navbar.jsx
│   │   │      ResumeUpload.jsx
│   │   │      JobCard.jsx
│   │   │
│   │   ├── pages
│   │   │      Home.jsx
│   │   │      Upload.jsx
│   │   │      Dashboard.jsx
│   │   │
│   │   ├── services
│   │   │      api.js
│   │   │
│   │   └── App.jsx
│
└── backend
    │
    ├── controllers
    ├── routes
    ├── models
    ├── utils
    ├── config
    └── server.js
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/ai-resume-analyzer.git
cd ai-resume-analyzer
```

---

### 2️⃣ Install Dependencies

#### Backend

```bash
cd backend
npm install
```

#### Frontend

```bash
cd ../frontend
npm install
```

---

### 3️⃣ Environment Variables

Create a `.env` file inside the **backend** folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

## ▶️ Run the Project

### Start Backend

```bash
cd backend
npm run dev
```

### Start Frontend

```bash
cd frontend
npm run dev
```

Open in browser:

👉 **http://localhost:5173**

---

## 🖼️ Screenshots

| Home                          | Resume Upload                     | ATS Score                         |
| ----------------------------- | --------------------------------- | --------------------------------- |
| ![Home](screenshots/home.png) | ![Upload](screenshots/upload.png) | ![ATS](screenshots/ats-score.png) |

| Job Matching                       |
| ---------------------------------- |
| ![Jobs](screenshots/job-match.png) |

---

## 📦 Deployment

This project can be deployed using:

* **Frontend:** Vercel
* **Backend:** Render / Railway
* **Database:** MongoDB Atlas

---

## 👨‍💻 Author

**Himanshu Agrawal**
B.Tech Computer Science Engineering

📧 Email: [himanshuagrawal7766@gmail.com](mailto:himanshuagrawal7766@gmail.com)
💼 GitHub: [@Himanshuagrawal2003](https://github.com/Himanshuagrawal2003)

---

## ⭐ Support

If you found this project useful, consider giving it a **⭐ on GitHub**.
