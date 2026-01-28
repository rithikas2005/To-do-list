let tasks = [];

window.onload = async function() {
    await loadTasksFromBackend();
    tasks.forEach(task => displayTask(task));
};

async function loadTasksFromBackend() {
    const userId = localStorage.getItem('userId');
    
    if (!userId) {
        tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:3000/api/tasks/${userId}`);
        const data = await response.json();
        
        if (data.success) {
            tasks = data.tasks;
            localStorage.setItem('tasks', JSON.stringify(tasks));
        } else {
            tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
        tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    }
}

async function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    
    if (taskText) {
        const userId = localStorage.getItem('userId');
        const task = {
            userId: userId,
            text: taskText,
            category: localStorage.getItem('category'),
            dueDate: '',
            priority: 'medium',
            status: 'pending',
            progress: 0,
            createdAt: new Date().toISOString()
        };
        
        // Save to backend first
        const savedTask = await saveTaskToBackend(task);
        
        if (savedTask) {
            tasks.push(savedTask);
            displayTask(savedTask);
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }
        
        taskInput.value = '';
    }
}

function displayTask(task) {
    const taskList = document.getElementById('taskList');
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task-item';
    taskDiv.textContent = task.text;
    taskList.appendChild(taskDiv);
}

async function saveTaskToBackend(task) {
    try {
        const response = await fetch('http://localhost:3000/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(task)
        });
        
        const data = await response.json();
        
        if (data.success) {
            return data.task;
        }
    } catch (error) {
        console.error('Error saving task:', error);
        // Fallback: add temporary id for localStorage
        task.id = Date.now();
        return task;
    }
}

function finishAdding() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    window.location.href = 'dashboard.html';
}
