document.addEventListener("DOMContentLoaded", function () {

    // Search students or staff in admin tables
    const searchInput = document.querySelector("#adminSearch");

    if (searchInput) {
        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value.toLowerCase();

            const rows = document.querySelectorAll(
                "#adminTable tbody tr"
            );

            rows.forEach(function (row) {
                row.style.display = row.textContent
                    .toLowerCase()
                    .includes(searchText) ? "" : "none";
            });
        });
    }

    // Confirm delete actions
    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {

            const confirmed = confirm(
                "Are you sure you want to delete this record?"
            );

            if (!confirmed) {
                event.preventDefault();
            }
        });
    });

    // Confirm fee payment actions
    const paymentButtons = document.querySelectorAll(".payment-btn");

    paymentButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {

            const confirmed = confirm(
                "Are you sure you want to proceed with this payment action?"
            );

            if (!confirmed) {
                event.preventDefault();
            }
        });
    });

    // Confirm announcement deletion
    const announcementButtons = document.querySelectorAll(
        ".delete-announcement"
    );

    announcementButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {

            if (!confirm("Do you want to delete this announcement?")) {
                event.preventDefault();
            }
        });
    });

});