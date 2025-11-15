document.addEventListener('DOMContentLoaded', () => {
    const slideshowPlaceholder = document.querySelector('.slideshow-placeholder');
    const dotNavigation = document.querySelector('.dot-navigation');
    const images = Array.from(slideshowPlaceholder.querySelectorAll('img.slide')); // Collect images
    const dots = Array.from(dotNavigation.querySelectorAll('.dot')); 

    if (images.length === 0) return; // Exit if no images are present in host

    let currentSlide = 0; // Start at the first image index
    const slideInterval = 5000; // 5 seconds for auto-advance
    let slideshowTimer;

    /**
     * Core function here to show a specific slide.
     * @param {number} n The index of the slide to show.
     */
    function showSlide(n) {
        // Loop the slide index if it goes out of bounds
        if (n >= images.length) { 
            currentSlide = 0; 
        } else if (n < 0) { 
            currentSlide = images.length - 1; 
        } else {
            currentSlide = n;
        }

        // Hide all images
        images.forEach(img => {
            img.style.display = 'none';
        });
        // Deactivate 
        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Show the current image 
        images[currentSlide].style.display = 'block';
        dots[currentSlide].classList.add('active');
    }

    /**
     * Function to advance to the next slide.
     */
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    /**
     * Resets the auto-advance timer.
     */
    function resetTimer() {
        clearInterval(slideshowTimer);
        slideshowTimer = setInterval(nextSlide, slideInterval);
    }

    // Manual Control
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            // Reset the auto-advance timer on manual click
            resetTimer(); 
        });
    });

    // Start the slideshow and the auto-advance
    showSlide(currentSlide);
    resetTimer(); 
});

