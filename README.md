# 🚀 PathFinder - Frontend

<div align="center">

![PathFinder Logo](https://img.shields.io/badge/PathFinder-AI%20Powered-blue?style=for-the-badge&logo=react)

**Your AI-Powered Placement Journey**

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-4.0-purple?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-cyan?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## 📖 About The Project

PathFinder is a comprehensive placement preparation platform designed to help college students master **Software Engineering**, **Data Analytics**, and **AI/ML** careers. This frontend application provides an intuitive, AI-powered interface for structured learning paths, practice problems, interview preparation, and progress tracking.

### 🎯 **What PathFinder Solves**

| Problem | Solution |
|---------|----------|
| ❌ Don't know where to start | ✅ Structured learning paths |
| ❌ Don't know correct skill order | ✅ Sequential topic organization |
| ❌ Lack real interview questions | ✅ 5000+ company-tagged questions |
| ❌ No personalized guidance | ✅ AI-powered assistant 24/7 |
| ❌ Can't track progress | ✅ Detailed analytics & insights |

---

## ✨ Features

### 🔐 **Authentication**
- User registration with college details
- Secure login with JWT tokens
- Password reset functionality
- Protected routes for authenticated users

### 🏠 **Dashboard**
- Welcome message with user name
- Learning streak tracking
- Overall progress percentage
- Problems solved counter
- Recent activity feed
- AI-powered recommendations

### 🗺️ **Learning Roadmaps**

#### **Software Engineering Path**
- DSA (Arrays, Strings, Trees, Graphs, DP)
- System Design (Basics to Advanced)
- Web Development (React, Node.js, MongoDB)

#### **Data Analytics Path**
- SQL (Basic to Advanced)
- Python (Pandas, NumPy)
- Statistics & Probability
- Data Visualization (Tableau, Power BI)

#### **AI/ML Path**
- Python for ML
- Math Foundations (Linear Algebra, Calculus)
- Machine Learning Algorithms
- Deep Learning & Neural Networks
- NLP & Computer Vision

### 💻 **Practice Section**

#### **DSA Problems**
- Curated problems from LeetCode, GFG, CodeChef
- External links to solve on original platforms
- Difficulty filtering (Easy/Medium/Hard)
- Company tags (Google, Amazon, Microsoft)
- AI-powered hints and explanations

#### **Interview Questions**
- Topic-wise organized questions
- Company-specific filtering
- Expandable answers with explanations
- AI mock interview practice

### 🤖 **AI Assistant**
- Floating chat widget on all pages
- Dedicated AI Assistant page
- Context switching (General/DSA/System Design/Interview)
- Code block copying
- Markdown support for formatted responses
- 24/7 doubt solving

### 📊 **Progress Tracking**
- Visual progress charts (Recharts)
- Skill completion heatmap
- Weekly activity tracking
- Time spent analytics
- Achievement badges system
- Certificate generation

### 🎨 **Design Features**
- Dark/Light theme toggle
- Responsive design (Mobile, Tablet, Desktop)
- Smooth animations with Framer Motion
- Glassmorphism card effects
- Modern gradient backgrounds

---

## 🛠️ Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Framework** | React | 18.3.1 |
| **Build Tool** | Vite | 4.5.14 |
| **Styling** | Tailwind CSS | 3.4.19 |
| **Routing** | React Router DOM | 6.30.3 |
| **HTTP Client** | Axios | 1.14.0 |
| **State Management** | Context API + useReducer | - |
| **Animations** | Framer Motion | 12.12.0 |
| **Charts** | Recharts | 2.15.4 |
| **Icons** | Lucide React | - |
| **Notifications** | React Hot Toast | 2.6.0 |
| **Markdown** | React Markdown | 9.1.0 |
| **Data Fetching** | TanStack Query | 5.96.0 |

---

## 📁 Project Structure
pathfinder-frontend/
├── public/
│ └── index.html
├── src/
│ ├── assets/
│ │ ├── images/
│ │ └── icons/
│ ├── components/
│ │ ├── common/
│ │ │ ├── Navbar.jsx
│ │ │ ├── Sidebar.jsx
│ │ │ ├── Footer.jsx
│ │ │ ├── Loader.jsx
│ │ │ ├── Button.jsx
│ │ │ ├── Card.jsx
│ │ │ └── ProtectedRoute.jsx
│ │ ├── layout/
│ │ │ ├── MainLayout.jsx
│ │ │ └── DashboardLayout.jsx
│ │ ├── dashboard/
│ │ │ ├── StatsCard.jsx
│ │ │ └── RecentActivity.jsx
│ │ ├── skills/
│ │ │ ├── SkillCard.jsx
│ │ │ └── SkillPath.jsx
│ │ ├── questions/
│ │ │ ├── QuestionCard.jsx
│ │ │ └── QuestionFilter.jsx
│ │ └── ai/
│ │ ├── AIChatWidget.jsx
│ │ ├── FloatingChatWidget.jsx
│ │ └── ChatMessage.jsx
│ ├── pages/
│ │ ├── HomePage.jsx
│ │ ├── auth/
│ │ │ ├── LoginPage.jsx
│ │ │ ├── RegisterPage.jsx
│ │ │ └── ForgotPasswordPage.jsx
│ │ ├── dashboard/
│ │ │ └── DashboardPage.jsx
│ │ ├── roadmap/
│ │ │ ├── RoadmapPage.jsx
│ │ │ ├── SERoadmap.jsx
│ │ │ ├── DARoadmap.jsx
│ │ │ └── MLRoadmap.jsx
│ │ ├── practice/
│ │ │ ├── PracticePage.jsx
│ │ │ ├── ProblemsPage.jsx
│ │ │ └── InterviewQuestionsPage.jsx
│ │ ├── ai/
│ │ │ ├── AIAssistantPage.jsx
│ │ │ └── MockInterviewPage.jsx
│ │ ├── progress/
│ │ │ └── ProgressPage.jsx
│ │ └── profile/
│ │ └── ProfilePage.jsx
│ ├── routes/
│ │ ├── AppRoutes.jsx
│ │ ├── PrivateRoutes.jsx
│ │ ├── AdminRoutes.jsx
│ │ └── routePaths.js
│ ├── contexts/
│ │ ├── AuthContext.jsx
│ │ ├── ThemeContext.jsx
│ │ └── ProgressContext.jsx
│ ├── services/
│ │ ├── api.js
│ │ ├── authService.js
│ │ ├── roadmapService.js
│ │ ├── progressService.js
│ │ └── aiService.js
│ ├── hooks/
│ │ ├── useAuth.js
│ │ ├── useTheme.js
│ │ └── useLocalStorage.js
│ ├── utils/
│ │ ├── constants.js
│ │ ├── formatters.js
│ │ └── validators.js
│ ├── styles/
│ │ └── global.css
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
├── .env
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
---

## 🚀 Getting Started

### Prerequisites

| Requirement | Version |
|-------------|---------|
| Node.js | >= 16.0.0 |
| npm | >= 8.0.0 |
| Backend Server | Running on port 5000 |

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/pathfinder-frontend.git
   cd pathfinder-frontend

   2. Install dependencies
     npm install


3.Configure environment variables

Create a .env file in the root directory:

env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=PathFinder
VITE_ENABLE_AI_CHAT=true
VITE_ENABLE_DARK_MODE=true

4.Start the development server
npm run dev

5.Open your browser

Navigate to http://localhost:3000

📦 Available Scripts
Script	Description
npm run dev	Starts development server on port 3000
npm run build	Builds the app for production
npm run preview	Previews the production build
npm run lint	Runs ESLint for code quality
npm run format	Formats code with Prettier
🔗 API Integration
The frontend connects to a backend API at http://localhost:5000/api

Endpoint	Method	Purpose
/api/auth/register	POST	User registration
/api/auth/login	POST	User login
/api/users/profile	GET	Get user profile
/api/roadmap/:path	GET	Get learning roadmap
/api/progress	GET	Get user progress
/api/progress/skill/:id	PUT	Update skill progress
/api/questions/skill/:id	GET	Get interview questions
/api/problems	GET	Get DSA problems
/api/ai/chat	POST	AI chat assistant
🎨 Color Scheme
Role	Color	Hex
Primary	Indigo	#6366F1
Software Engineering	Blue	#3B82F6
Data Analytics	Green	#10B981
AI/ML	Purple	#8B5CF6
Dark Background	Gray	#111827
Light Background	White	#FFFFFF
📱 Responsive Design
Breakpoint	Screen Size	Layout
Mobile	< 640px	Stacked layout, hamburger menu
Tablet	640px - 1024px	Collapsed sidebar, adjusted grid
Desktop	> 1024px	Full layout, expanded sidebar
🤝 Contributing
Contributions are welcome! Please follow these steps:

Fork the repository

Create a feature branch (git checkout -b feature/AmazingFeature)

Commit changes (git commit -m 'Add AmazingFeature')

Push to branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

👥 Team
Name	        Role
Genzy coders	Development
🙏 Acknowledgments
React Community

Tailwind CSS

Vite Team

All contributors and users of PathFinder

📞 Contact
Project Link: https://github.com/danugokul850/pathfinder-frontend

Issues: Report Bug

<div align="center">
Made with ❤️ by genzy coders

</div> ```

