/*
 * ========================================================
 * COMPLETE, UPDATED SCRIPT FOR profile.html
 * (Replaces your old profile.js)
 * ========================================================
 */

// --- 1. Check Login Status (Security) ---
(function checkLogin() {
    const isLoggedIn = localStorage.getItem("getfit_loggedIn");
    if (isLoggedIn !== "true") {
        alert("You must be logged in to view this page.");
        window.location.href = "login.html";
    }
})();

// --- 2. Page Load: Populate All Data ---
document.addEventListener("DOMContentLoaded", () => {
    // Populate Header & Avatar
    populateProfileHeader();
    populateAvatar();

    // Populate Widgets
    populateMembershipWidget();
    populateGoalsWidget();
    populateInfoWidget();
    populatePRWidget();
    populateMeasurementWidget();

    // --- 3. Add All Event Listeners ---
    
    // Nav Log Out
    const logoutButton = document.getElementById("logoutButton");
    if (logoutButton) logoutButton.addEventListener("click", logOut);
    
    // Avatar Modal
    const avatarModal = document.getElementById("avatarModal");
    const openAvatarModal = document.getElementById("openAvatarModal");
    const closeAvatarModal = document.getElementById("closeAvatarModal");
    const avatarUpload = document.getElementById("avatarUpload");

    openAvatarModal.addEventListener("click", () => avatarModal.style.display = "block");
    closeAvatarModal.addEventListener("click", () => avatarModal.style.display = "none");
    avatarUpload.addEventListener("change", handleAvatarUpload);

    // Goals Modal
    const goalsModal = document.getElementById("goalsModal");
    const editGoalsLink = document.getElementById("editGoalsLink");
    const closeGoalsModal = document.getElementById("closeGoalsModal");
    const saveGoalsButton = document.getElementById("saveGoalsButton");
    
    editGoalsLink.addEventListener("click", openGoalsModal);
    closeGoalsModal.addEventListener("click", () => goalsModal.style.display = "none");
    saveGoalsButton.addEventListener("click", saveGoals);

    // Plan Modal
    const planModal = document.getElementById("planModal");
    const managePlanLink = document.getElementById("managePlanLink");
    const closePlanModal = document.getElementById("closePlanModal");
    const savePlanButton = document.getElementById("savePlanButton");

    managePlanLink.addEventListener("click", openPlanModal);
    closePlanModal.addEventListener("click", () => planModal.style.display = "none");
    savePlanButton.addEventListener("click", savePlan);

    // NEW: Personal Info Modal
    const infoModal = document.getElementById("infoModal");
    const editInfoLink = document.getElementById("editInfoLink");
    const closeInfoModal = document.getElementById("closeInfoModal");
    const saveInfoButton = document.getElementById("saveInfoButton");
    
    editInfoLink.addEventListener("click", openInfoModal);
    closeInfoModal.addEventListener("click", () => infoModal.style.display = "none");
    saveInfoButton.addEventListener("click", saveInfo);

    // NEW: PRs Modal
    const prModal = document.getElementById("prModal");
    const editPRsLink = document.getElementById("editPRsLink");
    const closePRModal = document.getElementById("closePRModal");
    const savePRsButton = document.getElementById("savePRsButton");

    editPRsLink.addEventListener("click", openPRModal);
    closePRModal.addEventListener("click", () => prModal.style.display = "none");
    savePRsButton.addEventListener("click", savePRs);

    // NEW: Body Measurement Modal
    const measurementModal = document.getElementById("measurementModal");
    const editMeasurementLink = document.getElementById("editMeasurementLink");
    const closeMeasurementModal = document.getElementById("closeMeasurementModal");
    const saveMeasurementButton = document.getElementById("saveMeasurementButton");
    
    editMeasurementLink.addEventListener("click", openMeasurementModal);
    closeMeasurementModal.addEventListener("click", () => measurementModal.style.display = "none");
    saveMeasurementButton.addEventListener("click", saveMeasurements);

    // Close modal if clicking outside
    window.addEventListener("click", (e) => {
        if (e.target == goalsModal) goalsModal.style.display = "none";
        if (e.target == planModal) planModal.style.display = "none";
        if (e.target == avatarModal) avatarModal.style.display = "none";
        if (e.target == infoModal) infoModal.style.display = "none";
        if (e.target == prModal) prModal.style.display = "none";
        if (e.target == measurementModal) measurementModal.style.display = "none";
    });
});


