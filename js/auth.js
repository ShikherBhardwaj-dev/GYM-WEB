/*
 * Authentication logic for login.html
 * Simulates login/signup using localStorage.
 */

// Form Toggling
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

showSignup.addEventListener("click", (e) => {
    e.preventDefault();
    loginForm.classList.remove("active-form");
    signupForm.classList.add("active-form");
});

showLogin.addEventListener("click", (e) => {
    e.preventDefault();
    signupForm.classList.remove("active-form");
    loginForm.classList.add("active-form");
});

// --- Sign Up Logic ---
signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Get values
    const username = document.getElementById("signupUsername").value;
    const plan = document.getElementById("signupPlan").value;
    
    // In a real app, you'd hash the password. We'll just store it.
    // WARNING: Never do this in a real application!
    const password = document.getElementById("signupPassword").value;

    // "Save" user to localStorage
    localStorage.setItem("getfit_user", username);
    localStorage.setItem("getfit_pass", password); // Again, very insecure, just for demo
    localStorage.setItem("getfit_plan", plan);
    localStorage.setItem("getfit_goals", JSON.stringify(["Run a 5K", "Increase cardio", "Bench press 150lbs"])); // Default goals
    localStorage.setItem("getfit_loggedIn", "true"); // Set logged in flag

    // Redirect to profile
    alert(`Account created for ${username}!`);
    window.location.href = "profile.html";
});

// --- Login Logic ---
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get values from form
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    // Get "saved" values from localStorage
    const savedUser = localStorage.getItem("getfit_user");
    const savedPass = localStorage.getItem("getfit_pass");

    if (username === savedUser && password === savedPass) {
        // Success
        localStorage.setItem("getfit_loggedIn", "true");
        alert(`Welcome back, ${username}!`);
        window.location.href = "profile.html";
    } else {
        // Failure
        alert("Invalid username or password. Please sign up if you don't have an account.");
    }
});