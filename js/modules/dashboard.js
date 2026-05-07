function loadDashboard() {
    const user = getCurrentUser();
    
    if (!user) return;
    
    // Update stats
    document.getElementById('total-points').textContent = user.points || 0;
    document.getElementById('products-compared').textContent = user.productsCompared || 0;
    document.getElementById('carbon-saved').textContent = `${user.carbonSaved || 0} kg`;
    
    // Load activities
    const activities = user.activities || [];
    const activityList = document.getElementById('activity-list');
    
    if (activityList) {
        if (activities.length === 0) {
            activityList.innerHTML = '<p>No activities yet. Start comparing products!</p>';
        } else {
            activityList.innerHTML = activities.map(activity => `
                <div class="activity-item">
                    <span>${activity.action}</span>
                    <span class="activity-date">${new Date(activity.timestamp).toLocaleDateString()}</span>
                </div>
            `).join('');
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', loadDashboard);