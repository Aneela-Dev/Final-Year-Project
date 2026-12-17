document.addEventListener("DOMContentLoaded", function () {

    // Show / hide password
    const toggleButtons = document.querySelectorAll(
        ".toggle-password"
    );

    toggleButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            const input = button.parentElement.querySelector(
                'input[type="password"], input[type="text"]'
            );

            if (!input) return;

            if (input.type === "password") {
                input.type = "text";
                button.textContent = "Hide";
            } else {
                input.type = "password";
                button.textContent = "Show";
            }
        });
    });

    // Prevent empty login fields
    const loginForm = document.querySelector("#loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {

            const email = loginForm.querySelector(
                'input[name="email"]'
            );

            const password = loginForm.querySelector(
                'input[name="password"]'
            );

            if (
                (email && !email.value.trim()) ||
                (password && !password.value.trim())
            ) {
                event.preventDefault();
                alert("Please enter your email and password.");
            }
        });
    }

});