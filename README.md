# 🛡️ InsureHer - AI-Based Insurance Platform

InsureHer is a full-stack, women-centric insurance platform designed to simplify the process of discovering and comparing insurance plans. The platform provides personalized insurance recommendations based on user information, life stage, budget, dependents, and coverage priorities.

## ✨ Features

* 🔐 Secure user registration and login
* 🤖 Personalized AI-style insurance matching
* 🔎 Browse and explore insurance plans
* 📊 Insurance plan match scoring
* ❤️ Save preferred insurance plans
* 📝 Request insurance quotes
* 👤 Personalized user dashboard
* 📱 Responsive and modern user interface
* 🔗 REST API-based frontend/backend communication
* 🗄️ MongoDB database integration

## 🤖 Smart Insurance Matching

InsureHer includes a recommendation engine that evaluates user information such as:

* Age
* Life stage
* Number of dependents
* Budget
* Coverage preferences
* Insurance priorities

The system evaluates available insurance plans and generates personalized match scores and recommendations.

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Vite

### Backend

* Node.js
* Express.js
* REST APIs
* JWT Authentication
* bcrypt

### Database

* MongoDB
* Mongoose

### Development Tools

* Git
* GitHub
* VS Code
* npm

## 📁 Project Structure

```text
insureher-project/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/titlydey/InsureHer-AI-Insurance-Platform.git
```

Enter the project directory:

```bash
cd InsureHer-AI-Insurance-Platform/insureher-project
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

```env
MONGO_URI=mongodb://127.0.0.1:27017/insureher
JWT_SECRET=your_secure_secret_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

Do not commit your real `.env` file to GitHub.

### 4. Start MongoDB

Make sure your local MongoDB Server service is running.

### 5. Seed the database

```bash
npm run seed
```

### 6. Start the application

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

The backend API will run at:

```text
http://localhost:5000
```

## 🔐 Security

InsureHer uses authentication and backend security practices including:

* Password hashing
* JWT-based authentication
* Protected API routes
* Environment variables for sensitive configuration
* MongoDB/Mongoose data models

Sensitive `.env` files are excluded from Git using `.gitignore`.

## 💡 Project Purpose

InsureHer was developed as a full-stack project demonstrating how modern web technologies can be combined to create a personalized insurance discovery experience.

The project focuses on accessibility, personalized recommendations, secure authentication, API-driven data handling, and a user-friendly insurance exploration experience.

## 🔮 Future Improvements

* Integration with real insurance-provider APIs
* More advanced machine-learning recommendation models
* Email notifications
* Online insurance applications
* Premium calculators
* Admin dashboard
* Cloud deployment
* Additional security and validation
* Real-time quote integrations

## 👩‍💻 Developer

**Titli Dey**

Built with React.js, Express.js, MongoDB, JavaScript, and REST APIs.

Made with ❤️ by Titli Dey.

## 📄 License

This project is intended for educational and portfolio purposes.
