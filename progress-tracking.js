let tasks = [];

window.onload = async function() {
    await loadTasksFromBackend();
    displayProgress();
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

function displayProgress() {
    const progressList = document.getElementById('taskProgressList');
    progressList.innerHTML = '';
    
    let totalProgress = 0;
    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'progress-item';
        taskDiv.innerHTML = `
            <strong>${task.text}</strong>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${task.progress}%"></div>
            </div>
            <span>${task.progress}%</span>
        `;
        progressList.appendChild(taskDiv);
        totalProgress += task.progress;
    });
    
    const avgProgress = tasks.length > 0 ? Math.round(totalProgress / tasks.length) : 0;
    const totalDiv = document.createElement('div');
    totalDiv.className = 'total-progress';
    totalDiv.innerHTML = `<h3>Overall Progress: ${avgProgress}%</h3>`;
    progressList.appendChild(totalDiv);
}

function loadTaskSelect() {
    const taskSelect = document.getElementById('taskSelectProgress');
    tasks.forEach(task => {
        const option = document.createElement('option');
        option.value = task._id || task.id;
        option.textContent = task.text;
        taskSelect.appendChild(option);
    });
}

async function updateProgress() {
    const taskId = document.getElementById('taskSelectProgress').value;
    const progress = parseInt(document.getElementById('progressInput').value);
    
    const task = tasks.find(t => (t._id || t.id) == taskId);
    if (task && progress >= 0 && progress <= 100) {
        const wasCompleted = task.status === 'completed';
        task.progress = progress;
        task.updatedAt = new Date().toISOString();
        
        if (progress === 100 && !wasCompleted) {
            task.status = 'completed';
            // Show celebration
            showCompletionCelebration(task);
        }
        
        // Update in backend
        await updateTaskInBackend(task);
        
        localStorage.setItem('tasks', JSON.stringify(tasks));
        displayProgress();
        document.getElementById('progressInput').value = '';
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

function showCompletionCelebration(task) {
    // Create celebration overlay
    const celebration = document.createElement('div');
    celebration.className = 'celebration';
    celebration.style.display = 'flex';
    celebration.innerHTML = `
        <div class="congrats">
            <h1>🎉 Congratulations! 🎉</h1>
            <p style="font-size: 24px; color: #2d3748; margin: 20px 0;">You completed: <strong>${task.text}</strong></p>
            <div class="roses">🌹🌹🌹🌹🌹</div>
            <p style="font-size: 20px; color: #667eea; margin-top: 20px;">Stars Earned: ${'⭐'.repeat(getStars(task))}</p>
        </div>
    `;
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        celebration.remove();
    }, 5000);
}

function getStars(task) {
    if (task.priority === 'high') return 3;
    if (task.priority === 'medium') return 2;
    return 1;
}
