function handleLogin(event, category) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const passcode = document.getElementById('passcode').value;
    
    // Store user info in localStorage
    localStorage.setItem('username', username);
    localStorage.setItem('category', category);
    
    // Send login request to backend
    fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, passcode, category })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            localStorage.setItem('userId', data.userId);
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid credentials');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        // For demo purposes, allow login without backend
        window.location.href = 'dashboard.html';
    });
}
