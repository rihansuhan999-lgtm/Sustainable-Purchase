function getCurrentUser() {
    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
}

function isLoggedIn() {
    return getCurrentUser() !== null;
}

function getUserPoints() {
    const user = getCurrentUser();
    return user ? user.points || 0 : 0;
}

function updateUserPoints(points) {
    const user = getCurrentUser();
    if (user) {
        user.points = (user.points || 0) + points;
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Update in users array
        const users = getUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex] = user;
            saveUsers(users);
        }
    }
}

function addUserActivity(activity) {
    const user = getCurrentUser();
    if (user) {
        if (!user.activities) user.activities = [];
        user.activities.unshift({
            ...activity,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 10 activities
        if (user.activities.length > 10) user.activities.pop();
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Update in users array
        const users = getUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex] = user;
            saveUsers(users);
        }
    }
}