let tasks = [];

window.onload = async function() {
    await loadTasksFromBackend();
    displayCompletedTasks();
    checkForNewCompletions();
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

function displayCompletedTasks() {
    const completedDiv = document.getElementById('completedTasks');
    const rewardDiv = document.getElementById('rewardDisplay');
    
    const completedTasks = tasks.filter(t => t.status === 'completed');
    
    completedDiv.innerHTML = '<h3 style="color: #2d3748; font-weight: 700; margin-bottom: 20px; font-size: 24px;">Completed Tasks</h3>';
    let totalStars = 0;
    
    completedTasks.forEach(task => {
        const stars = calculateStars(task);
        totalStars += stars;
        
        const taskDiv = document.createElement('div');
        taskDiv.className = 'completed-task';
        taskDiv.innerHTML = `
            <strong>${task.text}</strong>
            <div class="stars">${'⭐'.repeat(stars)}</div>
        `;
        completedDiv.appendChild(taskDiv);
    });
    
    rewardDiv.innerHTML = `
        <h2 style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; font-size: 32px; font-weight: 700; margin-bottom: 15px;">Total Stars Earned: ${totalStars} ⭐</h2>
        <p style="color: #4a5568; font-size: 18px;">Completed Tasks: ${completedTasks.length}</p>
    `;
}

function calculateStars(task) {
    if (task.priority === 'high') return 3;
    if (task.priority === 'medium') return 2;
    return 1;
}

function checkForNewCompletions() {
    const lastCheck = localStorage.getItem('lastRewardCheck');
    const newCompletions = tasks.filter(t => 
        t.status === 'completed' && 
        (!lastCheck || new Date(t.updatedAt) > new Date(lastCheck))
    );
    
    if (newCompletions.length > 0) {
        showCelebration();
    }
    
    localStorage.setItem('lastRewardCheck', new Date().toISOString());
}

function showCelebration() {
    const celebration = document.getElementById('celebration');
    celebration.innerHTML = `
        <div class="congrats">
            <h1>🎉 Congratulations! 🎉</h1>
            <p style="font-size: 24px; color: #2d3748; margin: 20px 0;">You have new completed tasks!</p>
            <div class="roses">🌹🌹🌹🌹🌹</div>
        </div>
    `;
    celebration.style.display = 'flex';
    
    setTimeout(() => {
        celebration.style.display = 'none';
    }, 5000);
}
