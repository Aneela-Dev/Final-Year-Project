document.addEventListener("DOMContentLoaded", function () {

    // Bootstrap form validation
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

    // Confirm password matching
    const newPassword = document.querySelector(
        'input[name="new_password"], input[name="password"]'
    );

    const confirmPassword = document.querySelector(
        'input[name="confirm_password"]'
    );

    if (newPassword && confirmPassword) {

        function checkPasswordMatch() {
            if (newPassword.value !== confirmPassword.value) {
                confirmPassword.setCustomValidity(
                    "Passwords do not match."
                );
            } else {
                confirmPassword.setCustomValidity("");
            }
        }

        newPassword.addEventListener("input", checkPasswordMatch);
        confirmPassword.addEventListener("input", checkPasswordMatch);
    }

});