// --- 4. Data Population Functions ---

function populateProfileHeader() {
    const username = localStorage.getItem("getfit_user") || "User";
    document.getElementById("profileUsername").textContent = username;
}

function populateAvatar() {
    const avatarImg = document.getElementById("profileAvatarImg");
    const savedAvatar = localStorage.getItem("getfit_avatar");

    if (savedAvatar) {
        avatarImg.src = savedAvatar;
    } else {
        // Use a default placeholder
        avatarImg.src = "https://i.stack.imgur.com/l60Hf.png"; // Simple placeholder
    }
}

function populateMembershipWidget() {
    const plan = localStorage.getItem("getfit_plan") || "Basic Package";
    document.getElementById("profilePlanName").textContent = plan;
    document.getElementById("profileBillingDate").textContent = "28 Nov, 2025"; 
}

function populateGoalsWidget() {
    const goalsList = document.getElementById("goalsList");
    const goals = JSON.parse(localStorage.getItem("getfit_goals")) || [];
    
    goalsList.innerHTML = ""; 
    if (goals.length === 0) {
        goalsList.innerHTML = "<li>No goals set. Click 'Edit Goals' to add some!</li>";
        return;
    }
    goals.forEach(goal => {
        const li = document.createElement("li");
        li.innerHTML = `<i class="fa-solid fa-check-circle"></i> <span>${goal}</span>`;
        goalsList.appendChild(li);
    });
}

function populateInfoWidget() {
    const height = localStorage.getItem("getfit_height") || "--";
    const weight = localStorage.getItem("getfit_weight") || "--";
    const age = localStorage.getItem("getfit_age") || "--";

    document.getElementById("statHeight").textContent = height;
    document.getElementById("statWeight").textContent = weight;
    document.getElementById("statAge").textContent = age;
}

function populatePRWidget() {
    const prList = document.getElementById("prList");
    const prs = JSON.parse(localStorage.getItem("getfit_prs")) || {};
    
    prList.innerHTML = "";
    const prOrder = ["Bench Press", "Squat", "Deadlift"]; // Define order

    let hasPRs = false;
    prOrder.forEach(name => {
        if (prs[name]) {
            const li = document.createElement("li");
            li.innerHTML = `<span>${name}</span> <span>${prs[name]} kg</span>`;
            prList.appendChild(li);
            hasPRs = true;
        }
    });

    if (!hasPRs) {
        prList.innerHTML = "<li>No PRs logged. Click 'Update' to add them!</li>";
    }
}

function populateMeasurementWidget() {
    const chest = localStorage.getItem("getfit_chest") || "--";
    const waist = localStorage.getItem("getfit_waist") || "--";
    const hips = localStorage.getItem("getfit_hips") || "--";

    document.getElementById("statChest").textContent = chest;
    document.getElementById("statWaist").textContent = waist;
    document.getElementById("statHips").textContent = hips;
}


// --- 5. Modal & Update Functions ---

// Avatar
function handleAvatarUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Check file size (e.g., limit to 1MB)
    if (file.size > 1 * 1024 * 1024) {
        alert("File is too large! Please choose an image under 1MB.");
        return;
    }

    const reader = new FileReader();
    
    reader.onloadend = () => {
        // The result is a Base64 string
        const base64String = reader.result;
        
        // Save to localStorage
        localStorage.setItem("getfit_avatar", base64String);
        
        // Update image on page
        document.getElementById("profileAvatarImg").src = base64String;
        
        // Close modal
        document.getElementById("avatarModal").style.display = "none";
    };
    
    reader.onerror = () => {
        alert("Error reading file.");
    };

    // Read the file as a Data URL (Base64)
    reader.readAsDataURL(file);
}

// Goals
function openGoalsModal() {
    const goals = JSON.parse(localStorage.getItem("getfit_goals")) || [];
    document.getElementById("goalsTextarea").value = goals.join("\n");
    document.getElementById("goalsModal").style.display = "block";
}

