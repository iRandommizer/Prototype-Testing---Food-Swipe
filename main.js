// =====================================================================
// 1. Global Variables and Constants
// =====================================================================
let currentIndex = 0;
let userPreferences = []; // Stores { locationName, preference: 1 (like) or -1 (nope) }
let isDragging = false;
let startX = 0;
let currentX = 0;
let startY = 0;
let currentY = 0;
let cardBeingDragged = null;
let isCardMinimized = false; // Tracks if the current card is minimized


// =====================================================================
// 2. Core UI Rendering Functions
// =====================================================================

/**
 * Creates a new card element based on location data.
 * @param {object} location - The location data object.
 * @returns {HTMLElement} The created card div element.
 */
function createCard(location) {
    const card = document.createElement('div');
    card.className = 'card';

    const imageTags = location.images.map(imageSrc => `<img src="${imageSrc}" class="card-image" alt="${location.name}">`).join('');
    const dotIndicators = location.images.map((_, index) => `<div class="dot ${index === 0 ? 'active' : ''}"></div>`).join('');

    card.innerHTML = `
        <div class="swipe-indicator like">✓ LIKE</div>
        <div class="swipe-indicator nope">✗ NOPE</div>
        <div class="swipe-indicator hide">HIDE</div>
        <div class="swipe-feedback-overlay"></div>
        <div class="card-content">
            <div class="card-image-container">
                <div class="card-images">
                    ${imageTags}
                </div>
                <div class="image-dots">
                    ${dotIndicators}
                </div>
                <div class="image-click-area"></div>
            </div>
            <div class="card-header">
                <h2 class="location-name">${location.name}</h2>
                <span class="location-price">${location.price}</span>
                <div class="location-tags">
                    ${location.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
            <p class="location-description">${location.description}</p>

            <div class="location-details">
                <div class="info-item">
                    <strong>Contact:</strong> <span class="info-text">${location.contact}</span>
                </div>
                <div class="info-item">
                    <strong>Address:</strong> <span class="info-text">${location.address}</span>
                </div>
            </div>
        </div>
        <div class="scroll-indicator-arrow"></div>
    `;

    return card;
}

/**
 * Renders the current card or shows results if all cards are swiped.
 */
function renderCards() {
    const cardStack = document.getElementById('cardStack');
    cardStack.innerHTML = ''; // Clear previous card

    if (currentIndex >= locations.length) {
        showResults();
        return;
    }

    const card = createCard(locations[currentIndex]);
    cardStack.appendChild(card);

    // Attach all necessary handlers and features to the new card
    addSwipeHandlers(card);
    setupImageNavigation(card, locations[currentIndex].images);
    setupScrollIndicator(card);

    // If the app was in a minimized state, the new card should also appear minimized
    if (isCardMinimized) {
        minimizeCard(card);
    }
}


// =====================================================================
// 3. Interaction Handlers (Drag & Swipe)
// =====================================================================

/**
 * Attaches mouse and touch event listeners for swiping to a card.
 * @param {HTMLElement} card - The card element to attach handlers to.
 */
function addSwipeHandlers(card) {
    card.addEventListener('mousedown', handleStart);
    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseup', handleEnd);
    card.addEventListener('mouseleave', handleEnd); // Crucial for when mouse leaves card area

    card.addEventListener('touchstart', handleStart);
    card.addEventListener('touchmove', handleMove);
    card.addEventListener('touchend', handleEnd);
}

/**
 * Handles the start of a drag/swipe gesture.
 * @param {Event} e - The mouse or touch event.
 */
function handleStart(e) {
    // If the card is minimized, clicking it should maximize, not drag
    if (isCardMinimized) {
        maximizeCard(e.currentTarget); // Maximize the card
        return; // Prevent dragging when minimized
    }

    isDragging = true;
    cardBeingDragged = e.currentTarget;
    cardBeingDragged.classList.add('dragging'); // Add dragging class for CSS
    startX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    startY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
    currentX = startX;
    currentY = startY;
}

/**
 * Handles the movement during a drag/swipe gesture.
 * @param {Event} e - The mouse or touch event.
 */
