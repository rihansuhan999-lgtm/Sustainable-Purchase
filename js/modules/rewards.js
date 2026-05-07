function loadRewards() {
    const pointsSpan = document.getElementById('points-balance');
    if (pointsSpan) {
        const points = getUserPoints();
        pointsSpan.textContent = points;
    }
    
    // Add redeem functionality
    document.querySelectorAll('.btn-redeem').forEach(btn => {
        btn.addEventListener('click', () => {
            const pointsNeeded = parseInt(btn.dataset.points);
            redeemReward(pointsNeeded);
        });
    });
}

function redeemReward(pointsNeeded) {
    const currentPoints = getUserPoints();
    
    if (currentPoints >= pointsNeeded) {
        updateUserPoints(-pointsNeeded);
        addUserActivity({
            action: `Redeemed reward for ${pointsNeeded} points`,
            points: -pointsNeeded
        });
        showSuccess(`Successfully redeemed! You earned a reward.`);
        loadRewards(); // Refresh display
    } else {
        showError(`You need ${pointsNeeded - currentPoints} more points for this reward!`);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', loadRewards);