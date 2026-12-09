// Get the checklist and progress elements
const tasks = document.querySelectorAll(".task");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

// Update the preparation progress
function updateProgress() {
    const completed = document.querySelectorAll(".task:checked").length;
    const percentage = Math.round((completed / tasks.length) * 100);

    progressBar.value = percentage;
    progressText.textContent = percentage + "% completed";

    if (percentage === 100) {
        progressText.textContent = "100% completed! Great job!";
    }
}

// Update progress whenever a checkbox changes
tasks.forEach(function(task) {
    task.addEventListener("change", updateProgress);
});

// Generate the appointment summary
function generateSummary() {
    const symptoms = document.getElementById("symptoms").value.trim();
    const questions = document.getElementById("questions").value.trim();
    const summary = document.getElementById("summary");

    let completedItems = [];
    let remainingItems = [];

    tasks.forEach(function(task) {
        const item = task.parentElement.textContent.trim();

        if (task.checked) {
            completedItems.push(item);
        } else {
            remainingItems.push(item);
        }
    });

    let result = "SURGIPREP APPOINTMENT SUMMARY\n\n";

    result += "Preparation Progress: " + progressBar.value + "%\n\n";

    result += "Completed Items:\n";
    result += completedItems.length
        ? completedItems.join("\n")
        : "No items completed yet.";

    result += "\n\nRemaining Items:\n";
    result += remainingItems.length
        ? remainingItems.join("\n")
        : "All checklist items completed!";

    result += "\n\nSymptoms and Concerns:\n";
    result += symptoms || "None entered.";

    result += "\n\nQuestions for Your Provider:\n";
    result += questions || "None entered.";

    summary.textContent = result;
    summary.hidden = false;
}

// Generate and print the appointment summary
function printSummary() {
    generateSummary();
    window.print();
}

// Reset the appointment preparation tool
function resetTool() {
    const confirmed = confirm(
        "Are you sure you want to clear your appointment preparation information?"
    );

    if (!confirmed) {
        return;
    }

    tasks.forEach(function(task) {
        task.checked = false;
    });

    document.getElementById("symptoms").value = "";
    document.getElementById("questions").value = "";
    document.getElementById("summary").textContent = "";
    document.getElementById("summary").hidden = true;

    updateProgress();
}

// Set the initial progress
updateProgress();
