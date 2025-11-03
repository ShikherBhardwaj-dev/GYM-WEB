/*
 * This script runs when the profile page loads.
 * Its only job is to change the username.
 */

window.onload = function() {
    
    // 1. Get the username that was saved in sessionStorage
    let username = sessionStorage.getItem("loggedInUser");

    // 2. Check if a username was actually saved
    if (username) {
        
        // 3. Find the <h1> tag by its ID and change its text
        document.getElementById("usernameDisplay").textContent = username;
    }
    
    // If no username was saved, the page will just show "Alex Johnson"
};