function handleMove(e) {
    if (!isDragging || isCardMinimized) return; // Don't drag if not dragging or if minimized

    e.preventDefault(); // Prevent scrolling on touch devices

    currentX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    currentY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;

    const deltaX = currentX - startX;
    const deltaY = currentY - startY;
    const rotation = deltaX * 0.1; // Slight rotation effect

    // Combine the base -50% centering with the drag deltas for smooth movement
    cardBeingDragged.style.transform = `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px)) rotate(${rotation}deg)`;

    // Update swipe indicators visibility
    const likeIndicator = cardBeingDragged.querySelector('.swipe-indicator.like');
    const nopeIndicator = cardBeingDragged.querySelector('.swipe-indicator.nope');
    const hideIndicator = cardBeingDragged.querySelector('.swipe-indicator.hide');

    // Hide all indicators first
    likeIndicator.classList.remove('visible');
    nopeIndicator.classList.remove('visible');
    hideIndicator.classList.remove('visible');

    // Show appropriate indicator based on drag direction and magnitude
    if (deltaY > 50 && Math.abs(deltaX) < 50) { // Downward drag for hide
        hideIndicator.classList.add('visible');
    } else if (deltaX > 20) { // Rightward drag for like
        likeIndicator.classList.add('visible');
    } else if (deltaX < -20) { // Leftward drag for nope
        nopeIndicator.classList.add('visible');
    }
}

/**
 * Handles the end of a drag/swipe gesture.
 * Determines if a swipe or minimize action occurred.
 * @param {Event} e - The mouse or touch event.
 */
function handleEnd(e) {
    if (!isDragging) return; // Only proceed if a drag was active

    isDragging = false;
    const currentCard = cardBeingDragged; // Local reference to the card
    const swipeFeedbackOverlay = currentCard.querySelector('.swipe-feedback-overlay');
    const deltaX = currentX - startX;
    const deltaY = currentY - startY;

    const swipeThreshold = 100; // Minimum horizontal drag for a swipe
    const minimizeThreshold = 150; // Minimum downward drag to minimize

    // Remove dragging class immediately to allow CSS transitions to apply
    currentCard.classList.remove('dragging');

    // Check for downward drag to minimize first
    if (deltaY > minimizeThreshold && Math.abs(deltaX) < swipeThreshold && !isCardMinimized) {
        minimizeCard(currentCard);
        // Hide all indicators
        currentCard.querySelector('.swipe-indicator.like').classList.remove('visible');
        currentCard.querySelector('.swipe-indicator.nope').classList.remove('visible');
        currentCard.querySelector('.swipe-indicator.hide').classList.remove('visible');
        cardBeingDragged = null; // Clear global reference
        return; // Exit as action is complete
    }

    // Check for horizontal swipe
    if (Math.abs(deltaX) > swipeThreshold) {
        const isLike = deltaX > 0;
        userPreferences.push({
            locationName: locations[currentIndex].name,
            preference: isLike ? 1 : -1
        });

        updateSwipeCounter(); // Update the counter badge
        updateUndoButtonVisibility(); // Show/hide undo button

        // Show the feedback overlay (green/red)
        if (isLike) {
            swipeFeedbackOverlay.classList.add('liked');
        } else {
            swipeFeedbackOverlay.classList.add('noped');
        }

        // Delay the card's actual swipe animation to allow overlay to show
        setTimeout(() => {
            currentCard.classList.add(isLike ? 'swiped-right' : 'swiped-left');

            // After the card's swipe animation completes, render the next card
            setTimeout(() => {
                currentIndex++;
                renderCards();
                cardBeingDragged = null; // Clear global reference
            }, 200); // Matches .card transition duration
        }, 100); // Overlay visible for 0.1s

    } else {
        // If not a successful swipe or minimize, reset card to center
        currentCard.style.transform = ''; // Clear inline transform
        // Hide all indicators
        currentCard.querySelector('.swipe-indicator.like').classList.remove('visible');
        currentCard.querySelector('.swipe-indicator.nope').classList.remove('visible');
        currentCard.querySelector('.swipe-indicator.hide').classList.remove('visible');
        cardBeingDragged = null; // Clear global reference
    }
}


