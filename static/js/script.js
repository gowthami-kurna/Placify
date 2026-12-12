
// Placify - Frontend JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Placify!");

    // Password visibility feature
    const passwordFields = document.querySelectorAll(
        'input[type="password"]'
    );

    passwordFields.forEach(function (field) {
        field.addEventListener("input", function () {
            field.style.borderColor =
                field.value.length >= 8 ? "#C5A46D" : "#6B1F35";
        });
    });

    // Confirm password validation
    const registerForm = document.querySelector(
        'form[action="/register"]'
    );

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            const password = registerForm.querySelector(
                'input[name="password"]'
            ).value;

            const confirmPassword = registerForm.querySelector(
                'input[name="confirm_password"]'
            ).value;

            if (password !== confirmPassword) {
                event.preventDefault();
                alert("Passwords do not match. Please try again!");
            }
        });
    }

});
