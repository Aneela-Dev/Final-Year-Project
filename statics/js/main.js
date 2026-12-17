document.addEventListener("DOMContentLoaded", function () {

    // 1. Bootstrap form validation
    const forms = document.querySelectorAll("form");

    forms.forEach(function (form) {
        form.addEventListener("submit", function (event) {

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }

            form.classList.add("was-validated");
        });
    });

    // 2. Confirm new password and confirm password
    const passwordForm = document.querySelector(
        'input[name="new_password"]'
    );

    const confirmPassword = document.querySelector(
        'input[name="confirm_password"]'
    );

    if (passwordForm && confirmPassword) {

        confirmPassword.addEventListener("input", function () {
            if (passwordForm.value !== confirmPassword.value) {
                confirmPassword.setCustomValidity(
                    "Passwords do not match."
                );
            } else {
                confirmPassword.setCustomValidity("");
            }
        });

        passwordForm.addEventListener("input", function () {
            confirmPassword.dispatchEvent(new Event("input"));
        });
    }

    // 3. Automatically update copyright year
    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

});