// =====================================================================
// 4. Card-Specific Feature Functions
// =====================================================================

/**
 * Sets up image navigation (left/right clicks) for a card's image gallery.
 * @param {HTMLElement} cardElement - The card element.
 * @param {Array<string>} images - Array of image URLs for the card.
 */
function setupImageNavigation(cardElement, images) {
    // Hide dots and disable navigation if only one image
    if (images.length <= 1) {
        const dotsContainer = cardElement.querySelector('.image-dots');
        if (dotsContainer) {
            dotsContainer.style.display = 'none';
        }
        const clickArea = cardElement.querySelector('.image-click-area');
        if (clickArea) {
            clickArea.style.display = 'none'; // Hide the click area too
        }
        return;
    }

    const imageClickArea = cardElement.querySelector('.image-click-area');
    const cardImagesWrapper = cardElement.querySelector('.card-images');
    const dots = cardElement.querySelectorAll('.dot');
    let currentImageIndex = 0; // Local index for this card's images

    function updateImageDisplay() {
        cardImagesWrapper.style.transform = `translateX(-${currentImageIndex * 100}%)`;
        dots.forEach((dot, idx) => {
            if (idx === currentImageIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    imageClickArea.addEventListener('click', (e) => {
        // Prevent image navigation if the card is being dragged for a swipe
        if (isDragging) return;

        const rect = imageClickArea.getBoundingClientRect();
        const clickX = e.clientX - rect.left; // X position relative to the image container

        if (clickX < rect.width / 2) { // Click on left half
            currentImageIndex = Math.max(0, currentImageIndex - 1);
        } else { // Click on right half
            currentImageIndex = Math.min(images.length - 1, currentImageIndex + 1);
        }
        updateImageDisplay();
    });
}

/**
 * Manages the visibility of the scroll indicator arrow based on content overflow.
 * @param {HTMLElement} cardElement - The card element.
 */
function setupScrollIndicator(cardElement) {
    const cardContent = cardElement.querySelector('.card-content');
    const scrollIndicator = cardElement.querySelector('.scroll-indicator-arrow');

    if (!cardContent || !scrollIndicator) return;

    const toggleArrowVisibility = () => {
        // Only show if content is actually scrollable AND not at the bottom
        if (cardContent.scrollHeight > cardContent.clientHeight) {
            const isAtBottom = cardContent.scrollTop + cardContent.clientHeight >= cardContent.scrollHeight - 1; // Small tolerance
            if (isAtBottom) {
                scrollIndicator.classList.remove('visible');
            } else {
                scrollIndicator.classList.add('visible');
            }
        } else {
            // Content is not scrollable, always hide
            scrollIndicator.classList.remove('visible');
        }
    };

    // Initial check when the card is rendered (with a small timeout for layout calculation)
    setTimeout(toggleArrowVisibility, 50);

    // Listen for scroll events on the content area to update visibility
    cardContent.addEventListener('scroll', toggleArrowVisibility);
}

/**
 * Minimizes the given card element.
 * @param {HTMLElement} cardElement - The card element to minimize.
 */
function minimizeCard(cardElement) {
    isCardMinimized = true;
    cardElement.classList.add('minimized');

    // Hide the undo button when card is minimized
    document.getElementById('undoBtn').style.display = 'none';

    // Remove swipe event listeners to prevent dragging when minimized
    cardElement.removeEventListener('mousedown', handleStart);
    cardElement.removeEventListener('mousemove', handleMove);
    cardElement.removeEventListener('mouseup', handleEnd);
    cardElement.removeEventListener('mouseleave', handleEnd);
    cardElement.removeEventListener('touchstart', handleStart);
    cardElement.removeEventListener('touchmove', handleMove);
    cardElement.removeEventListener('touchend', handleEnd);

    // Add a dedicated click/touchend handler for maximizing
    // This is added here and removed in maximizeCard to ensure it only fires when minimized
    cardElement.addEventListener('click', handleMinimizedCardClick);
    cardElement.addEventListener('touchend', handleMinimizedCardClick);
}

/**
 * Maximizes the given card element.
 * @param {HTMLElement} cardElement - The card element to maximize.
 */
function maximizeCard(cardElement) {
    // Add expanding class for smooth transition (if you have CSS for it)
    cardElement.classList.add('expanding');

    // Show the undo button again (if there are actions to undo)
    updateUndoButtonVisibility();

    // Use requestAnimationFrame for smooth visual updates before state change
    requestAnimationFrame(() => {
        isCardMinimized = false;
        cardElement.classList.remove('minimized');

        // After transition completes, clean up and re-enable interactions
        setTimeout(() => {
            cardElement.classList.remove('expanding');
            cardElement.style.transform = ''; // Reset inline transform

            // Remove the specific click handler for minimized state
            cardElement.removeEventListener('click', handleMinimizedCardClick);
            cardElement.removeEventListener('touchend', handleMinimizedCardClick);

            // Re-add general swipe handlers
            addSwipeHandlers(cardElement);

            // Re-evaluate scroll indicator visibility after maximizing
            setupScrollIndicator(cardElement);
        }, 400); // This delay should match the 'transition' duration for .card.minimized
    });
}

/**
 * Handles clicks on a minimized card to maximize it.
 * @param {Event} e - The click/touch event.
 */
function handleMinimizedCardClick(e) {
    e.preventDefault(); // Prevent default browser behavior (like potential scrolling)
    e.stopPropagation(); // Stop event from bubbling up to parent elements

    // Ensure we only maximize if it's truly in a minimized state and not during a drag attempt
    if (isCardMinimized && e.currentTarget.classList.contains('minimized')) {
        maximizeCard(e.currentTarget);
    }
}


// =====================================================================
// 5. App Logic / State Management
// =====================================================================

/**
 * Displays the results screen when all cards are swiped.
 */
function showResults() {
    let totalScore = userPreferences.reduce((sum, pref) => sum + pref.preference, 0);

    document.getElementById('results').classList.add('show');
    document.getElementById('groupScore').textContent = totalScore > 0 ? `+${totalScore}` : totalScore;
}

/**
 * Updates the counter badge for likes/swipes.
 */
function updateSwipeCounter() {
    const totalLikes = userPreferences.filter(pref => pref.preference === 1).length;
    document.getElementById('likeCounter').textContent = totalLikes;
}

/**
 * Undoes the last swipe action.
 */
function undoLastAction() {
    // Cannot undo if no preferences or if we're at the first card
    if (userPreferences.length === 0 || currentIndex === 0) {
        return;
    }

    // Remove the last preference
    userPreferences.pop();

    // Go back to the previous card
    currentIndex--;

    // Update counter and undo button visibility
    updateSwipeCounter();
    updateUndoButtonVisibility();

    // Re-render the previous card
    renderCards();
}

/**
 * Controls the visibility of the undo button.
 */
function updateUndoButtonVisibility() {
    const undoBtn = document.getElementById('undoBtn');
    if (userPreferences.length > 0) {
        undoBtn.style.display = 'flex'; // Show button
    } else {
        undoBtn.style.display = 'none'; // Hide button
    }
}


// =====================================================================
// 6. Initialization
// =====================================================================

window.onload = function () {
    // Initial rendering of the first card
    renderCards();

    // Event listener for the "Swipe Again" button on the results screen
    document.getElementById('restartBtn').addEventListener('click', function () {
        currentIndex = 0; // Reset card index
        userPreferences = []; // Clear preferences
        document.getElementById('results').classList.remove('show'); // Hide results screen
        document.getElementById('likeCounter').textContent = '0'; // Reset counter
        updateUndoButtonVisibility(); // Hide undo button
        isCardMinimized = false; // Ensure card starts maximized on restart
        renderCards(); // Render the first card again
    });

    // Event listener for the Undo button
    document.getElementById('undoBtn').addEventListener('click', undoLastAction);

    // Apply 'active' class to the Leaderboard nav item for demonstration
    const leaderboardNavItem = document.getElementById('leaderboardNavItem');
    if (leaderboardNavItem) {
        leaderboardNavItem.classList.add('active');
    }
};