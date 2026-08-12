window.addEventListener("DOMContentLoaded", function () {
   
    var welcomeContainer = document.getElementById("welcome-message");
    
    if (welcomeContainer) {
        var userName = prompt("Welcome to Egg System! Please enter your name:");
        
        if (userName && userName.trim() !== "") {
            welcomeContainer.textContent = "Hello, " + userName + "! Welcome to the Egg Management System.";
        } else {
            welcomeContainer.textContent = "Hello, Guest! Welcome to the Egg Management System.";
        }
    }
});


window.addEventListener("DOMContentLoaded", function () {
    var contactForm = document.getElementById("farmContactForm");
    var errorMessage = document.getElementById("error-message");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            var nameInput = document.getElementById("name").value.trim();
            var emailInput = document.getElementById("email").value.trim();

            // Clear previous error messages
            errorMessage.textContent = "";
            errorMessage.style.color = "red";

            // Check if required fields are blank
            if (nameInput === "" || emailInput === "") {
                event.preventDefault(); // Stop form from submitting
                errorMessage.textContent = "Error: Please fill in all required fields (Name and Email).";
            }
        });
    }
});


function toggleFarmDetails() {
    var infoBox = document.getElementById("extraInfo");
    var toggleBtn = document.getElementById("toggleBtn");

    if (infoBox.style.display === "none" || infoBox.style.display === "") {
        infoBox.style.display = "block";
        toggleBtn.textContent = "Hide Farm Details";
    } else {
        infoBox.style.display = "none";
        toggleBtn.textContent = "Show Extra Farm Details";
    }
}


function changeThemeColor() {
    var mainArea = document.querySelector("main");
    var currentColor = mainArea.style.backgroundColor;

    if (currentColor === "rgb(232, 245, 233)" || currentColor === "#e8f5e9") {
        mainArea.style.backgroundColor = "#ffffff"; // Reset to white
    } else {
        mainArea.style.backgroundColor = "#e8f5e9"; // Soft green highlight
    }
}