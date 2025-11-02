// --- Check Login Status on Page Load ---
document.addEventListener("DOMContentLoaded", () => {
    const isLoggedIn = localStorage.getItem("getfit_loggedIn");

    if (isLoggedIn === "true") {
        // User is logged in
        document.getElementById("navJoinBtn").style.display = "none";
        document.getElementById("navProfileBtn").style.display = "inline-block";
        document.getElementById("navLogoutBtn").style.display = "inline-block";
    } else {
        // User is logged out
        document.getElementById("navJoinBtn").style.display = "inline-block";
        document.getElementById("navProfileBtn").style.display = "none";
        document.getElementById("navLogoutBtn").style.display = "none";
    }

    // Add logout functionality to the button
    const logoutBtn = document.getElementById("navLogoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            if (confirm("Are you sure you want to log out?")) {
                localStorage.removeItem("getfit_loggedIn");
                // Reload the page to update nav
                window.location.reload(); 
            }
        });
    }
});

// --- Your existing functions below ---
function home(){
    // ...
}
// ... rest of your functions
function home(){
    document.getElementById("homes").style.color="rgb(20, 251, 20)";
    document.getElementById("plans").style.color="white";
    document.getElementById("contacts").style.color="white";
    document.getElementById("blogs").style.color="white";
    document.getElementById("programs").style.color="white";

}

function program(){
    document.getElementById("homes").style.color="white";
    document.getElementById("plans").style.color="white";
    document.getElementById("contacts").style.color="white";
    document.getElementById("blogs").style.color="white";
    document.getElementById("programs").style.color="rgb(20, 251, 20)";

}
function plan(){
    document.getElementById("homes").style.color="white";
    document.getElementById("plans").style.color="rgb(20, 251, 20)";
    document.getElementById("contacts").style.color="white";
    document.getElementById("blogs").style.color="white";
    document.getElementById("programs").style.color="white";

}
function blog(){
    document.getElementById("homes").style.color="white";
    document.getElementById("plans").style.color="white";
    document.getElementById("contacts").style.color="white";
    document.getElementById("blogs").style.color="rgb(20, 251, 20)";
    document.getElementById("programs").style.color="white";

}
function contact(){
    document.getElementById("homes").style.color="white";
    document.getElementById("plans").style.color="white";
    document.getElementById("contacts").style.color="rgb(20, 251, 20)";
    document.getElementById("blogs").style.color="white";
    document.getElementById("programs").style.color="white";

}

// submit

function submit(){
    let name = document.getElementById("name");
    let number = document.getElementById("number");

    if(name.value == ""){
        alert("Please Enter Name")
    }else if(number.value == ""){
        alert("Please Enter Number")
    }else{
        alert("Thanks For Join : " + name.value)
    }
}