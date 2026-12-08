
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");


// REGISTER

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        let user = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration successful!");

        window.location.href = "login.html";

    });

}


// LOGIN

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        let user = JSON.parse(localStorage.getItem("user"));

        if (user && email === user.email && password === user.password) {

            alert("Login successful!");

            window.location.href = "dashboard.html";

        } else {

            alert("Invalid email or password!");

        }

    });

}


// SWITCH DASHBOARD SECTIONS

function showSection(sectionId, clickedLink) {

    let sections = document.querySelectorAll(".dashboard-section");

    sections.forEach(function(section) {
        section.hidden = true;
    });

    document.getElementById(sectionId).hidden = false;

    let links = document.querySelectorAll(".sidebar nav a");

    links.forEach(function(link) {
        link.classList.remove("active");
    });

    clickedLink.classList.add("active");

}


// LOGOUT

let logoutButton = document.getElementById("logout");

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        window.location.href = "login.html";

    });

}

// MANAGE PROFILE

let profileName = document.getElementById("profileName");
let profileEmail = document.getElementById("profileEmail");

if (profileName && profileEmail) {

    let user = JSON.parse(localStorage.getItem("user"));

    if (user) {
        profileName.value = user.name;
        profileEmail.value = user.email;
    }

}

