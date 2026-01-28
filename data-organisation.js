let tasks = [];

window.onload = function() {
    loadTasksFromBackend();
};

// Load tasks from backend (MongoDB) with localStorage fallback
async function loadTasksFromBackend() {
    const userId = localStorage.getItem('userId');
    
    if (!userId) {
        // Fallback to localStorage if no user logged in
        tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        organiseData();
        return;
    }
    
    try {
        // Fetch from backend
        const response = await fetch(`http://localhost:3000/api/tasks/${userId}`);
        const data = await response.json();
        
        if (data.success) {
            tasks = data.tasks;
            // Sync with localStorage
            localStorage.setItem('tasks', JSON.stringify(tasks));
        } else {
            // Fallback to localStorage
            tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        }
    } catch (error) {
        console.error('Error loading tasks from backend:', error);
        // Fallback to localStorage
        tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    }
    
    organiseData();
}

function organiseData() {
    const groupA = document.getElementById('groupA');
    const groupB = document.getElementById('groupB');
    
    groupA.innerHTML = '';
    groupB.innerHTML = '';
    
    const professionalTasks = tasks.filter(t => t.category === 'professional');
    const personalTasks = tasks.filter(t => t.category === 'personal');
    
    if (professionalTasks.length === 0) {
        groupA.innerHTML = '<p class="no-tasks">No professional tasks yet</p>';
    } else {
        professionalTasks.forEach(task => {
            const taskDiv = createTaskCard(task);
            groupA.appendChild(taskDiv);
        });
    }
    
    if (personalTasks.length === 0) {
        groupB.innerHTML = '<p class="no-tasks">No personal tasks yet</p>';
    } else {
        personalTasks.forEach(task => {
            const taskDiv = createTaskCard(task);
            groupB.appendChild(taskDiv);
        });
    }
}

function createTaskCard(task) {
    const stars = task.status === 'completed' ? getStars(task) : 0;
    const statusBadge = task.status === 'completed' ? '✅' : '⏳';
    const priorityColor = task.priority === 'high' ? '#e53e3e' : task.priority === 'medium' ? '#dd6b20' : '#38a169';
    
    const taskDiv = document.createElement('div');
    taskDiv.className = 'organised-task';
    taskDiv.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 15px;">
            <div style="flex: 1;">
                <strong>${statusBadge} ${task.text}</strong><br>
                <small style="color: ${priorityColor}; font-weight: 600;">
                    Priority: ${task.priority.toUpperCase()}
                </small>
                <small style="color: #4a5568;"> | Status: ${task.status}</small><br>
                <small style="color: #4a5568;">Progress: ${task.progress}%</small>
                ${task.dueDate ? `<br><small style="color: #4a5568;">Due: ${new Date(task.dueDate).toLocaleDateString()}</small>` : ''}
            </div>
            ${stars > 0 ? `<div class="stars" style="font-size: 24px; flex-shrink: 0;">${'⭐'.repeat(stars)}</div>` : ''}
        </div>
    `;
    return taskDiv;
}

function getStars(task) {
    if (task.priority === 'high') return 3;
    if (task.priority === 'medium') return 2;
    return 1;
}
