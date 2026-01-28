let tasks = [];
let selectedTaskId = null;
let editType = null;

window.onload = async function() {
    await loadTasksFromBackend();
    loadTaskSelect();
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
    const taskListDisplay = document.getElementById('taskListDisplay');
    
    tasks.forEach(task => {
        const option = document.createElement('option');
        option.value = task._id || task.id;
        option.textContent = task.text;
        taskSelect.appendChild(option);
        
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-item';
        taskDiv.textContent = task.text;
        taskListDisplay.appendChild(taskDiv);
    });
}

function showEditOptions() {
    selectedTaskId = document.getElementById('taskSelect').value;
    if (selectedTaskId) {
        document.getElementById('editOptions').style.display = 'flex';
    }
}

function showEditBox(type) {
    editType = type;
    const editBox = document.getElementById('editBox');
    const saveBtn = document.getElementById('saveBtn');
    
    editBox.style.display = 'block';
    saveBtn.style.display = 'block';
    
    if (type === 'name') {
        editBox.innerHTML = `
            <h3>Change the Chore Name</h3>
            <input type="text" id="newName" placeholder="Enter new task name">
        `;
    } else if (type === 'reschedule') {
        editBox.innerHTML = `
            <h3>Reschedule</h3>
            <input type="date" id="newDate">
        `;
    } else if (type === 'priority') {
        editBox.innerHTML = `
            <h3>Update Precedence</h3>
            <select id="newPriority">
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>
        `;
    }
}

async function saveEdit() {
    const task = tasks.find(t => (t._id || t.id) == selectedTaskId);
    
    if (task) {
        if (editType === 'name') {
            task.text = document.getElementById('newName').value;
        } else if (editType === 'reschedule') {
            task.dueDate = document.getElementById('newDate').value;
        } else if (editType === 'priority') {
            task.priority = document.getElementById('newPriority').value;
        }
        
        task.updatedAt = new Date().toISOString();
        
        // Update in backend
        await updateTaskInBackend(task);
        
        localStorage.setItem('tasks', JSON.stringify(tasks));
        alert('Task updated successfully!');
        window.location.reload();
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
