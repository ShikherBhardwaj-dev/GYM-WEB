// --- Get Form Elements ---
// We get these once when the script loads
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

// --- Toggle Logic ---
// Add click event to the "Create an Account" link
showSignup.addEventListener("click", function(e) {
    e.preventDefault(); // Stop the link from jumping
    loginForm.classList.remove("active-form");
    signupForm.classList.add("active-form");
});

// Add click event to the "Login" link
showLogin.addEventListener("click", function(e) {
    e.preventDefault(); // Stop the link from jumping
    signupForm.classList.remove("active-form");
    loginForm.classList.add("active-form");
});


// --- Login Function (UPDATED) ---
function login() {
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    // Get the saved data from sessionStorage
    let savedUser = sessionStorage.getItem("savedUser");
    let savedPass = sessionStorage.getItem("savedPass");

    if (username == "") {
        alert("Please Enter Username");
    } else if (password == "") {
        alert("Please Enter Password");
    
    // NEW CHECK: See if the username and password match the saved ones
    } else if (username == savedUser && password == savedPass) {
        
        // Success! Save the username for the profile page
        sessionStorage.setItem("loggedInUser", username);
        // Go to the profile page
        window.location.href = "profile.html"; 

    } else {
        // If they don't match, or no account exists
        alert("Invalid username or password. Please try again or sign up.");
    }
}

// --- Signup Function (UPDATED) ---
function signup() {
    let username = document.getElementById("signupUsername").value;
    let pass1 = document.getElementById("signupPassword").value;
    let pass2 = document.getElementById("confirmPassword").value;

    if (username == "") {
        alert("Please Enter a Username");
    } else if (pass1 == "") {
        alert("Please Enter a Password");
    } else if (pass1 != pass2) {
        alert("Passwords do not match!");
    } else {
        // NEW: Save the new username and password
        sessionStorage.setItem("savedUser", username);
        sessionStorage.setItem("savedPass", pass1);

        // If everything is okay, show an alert
        // and then send them to the login form
        alert("Account created! Please log in.");
        
        // Switch back to the login form
        signupForm.classList.remove("active-form");
        loginForm.classList.add("active-form");
    }
}