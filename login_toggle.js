document.addEventListener('DOMContentLoaded', () => {
    const loginToggleBtn = document.getElementById('login-toggle-btn');
    const signupToggleBtn = document.getElementById('signup-toggle-btn');
    const signupFields = document.querySelectorAll('.signup-field');
    const authSubmitBtn = document.getElementById('auth-submit-btn');
    const authForm = document.querySelector('.auth-form');

    let currentMode = 'login'; // Tracking of specfic mode, whether that is 'login' or 'sign-up'

    /**
     * Updates the UI to reflect the current authentication mode.
     */
    function updateUIMode() {
        // Update toggle button styles
        loginToggleBtn.classList.remove('active');
        signupToggleBtn.classList.remove('active');

        if (currentMode === 'login') {
            loginToggleBtn.classList.add('active');
            authSubmitBtn.textContent = 'Login';
            authSubmitBtn.setAttribute('data-mode', 'login'); // Add data-mode for submit button
            signupFields.forEach(field => {
                field.classList.add('hidden');
                field.querySelector('input, textarea').removeAttribute('required'); // Make signup fields not required when hidden
            });
        } else { // currentMode === 'signup'
            signupToggleBtn.classList.add('active');
            authSubmitBtn.textContent = 'Sign Up';
            authSubmitBtn.setAttribute('data-mode', 'signup'); // Add data-mode for submit button
            signupFields.forEach(field => {
                field.classList.remove('hidden');
                field.querySelector('input, textarea').setAttribute('required', 'required'); // Make signup fields required
            });
        }
    }

    // --- Event Listeners ---
    loginToggleBtn.addEventListener('click', () => {
        currentMode = 'login';
        updateUIMode();
    });

    signupToggleBtn.addEventListener('click', () => {
        currentMode = 'signup';
        updateUIMode();
    });

    // --- Form Submission Handler ---
    window.handleAuthSubmit = function(event) {
        event.preventDefault(); // Prevent default form submission

        const formMode = authSubmitBtn.getAttribute('data-mode'); 

        // Basic validation for user
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const termsAccepted = document.getElementById('terms').checked;

        if (!email || !password || !termsAccepted) {
            alert("⚠️ Please fill in all required fields and accept the terms.");
            return false;
        }

        if (formMode === 'signup') {
            const name = document.getElementById('name').value;
            const username = document.getElementById('username').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (!name || !username || !confirmPassword) {
                alert("⚠️ Please fill in all required fields for Sign Up.");
                return false;
            }
            if (password !== confirmPassword) {
                alert("⚠️ Passwords do not match!");
                return false;
            }
            alert(`✅ Welcome, ${name}! You have successfully signed up. (Email: ${email})`);
        } else { // Login mode
            alert(`✅ Welcome back! You have successfully logged in. (Email: ${email})`);
        }
        
        // Clear the form after submission
        event.target.reset();
        
        // Reset to login mode after successful signup/login
        currentMode = 'login';
        updateUIMode();

        return false; // Prevent actual form submission
    };

    // Initialize UI on page load
    updateUIMode();
});