# InsureHer - AI-Based Insurance Platform

InsureHer is a portfolio-ready, full-stack insurance discovery platform designed around women's life stages and financial protection needs. Users can create secure accounts, browse insurance plans, obtain personalized smart recommendations, save plans, request quotes, and track requests from a dashboard.

## Tech Stack

- Frontend: React.js, React Router, JavaScript, CSS
- Backend: Node.js, Express.js, REST APIs
- Database: MongoDB with Mongoose
- Authentication: JWT + bcrypt password hashing
- Recommendation engine: explainable weighted scoring based on profile, priorities, budget, age and dependents
- Developer workflow: Git-ready project structure

## Main Features

- Secure register/login flow
- JWT-protected user dashboard
- Insurance plan catalog with category filters and search
- Plan detail pages
- Personalized recommendation questionnaire
- Recommendation scores with human-readable explanations
- Save/remove favorite plans
- Request insurance quotes
- Track quote request status
- Profile summary and dashboard metrics
- Responsive UI
- Seed script with sample insurance plans

## Project Structure

```text
insureher-project/
  client/                 React application
  server/                 Express + MongoDB API
  README.md
  package.json
```

## Prerequisites

1. Node.js 18+
2. MongoDB Community Server OR a free MongoDB Atlas database
3. npm

## Setup

### 1. Configure the backend

Copy the example environment file:

```bash
cd server
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Edit `server/.env` and set your MongoDB connection string and a strong JWT secret.

For local MongoDB:

```env
MONGO_URI=mongodb://127.0.0.1:27017/insureher
JWT_SECRET=replace_this_with_a_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

### 2. Install dependencies

From the project root:

```bash
npm run install:all
```

### 3. Seed insurance plans

Make sure MongoDB is running, then:

```bash
npm run seed
```

### 4. Run the project

```bash
npm run dev
```

Open `http://localhost:5173`.

## REST API Overview

- `POST /api/auth/register` - register
- `POST /api/auth/login` - login
- `GET /api/auth/me` - current user
- `GET /api/plans` - list/search/filter plans
- `GET /api/plans/:id` - plan details
- `POST /api/recommendations` - personalized recommendations
- `GET /api/users/saved` - saved plans
- `POST /api/users/saved/:planId` - save a plan
- `DELETE /api/users/saved/:planId` - remove a saved plan
- `POST /api/quotes` - request a quote
- `GET /api/quotes` - current user's quote requests

## Recommendation Engine

The recommendation API does not depend on a paid external model. It calculates a transparent suitability score for each policy using factors such as life stage, coverage priorities, dependents, age, plan category, and budget. The API returns both a score and reasons, making the result easy to explain in a project interview.

## Important Note

This is an educational/demo insurance platform. It does not sell regulated insurance products, bind coverage, provide financial advice, or process real payments. For production use, add insurer integrations, regulatory/legal review, stronger security controls, audit logs, verification, rate limiting, monitoring, and compliant consent/privacy workflows.
