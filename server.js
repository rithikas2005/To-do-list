const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.'));  // Serve all files from current directory

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/todolist', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    passcode: { type: String, required: true },
    category: { type: String, enum: ['professional', 'personal'], required: true },
    createdAt: { type: Date, default: Date.now }
});

// Task Schema
const taskSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true },
    category: { type: String, enum: ['professional', 'personal'], required: true },
    dueDate: { type: Date },
    priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Task = mongoose.model('Task', taskSchema);

// Routes

// User Login/Registration
app.post('/api/login', async (req, res) => {
    try {
        const { username, passcode, category } = req.body;
        
        let user = await User.findOne({ username });
        
        if (!user) {
            user = new User({ username, passcode, category });
            await user.save();
        } else if (user.passcode !== passcode) {
            return res.json({ success: false, message: 'Invalid credentials' });
        }
        
        res.json({ success: true, userId: user._id });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Create Task
app.post('/api/tasks', async (req, res) => {
    try {
        const task = new Task(req.body);
        await task.save();
        res.json({ success: true, task });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get All Tasks for User
app.get('/api/tasks/:userId', async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.params.userId });
        res.json({ success: true, tasks });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Update Task
app.put('/api/tasks/:taskId', async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.taskId,
            { ...req.body, updatedAt: Date.now() },
            { new: true }
        );
        res.json({ success: true, task });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Delete Task
app.delete('/api/tasks/:taskId', async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.taskId);
        res.json({ success: true, message: 'Task deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get Tasks by Category
app.get('/api/tasks/category/:userId/:category', async (req, res) => {
    try {
        const tasks = await Task.find({ 
            userId: req.params.userId,
            category: req.params.category 
        });
        res.json({ success: true, tasks });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get Completed Tasks
app.get('/api/tasks/completed/:userId', async (req, res) => {
    try {
        const tasks = await Task.find({ 
            userId: req.params.userId,
            status: 'completed'
        });
        res.json({ success: true, tasks });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// Serve welcome page as default
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/welcome.html');
});