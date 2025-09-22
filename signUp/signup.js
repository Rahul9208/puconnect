// signUp/signup.js

// This script will handle all three signup forms (student, teacher, staff)

// Utility function to show feedback messages
function showMessage(message, type = "error") {
    const box = document.getElementById("errorMessage");
    box.innerText = message;
    box.style.display = "block";

    if (type === "success") {
        box.style.backgroundColor = "#d4edda";
        box.style.color = "#155724";
        box.style.border = "1px solid #c3e6cb";
    } else {
        box.style.backgroundColor = "#f8d7da";
        box.style.color = "#721c24";
        box.style.border = "1px solid #f5c6cb";
    }
}

// Get the form ID from the URL to determine the role
const formId = window.location.pathname.split('/').pop().split('-')[0];
let role = '';

switch (formId) {
    case 'student':
        role = 'student';
        break;
    case 'teacher':
        role = 'teacher';
        break;
    case 'staff':
        role = 'staff';
        break;
    default:
        // Handle case where role is not specified
        break;
}

const pondiuniPattern = /^[0-9]{2}[a-zA-Z]{3}[a-zA-Z0-9]{2}PY00[0-9]{2}@Pondiuni\.ac\.in$/;

document.getElementById(`${formId}SignupForm`).addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';

    let userData = { role: role };

    // Common fields for all roles
    userData.firstName = form.firstName.value.trim();
    userData.lastName = form.lastName.value.trim();
    userData.email = form.email.value.trim();
    userData.password = form.password.value;
    
    // Role-specific fields
    switch (role) {
        case 'student':
            userData.regNumber = form.regNumber.value.trim();
            userData.department = form.department.value;
            userData.course = form.course.value;
            userData.year = form.year.value;
            userData.admissionSession = form.admissionSession.value.trim();
            break;
        case 'teacher':
            userData.department = form.department.value;
            break;
        case 'staff':
            userData.staffRole = form.staffRole.value.trim();
            break;
    }

    // You would add your email validation here for students
    if (role === 'student' && !pondiuniPattern.test(userData.email)) {
        showMessage("Please use a valid Pondicherry University email.", 'error');
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Signup failed.');
        }

        showMessage("You have signed up successfully! Redirecting to login...", 'success');
        setTimeout(() => window.location.href = "/login.html", 2000);

    } catch (error) {
        console.error("Signup error:", error);
        showMessage(error.message);
    }
});