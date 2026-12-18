# CloudResolve – Cloud Incident Management System

## Project Overview

CloudResolve is a full-stack MERN application designed to help teams report, monitor, manage and resolve cloud infrastructure incidents through a centralized dashboard.

## Features

- Responsive incident management dashboard
- Create, read, update and delete incidents
- Real-time dashboard statistics based on incident records
- Search incidents by keywords
- Filter incidents by status and priority
- Incident categorization
- Form validation
- Delete confirmation
- Loading and error handling
- Success and error notifications
- Persistent MongoDB storage

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Communication | Axios, REST API |
| Icons | Lucide React |
| API Testing | Postman |
| AI Development Assistant | Code0 |
| Version Control | Git and GitHub |

## System Architecture

```text
User
  |
React Frontend
  |
Axios / REST API
  |
Node.js + Express.js
  |
Mongoose
  |
MongoDB Atlas
```

## Project Structure

```text
CloudResolve/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── screenshots/
├── .gitignore
├── CODE0_LOG.md
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account

### Clone the Repository

```bash
git clone https://github.com/Thanu113/CloudResolve.git
cd CloudResolve
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Configure your MongoDB Atlas database user and network access permissions. Use the cloudresolve database.

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

The backend runs at http://127.0.0.1:5001.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/incidents | Retrieve all incidents |
| GET | /api/incidents/:id | Retrieve a specific incident |
| POST | /api/incidents | Create an incident |
| PUT | /api/incidents/:id | Update an incident |
| DELETE | /api/incidents/:id | Delete an incident |

## Application Screenshot

![CloudResolve Dashboard](screenshots/dashboard.png)

## Testing

The backend REST APIs were manually tested using Postman. Frontend integration testing was performed through the application dashboard.

| Test Case | Result |
|---|---|
| Create incident | Passed |
| Read incident | Passed |
| Update incident | Passed |
| Delete incident | Passed |
| Search functionality | Passed |
| Status filtering | Passed |
| Priority filtering | Passed |
| Form validation | Passed |
| Database persistence | Passed |
| Dashboard statistics | Passed |

## Code0 AI Assistant Usage

Code0 was used during development for five activities:

1. Backend configuration and server code review.
2. MongoDB schema validation and controller review.
3. Backend debugging and error-handling improvements.
4. React dashboard implementation.
5. React ESLint error diagnosis and correction.

AI-generated suggestions were reviewed and application functionality was manually tested.

Detailed activities and verification outcomes are available in [CODE0_LOG.md](CODE0_LOG.md).

## Challenges and Solutions

- Port conflict: Changed the backend port from 5000 to 5001.
- MongoDB authorization: Configured the correct database name and permissions.
- PowerShell execution policy: Used Command Prompt or npm.cmd to execute npm commands.
- Vite compatibility: Used Vite 4.5.14 to address local Windows compatibility issues.
- Code0 repository recognition: Initialized Git, connected GitHub and indexed the repository.
- React lint error: Corrected synchronous state updates during initial data fetching.

## Current Limitations

- Authentication and role-based access control are not implemented.
- The application is configured for local execution.
- Automated test coverage is not implemented.
- The older Vite development dependency has known security advisories and requires a compatible upgrade before production use.

## Future Enhancements

- User authentication and authorization
- Role-based incident assignment
- Email notifications
- Incident analytics and reporting
- Automated testing
- Cloud deployment

## Developer

**Pagadala Thanuja**

B.Tech – Computer Science and Engineering (Data Science)

GitHub: https://github.com/Thanu113

Developed as part of the Frigga Cloud Software Developer Intern assessment.