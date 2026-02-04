<<<<<<< HEAD
# To-Do List Application

A comprehensive task management application with separate planners for professional and personal tasks.

## Features

- **Dual Planner System**: Professional Precision Planner & Personnel Pillar Planner
- **Task Management**: Add, View, Edit, Delete tasks
- **Progress Tracking**: Monitor task completion with percentage tracking
- **Reward System**: Earn stars and celebrate completed tasks
- **Data Organisation**: Tasks organized into Group A (Professional) and Group B (Personal)
- **Priority Levels**: High, Medium, Low
- **Status Tracking**: Pending/Completed

## Design Features

- **Particles.js Animation**: Beautiful floating particle background on all pages
- **Glassmorphism Cards**: Modern frosted glass effect with backdrop blur
- **Professional White Theme**: Clean, bright interface with gradient accents
- **Hover Animations**: Cards glow and elevate on hover with smooth transitions
- **Gradient Accents**: Purple-to-violet gradient (#667eea to #764ba2)
- **Responsive Design**: Adapts to different screen sizes
- **Smooth Animations**: Fade-in, slide-up, and bounce effects
- **Interactive Elements**: Ripple effects on buttons, shimmer on progress bars

## Tech Stack

**Frontend:**
- HTML5
- CSS3 (with glassmorphism effects)
- JavaScript (Vanilla)

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is running on your system:
```bash
mongod
```

3. Start the server:
```bash
npm start
```

4. Open `homepage.html` in your browser or navigate to:
```
http://localhost:3000
```

## Project Structure

```
├── homepage.html           # Landing page with planner selection
├── login-professional.html # Professional planner login
├── login-personal.html     # Personal planner login
├── dashboard.html          # Main dashboard with features
├── add-task.html          # Add new tasks
├── view-task.html         # View and filter tasks
├── edit-task.html         # Edit existing tasks
├── delete-task.html       # Delete tasks
├── progress-tracking.html # Track task progress
├── reward-system.html     # View rewards and achievements
├── data-organisation.html # View organized data by groups
├── server.js              # Backend server
└── package.json           # Dependencies
```

## Usage

1. **Homepage**: Choose between Professional or Personal planner
2. **Login**: Enter username and passcode (auto-registers new users)
3. **Dashboard**: Access all features from the main dashboard
4. **Add Tasks**: Create new tasks with automatic categorization
5. **View Tasks**: Filter and view tasks with details
6. **Edit Tasks**: Modify task name, due date, or priority
7. **Delete Tasks**: Permanently remove tasks
8. **Track Progress**: Update and monitor task completion
9. **Rewards**: View completed tasks and earned stars
10. **Organisation**: See tasks organized by category

## API Endpoints

- `POST /api/login` - User login/registration
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:userId` - Get all user tasks
- `PUT /api/tasks/:taskId` - Update task
- `DELETE /api/tasks/:taskId` - Delete task
- `GET /api/tasks/category/:userId/:category` - Get tasks by category
- `GET /api/tasks/completed/:userId` - Get completed tasks

## Database Schema

**User:**
- username (String, unique)
- passcode (String)
- category (professional/personal)
- createdAt (Date)

**Task:**
- userId (ObjectId)
- text (String)
- category (professional/personal)
- dueDate (Date)
- priority (high/medium/low)
- status (pending/completed)
- progress (Number, 0-100)
- createdAt, updatedAt (Date)

## Notes

- Tasks are stored both in localStorage (frontend) and MongoDB (backend)
- The app works offline with localStorage fallback
- Celebration animation appears when tasks are completed
- Stars are awarded based on task priority (High=3, Medium=2, Low=1)
=======
# First-Pro
>>>>>>> 316fad3f62a25763baf0cb075caf66ac007413be
