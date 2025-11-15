/**
 * Filters the languages based on input from user
 */
function filterLanguages() {
    // Recieve the search input value
    const input = document.getElementById('language-search-input').value.toLowerCase();
    
    // Get all languages (cards)
    const cards = document.querySelectorAll('.language-card');

    cards.forEach(card => {
        // Get the language name from the h3 tag
        const languageName = card.querySelector('h3').textContent.toLowerCase();
        
        // Check if the language name includes the search input text
        if (languageName.includes(input)) {
            // Show the card if it matches
            card.style.display = 'block';
        } else {
            // Hide the possible language(s) if it doesn't match to the user's input
            card.style.display = 'none';
        }
    });
}