function saveGoals() {
    const goalsTextarea = document.getElementById("goalsTextarea").value;
    const goalsArray = goalsTextarea.split("\n")
                                    .map(goal => goal.trim())
                                    .filter(goal => goal.length > 0);

    localStorage.setItem("getfit_goals", JSON.stringify(goalsArray));
    populateGoalsWidget();
    document.getElementById("goalsModal").style.display = "none";
}

// Plan
function openPlanModal() {
    const currentPlan = localStorage.getItem("getfit_plan") || "Basic Package";
    document.getElementById("planSelect").value = currentPlan;
    document.getElementById("planModal").style.display = "block";
}

function savePlan() {
    const newPlan = document.getElementById("planSelect").value;
    localStorage.setItem("getfit_plan", newPlan);
    populateMembershipWidget();
    document.getElementById("planModal").style.display = "none";
}

// Personal Info
function openInfoModal() {
    document.getElementById("infoHeight").value = localStorage.getItem("getfit_height") || "";
    document.getElementById("infoWeight").value = localStorage.getItem("getfit_weight") || "";
    document.getElementById("infoAge").value = localStorage.getItem("getfit_age") || "";
    document.getElementById("infoModal").style.display = "block";
}

function saveInfo() {
    const height = document.getElementById("infoHeight").value;
    const weight = document.getElementById("infoWeight").value;
    const age = document.getElementById("infoAge").value;

    localStorage.setItem("getfit_height", height);
    localStorage.setItem("getfit_weight", weight);
    localStorage.setItem("getfit_age", age);

    populateInfoWidget();
    document.getElementById("infoModal").style.display = "none";
}

// Personal Records (PRs)
function openPRModal() {
    const prs = JSON.parse(localStorage.getItem("getfit_prs")) || {};
    document.getElementById("prBench").value = prs["Bench Press"] || "";
    document.getElementById("prSquat").value = prs["Squat"] || "";
    document.getElementById("prDeadlift").value = prs["Deadlift"] || "";
    document.getElementById("prModal").style.display = "block";
}

function savePRs() {
    const prs = {
        "Bench Press": document.getElementById("prBench").value,
        "Squat": document.getElementById("prSquat").value,
        "Deadlift": document.getElementById("prDeadlift").value
    };

    // Filter out empty values
    const cleanPRs = {};
    for (const key in prs) {
        if (prs[key]) {
            cleanPRs[key] = prs[key];
        }
    }

    localStorage.setItem("getfit_prs", JSON.stringify(cleanPRs));
    populatePRWidget();
    document.getElementById("prModal").style.display = "none";
}

// Body Measurements
function openMeasurementModal() {
    document.getElementById("inputChest").value = localStorage.getItem("getfit_chest") || "";
    document.getElementById("inputWaist").value = localStorage.getItem("getfit_waist") || "";
    document.getElementById("inputHips").value = localStorage.getItem("getfit_hips") || "";
    document.getElementById("measurementModal").style.display = "block";
}

function saveMeasurements() {
    const chest = document.getElementById("inputChest").value;
    const waist = document.getElementById("inputWaist").value;
    const hips = document.getElementById("inputHips").value;

    localStorage.setItem("getfit_chest", chest);
    localStorage.setItem("getfit_waist", waist);
    localStorage.setItem("getfit_hips", hips);

    populateMeasurementWidget();
    document.getElementById("measurementModal").style.display = "none";
}

// --- 6. Logout Function ---
function logOut() {
    if (confirm("Are you sure you want to log out?")) {
        // Clear all session data
        localStorage.removeItem("getfit_loggedIn");
        localStorage.removeItem("getfit_user");
        localStorage.removeItem("getfit_pass");
        localStorage.removeItem("getfit_plan");
        localStorage.removeItem("getfit_goals");
        
        // Clear new data
        localStorage.removeItem("getfit_avatar");
        localStorage.removeItem("getfit_height");
        localStorage.removeItem("getfit_weight");
        localStorage.removeItem("getfit_age");
        localStorage.removeItem("getfit_prs");

        // NEW: Clear measurement data
        localStorage.removeItem("getfit_chest");
        localStorage.removeItem("getfit_waist");
        localStorage.removeItem("getfit_hips");
        
        window.location.href = "Gym..html";
    }
}