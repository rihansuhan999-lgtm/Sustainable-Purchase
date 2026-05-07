// User-specific storage functions
const USERS_KEY = 'sustainable_users';

function getUsers() {
    return Storage.get(USERS_KEY, []);
}

function saveUsers(users) {
    return Storage.set(USERS_KEY, users);
}

function addUser(user) {
    const users = getUsers();
    users.push(user);
    return saveUsers(users);
}

function updateUser(userId, updates) {
    const users = getUsers();
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
        users[index] = { ...users[index], ...updates };
        return saveUsers(users);
    }
    return false;
}

function deleteUser(userId) {
    const users = getUsers();
    const filtered = users.filter(u => u.id !== userId);
    return saveUsers(filtered);
}

function getUserByEmail(email) {
    const users = getUsers();
    return users.find(u => u.email === email);
}

// Initialize demo users if none exist
function initDemoUsers() {
    const users = getUsers();
    if (users.length === 0) {
        const demoUsers = [
            {
                id: 1,
                name: 'Demo User',
                email: 'demo@example.com',
                password: 'demo123',
                points: 1250,
                createdAt: new Date().toISOString(),
                activities: [
                    { action: 'Compared 3 products', points: 30, timestamp: new Date().toISOString() },
                    { action: 'Purchased eco-friendly product', points: 100, timestamp: new Date().toISOString() }
                ]
            }
        ];
        saveUsers(demoUsers);
    }
}

// Initialize on load
initDemoUsers();