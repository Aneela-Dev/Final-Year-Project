document.addEventListener("DOMContentLoaded", function () {

    // Search student records or dashboard tables
    const searchInput = document.querySelector("#studentSearch");

    if (searchInput) {
        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value.toLowerCase();

            const rows = document.querySelectorAll(
                "#studentTable tbody tr"
            );

            rows.forEach(function (row) {
                row.style.display = row.textContent
                    .toLowerCase()
                    .includes(searchText) ? "" : "none";
            });
        });
    }

    // Confirm complaint submission
    const complaintForm = document.querySelector("#complaintForm");

    if (complaintForm) {
        complaintForm.addEventListener("submit", function (event) {

            if (!complaintForm.checkValidity()) {
                event.preventDefault();
                return;
            }

            const confirmed = confirm(
                "Are you sure you want to submit this complaint?"
            );

            if (!confirmed) {
                event.preventDefault();
            }
        });
    }

    // Confirm booking action
    const bookingButtons = document.querySelectorAll(
        ".confirm-booking"
    );

    bookingButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {

            const confirmed = confirm(
                "Do you want to continue with this booking?"
            );

            if (!confirmed) {
                event.preventDefault();
            }
        });
    });

});