let tasks = [];
let selectedTaskId = null;

window.onload = async function() {
    await loadTasksFromBackend();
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

function toggleTaskList() {
    const taskList = document.getElementById('taskList');
    taskList.style.display = taskList.style.display === 'none' ? 'block' : 'none';
    
    if (taskList.style.display === 'block') {
        displayTasks();
    }
}

function displayTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-item selectable';
        taskDiv.textContent = task.text;
        taskDiv.onclick = function() {
            document.querySelectorAll('.task-item').forEach(t => t.classList.remove('selected'));
            taskDiv.classList.add('selected');
            selectedTaskId = task._id || task.id;
            document.getElementById('deleteBtn').style.display = 'block';
        };
        taskList.appendChild(taskDiv);
    });
}

async function deleteTask() {
    if (selectedTaskId && confirm('Are you sure you want to delete this task permanently?')) {
        // Delete from backend
        await deleteTaskFromBackend(selectedTaskId);
        
        // Delete from local array
        tasks = tasks.filter(t => (t._id || t.id) != selectedTaskId);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        
        alert('Task deleted successfully!');
        window.location.reload();
    }
}

async function deleteTaskFromBackend(taskId) {
    try {
        await fetch(`http://localhost:3000/api/tasks/${taskId}`, {
            method: 'DELETE'
        });
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}
