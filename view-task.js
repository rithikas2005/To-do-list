let tasks = [];

window.onload = async function() {
    await loadTasksFromBackend();
    loadTaskSelect();
    displayAllTasks();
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

function loadTaskSelect() {
    const taskSelect = document.getElementById('taskSelect');
    tasks.forEach(task => {
        const option = document.createElement('option');
        option.value = task._id || task.id;
        option.textContent = task.text;
        taskSelect.appendChild(option);
    });
}

function displayAllTasks() {
    const allTasksDiv = document.getElementById('allTasks');
    allTasksDiv.innerHTML = '';
    
    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-summary';
        taskDiv.innerHTML = `
            <strong>${task.text}</strong><br>
            Priority: ${task.priority} | Status: ${task.status} | Progress: ${task.progress}%
        `;
        allTasksDiv.appendChild(taskDiv);
    });
}

function displayTaskDetails() {
    const taskId = document.getElementById('taskSelect').value;
    const task = tasks.find(t => (t._id || t.id) == taskId);
    
    if (task) {
        document.getElementById('dueDate').value = task.dueDate || '';
        document.getElementById('priority').value = task.priority;
        document.getElementById('category').value = task.category;
        document.getElementById('status').value = task.status;
        document.getElementById('progress').value = task.progress + '%';
    }
}

async function updateTaskField(field) {
    const taskId = document.getElementById('taskSelect').value;
    const task = tasks.find(t => (t._id || t.id) == taskId);
    
    if (task) {
        task[field] = document.getElementById(field).value;
        task.updatedAt = new Date().toISOString();
        
        // Update in backend
        await updateTaskInBackend(task);
        
        localStorage.setItem('tasks', JSON.stringify(tasks));
        displayAllTasks();
        alert('Task updated successfully!');
    }
}

async function updateTaskInBackend(task) {
    const taskId = task._id || task.id;
    
    try {
        await fetch(`http://localhost:3000/api/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(task)
        });
    } catch (error) {
        console.error('Error updating task:', error);
    }
}
