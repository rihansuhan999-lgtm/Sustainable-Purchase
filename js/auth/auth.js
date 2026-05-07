// Authentication functions
function login(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateUserSession(user);
        return true;
    }
    return false;
}

function register(name, email, password) {
    const users = getUsers();
    
    if (users.find(u => u.email === email)) {
        return false;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        points: 0,
        createdAt: new Date().toISOString(),
        activities: []
    };
    
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateUserSession(newUser);
    return true;
}

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userSession');
    window.location.href = 'index.html';
}

function updateUserSession(user) {
    const session = {
        userId: user.id,
        name: user.name,
        email: user.email,
        loggedInAt: new Date().toISOString()
    };
    localStorage.setItem('userSession', JSON.stringify(session));
}