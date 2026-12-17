document.addEventListener("DOMContentLoaded", function () {

    // Search staff tasks
    const searchInput = document.querySelector("#taskSearch");

    if (searchInput) {
        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value.toLowerCase();

            const tasks = document.querySelectorAll(".task-item");

            tasks.forEach(function (task) {
                task.style.display = task.textContent
                    .toLowerCase()
                    .includes(searchText) ? "" : "none";
            });
        });
    }

    // Confirm task completion
    const completeButtons = document.querySelectorAll(
        ".complete-task"
    );

    completeButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {

            const confirmed = confirm(
                "Have you completed this task?"
            );

            if (!confirmed) {
                event.preventDefault();
            }
        });
    });

    // Confirm maintenance request submission
    const maintenanceForm = document.querySelector(
        "#maintenanceForm"
    );

    if (maintenanceForm) {
        maintenanceForm.addEventListener("submit", function (event) {

            if (!maintenanceForm.checkValidity()) {
                event.preventDefault();
                return;
            }

            if (!confirm("Do you want to submit this maintenance request?")) {
                event.preventDefault();
            }
        });
    }

});