// Shared data that both pages need
let sharedGroupPreferences = {};
let sharedUserPreferences = [];

// Load data from localStorage or initialize
function loadSharedData() {
    const savedGroupData = localStorage.getItem('groupPreferences');
    const savedUserData = localStorage.getItem('userPreferences');
    
    if (savedGroupData) {
        sharedGroupPreferences = JSON.parse(savedGroupData);
    }
    if (savedUserData) {
        sharedUserPreferences = JSON.parse(savedUserData);
    }
}

// Save data to localStorage
function saveSharedData() {
    localStorage.setItem('groupPreferences', JSON.stringify(sharedGroupPreferences));
    localStorage.setItem('userPreferences', JSON.stringify(sharedUserPreferences));
}

// Get group consensus results with corrected ranking algorithm
function getGroupConsensusResults() {
    const results = [];
    
    locations.forEach(location => {
        const userVote = sharedUserPreferences.find(pref => pref.locationName === location.name);
        const groupVotes = sharedGroupPreferences[location.id] || {};
        
        if (userVote || Object.keys(groupVotes).length > 0) {
            let totalScore = 0;
            let voteCount = 0;
            let likes = 0;
            let dislikes = 0;
            
            // Add user vote
            if (userVote) {
                totalScore += userVote.preference;
                voteCount++;
                if (userVote.preference > 0) likes++;
                else dislikes++;
            }
            
            // Add group votes
            Object.values(groupVotes).forEach(vote => {
                totalScore += vote;
                voteCount++;
                if (vote > 0) likes++;
                else dislikes++;
            });
            
            // Generate random distance (1-5km)
            const distance = Math.floor(Math.random() * 5) + 1;
            
            results.push({
                location: location,
                score: totalScore, // This is the net score (-1 for dislike, +1 for like)
                voteCount: voteCount,
                likes: likes,
                dislikes: dislikes,
                distance: distance,
                consensus: totalScore > 0 ? 'liked' : 'disliked'
            });
        }
    });
    
    // CORRECTED: Rank by net score first, then by distance, then by fewer dislikes
    return results
        .sort((a, b) => {
            // 1. First: Highest net score (total score)
            if (a.score !== b.score) {
                return b.score - a.score;
            }
            
            // 2. Second: If tied by score, prioritize nearer distance
            if (a.distance !== b.distance) {
                return a.distance - b.distance;
            }
            
            // 3. Third: If tied by score and distance, prioritize fewer dislikes
            return a.dislikes - b.dislikes;
        })
        .slice(0, 10); // Only show top 10
}