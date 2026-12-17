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

    // Confirm password
    const password = document.querySelector(
        'input[name="password"]'
    );

    const confirmPassword = document.querySelector(
        'input[name="confirm_password"]'
    );

    if (password && confirmPassword) {

        function checkPassword() {
            if (password.value !== confirmPassword.value) {
                confirmPassword.setCustomValidity(
                    "Passwords do not match."
                );
            } else {
                confirmPassword.setCustomValidity("");
            }
        }

        password.addEventListener("input", checkPassword);
        confirmPassword.addEventListener("input", checkPassword);
    }

    // Signup form validation
    const signupForm = document.querySelector("#signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", function (event) {

            if (!signupForm.checkValidity()) {
                event.preventDefault();
                signupForm.classList.add("was-validated");
            }
        });
    }

});