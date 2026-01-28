# Backend Integration Guide

## 📋 Prerequisites
1. **Node.js** - Download and install from https://nodejs.org/
2. **MongoDB** - Install MongoDB Community Server from https://www.mongodb.com/try/download/community

## 🚀 Step-by-Step Integration

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start MongoDB
```bash
# Windows
mongod

# Or if MongoDB is installed as a service
net start MongoDB
```

### Step 3: Start the Backend Server
```bash
npm start
# or
node server.js
```

### Step 4: Update Frontend JavaScript Files
The frontend will automatically connect to the backend. Here's what happens:

## 🔄 How Frontend Connects to Backend

### Current Setup:
- **Frontend**: Pure HTML/CSS/JS (no changes needed)
- **Backend**: Node.js + Express (already configured)
- **Database**: MongoDB (already configured)
- **API Endpoints**: Already defined in server.js

### API Integration Points:

1. **Login System** (`login.js`):
   - Sends POST to `/api/login`
   - Stores user data in localStorage + MongoDB

2. **Task Management**:
   - **Add Task**: POST to `/api/tasks`
   - **View Tasks**: GET from `/api/tasks/:userId`
   - **Update Task**: PUT to `/api/tasks/:taskId`
   - **Delete Task**: DELETE to `/api/tasks/:taskId`

3. **Data Sync**:
   - Frontend uses localStorage for offline functionality
   - Backend syncs with MongoDB for persistence
   - Both work together seamlessly

## 📁 Project Structure
```
your-project/
├── welcome.html          # Entry point
├── homepage.html         # Planner selection
├── login-*.html          # Login pages
├── dashboard.html        # Main dashboard
├── *.html               # Task management pages
├── *.css                # Styling
├── *.js                 # Frontend logic
├── server.js            # Backend server
├── package.json         # Dependencies
└── README.md            # Documentation
```

## 🔧 Backend Features Already Implemented:

### 1. **User Authentication**
```javascript
POST /api/login
- Auto-registers new users
- Validates existing users
- Returns userId for session management
```

### 2. **Task CRUD Operations**
```javascript
POST /api/tasks          # Create task
GET /api/tasks/:userId   # Get all user tasks
PUT /api/tasks/:taskId   # Update task
DELETE /api/tasks/:taskId # Delete task
```

### 3. **Category Management**
```javascript
GET /api/tasks/category/:userId/:category  # Get tasks by category
GET /api/tasks/completed/:userId          # Get completed tasks
```

### 4. **Database Schema**
```javascript
User: {
  username: String,
  passcode: String,
  category: 'professional' | 'personal',
  createdAt: Date
}

Task: {
  userId: ObjectId,
  text: String,
  category: 'professional' | 'personal',
  dueDate: Date,
  priority: 'high' | 'medium' | 'low',
  status: 'pending' | 'completed',
  progress: Number (0-100),
  createdAt: Date,
  updatedAt: Date
}
```

## 🌐 Frontend-Backend Communication

### The frontend JavaScript files already include:
1. **Fetch API calls** to backend endpoints
2. **Error handling** with localStorage fallback
3. **Automatic data sync** between frontend and backend
4. **Offline functionality** using localStorage

### Example from `add-task.js`:
```javascript
function saveTaskToBackend(task) {
    fetch('http://localhost:3000/api/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(task)
    })
    .catch(error => console.error('Error:', error));
}
```

## 🚀 Running the Complete Application

### 1. Start MongoDB:
```bash
mongod
```

### 2. Start Backend Server:
```bash
node server.js
```
Server runs on: `http://localhost:3000`

### 3. Open Frontend:
Open `welcome.html` in your browser

## ✅ What Works:
- ✅ User registration/login
- ✅ Task creation, editing, deletion
- ✅ Progress tracking with rewards
- ✅ Data organization by categories
- ✅ Offline functionality with localStorage
- ✅ Real-time data sync with MongoDB

## 🔄 Data Flow:
1. User interacts with frontend
2. JavaScript sends API request to backend
3. Backend processes request and updates MongoDB
4. Response sent back to frontend
5. Frontend updates UI and localStorage

## 🛠️ No Frontend Changes Needed!
Your beautiful UI/UX design remains exactly the same. The backend integration is seamless and invisible to users.