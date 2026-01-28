let tasks = [];

window.onload = async function() {
    await loadTasksFromBackend();
    displayStats();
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

function displayStats() {
    const completedTasks = tasks.filter(t => t.status === 'completed');
    const pendingTasks = tasks.filter(t => t.status === 'pending');
    
    let totalStars = 0;
    completedTasks.forEach(task => {
        totalStars += getStars(task);
    });
    
    const statsWidget = document.getElementById('statsWidget');
    statsWidget.innerHTML = `
        <div class="stat-item">
            <div class="stat-icon">📋</div>
            <div class="stat-info">
                <div class="stat-value">${tasks.length}</div>
                <div class="stat-label">Total Tasks</div>
            </div>
        </div>
        <div class="stat-item">
            <div class="stat-icon">✅</div>
            <div class="stat-info">
                <div class="stat-value">${completedTasks.length}</div>
                <div class="stat-label">Completed</div>
            </div>
        </div>
        <div class="stat-item">
            <div class="stat-icon">⏳</div>
            <div class="stat-info">
                <div class="stat-value">${pendingTasks.length}</div>
                <div class="stat-label">Pending</div>
            </div>
        </div>
        <div class="stat-item">
            <div class="stat-icon">⭐</div>
            <div class="stat-info">
                <div class="stat-value">${totalStars}</div>
                <div class="stat-label">Stars Earned</div>
            </div>
        </div>
    `;
}

function getStars(task) {
    if (task.priority === 'high') return 3;
    if (task.priority === 'medium') return 2;
    return 1;
}
