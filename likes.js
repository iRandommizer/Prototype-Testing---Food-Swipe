// Load shared data when page loads
loadSharedData();

function renderLikesPage() {
    const results = getGroupConsensusResults();
    const likesContent = document.getElementById('likesContent');
    
    if (results.length === 0) {
        // ... no results content
        return;
    }
    
    likesContent.innerHTML = `
        <div class="category-section">
            <h3 class="category-title">Locations (${results.length} top picks)</h3>
            <div class="location-grid">
                ${results.map((result, index) => createLocationCard(result, index)).join('')}
            </div>
        </div>
    `;
}



function createLocationCard(result, index) {
    const location = result.location;
    const score = result.score;
    const likes = result.likes;
    
    let badgeClass = '';
    let badgeContent = '';
    
    if (index === 0) { // First item (top pick)
        badgeClass = 'crown';
        badgeContent = `<img src="img/Crown Icon.svg" alt="Crown" class="crown-icon">`; // Or your custom SVG
    } else {
        // Always use red heart with actual score
        badgeClass = 'heart';
        const displayScore = score < 0 ? score : score; // Show negative sign for negative, no plus for positive
        badgeContent = `<svg class="heart-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg><span class="score-number">${displayScore}</span>`;
    }

    const imageUrl = location.images && location.images.length > 0 && location.images[0]
        ? location.images[0] 
        : 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&h=120&fit=crop&crop=center';
    
    return `
        <div class="location-card">
            <div class="image-container">
                <img src="${imageUrl}" 
                     alt="${location.name}" 
                     class="location-card-image" 
                     onerror="this.src='https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&h=120&fit=crop&crop=center';">
            </div>
            <div class="vote-badge ${badgeClass}">${badgeContent}</div>
            <div class="location-card-distance">${result.distance}km</div>
            <div class="location-card-overlay">
                <div class="location-card-name">${location.name}</div>
                <div class="location-card-price">${location.price}</div>
            </div>
        </div>
    `;
}


// Navigation
document.getElementById('mapNavItem').addEventListener('click', function() {
    window.location.href = 'food_swipe.html';
});

// Initialize page
window.onload = function() {
    renderLikesPage();
};