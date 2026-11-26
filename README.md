# 🚀 InterviewIQ – AI-Powered Interview Preparation Platform

**InterviewIQ** is an AI-powered interview preparation platform designed to help candidates prepare for interviews, practice their skills, and improve their interview performance through intelligent feedback and performance analysis.

The platform provides an interactive interview preparation experience with AI integration, user authentication, interview history, performance reports, and payment functionality.

## 🌐 Live Demo

| Resource | Link |
|---|---|
| 🌍 Live Application | https://interviewiq-frontend-0a4d.onrender.com |
| ⚙️ Backend API | https://interviewiq-backend-xjp1.onrender.com |
| 💻 GitHub Repository | https://github.com/anuragsanjeevkumar-cmyk/InterviewIQ |

## ✨ Features

- **User Authentication:** Secure user authentication and authorization.
- **AI-Powered Interviews:** Practice interviews using AI integration.
- **Interactive Interview Experience:** Participate in an interactive interview workflow.
- **Interview History:** Access previously completed interviews.
- **Performance Reports:** View interview reports and performance analysis.
- **Resume Upload:** Resume upload and processing functionality, where configured.
- **Payment Integration:** Razorpay integration for payment functionality.
- **User Management:** Manage user-related information and account data.
- **Responsive Interface:** React-based user interface.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Redux Toolkit
- React Router DOM
- Axios
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- Cookie Parser
- Multer

### AI & Integrations
- OpenRouter API
- Razorpay
- Firebase (if configured)

### Development & Deployment
- Git
- GitHub
- VS Code
- Render
- MongoDB Atlas

## 📂 Project Structure

```text
InterviewIQ/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run InterviewIQ locally.

### 1. Clone the Repository

```bash
git clone https://github.com/anuragsanjeevkumar-cmyk/InterviewIQ.git
```

Navigate into the project:

```bash
cd InterviewIQ
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory.

Configure the environment variables required by your backend:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

**Note:** Use the exact environment variable names expected by your source code. Add any additional Firebase or service credentials required by your configuration.

Start the backend development server:

```bash
npm run dev
```

Backend will typically run at:

```text
http://localhost:8000
```

### 3. Frontend Setup

Open a new terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Configure the backend URL in `src/App.jsx`:

```javascript
export const ServerUrl = "http://localhost:8000";
```

Start the frontend development server:

```bash
npm run dev
```

Frontend will typically run at:

```text
http://localhost:5173
```

## 🔌 API Routes

The backend exposes the following main API route groups:

| Route | Purpose |
|---|---|
| `/api/auth` | Authentication |
| `/api/user` | User management |
| `/api/interview` | Interview functionality |
| `/api/payment` | Payment functionality |

## 🚀 Deployment

InterviewIQ is deployed using Render.

**Frontend Deployment**
- Platform: Render Static Site
- Build Tool: Vite
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

**Backend Deployment**
- Platform: Render Web Service
- Runtime: Node.js
- Build Command: `npm install`
- Start Command: `npm start`

**Database**
- MongoDB Atlas

## 🔐 Environment Variables & Security

For security purposes:

- Never commit `.env` files to GitHub.
- Never expose API keys or database credentials.
- Keep JWT secrets private.
- Store sensitive credentials in deployment environment variables.
- Never upload private Firebase service-account files.
- Use appropriate CORS configuration for production.

## 🎯 Project Objective

The main objective of InterviewIQ is to make interview preparation more accessible and effective by combining AI-powered assistance with an interactive interview experience.

It aims to help candidates practice interviews, evaluate their performance, and identify areas for improvement.

## 👨‍💻 Author

**Anurag Kumar**

B.Tech – Computer Science and Engineering (Artificial Intelligence & Machine Learning)

- GitHub: https://github.com/anuragsanjeevkumar-cmyk
- Project: https://github.com/anuragsanjeevkumar-cmyk/InterviewIQ

---

## ⭐ Show Your Support

If you find this project interesting or useful, please consider giving this repository a ⭐ on GitHub.

**Built with ❤️ by Anurag Kumar**
