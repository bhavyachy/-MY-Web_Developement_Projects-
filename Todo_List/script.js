
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Add new task
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        taskInput.focus();
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    // Complete task
    checkbox.addEventListener("change", function() {

        li.classList.toggle("completed", checkbox.checked);

        updateStats();

    });

    // Delete task
    deleteButton.addEventListener("click", function() {

        li.remove();

        updateStats();

    });

    // Add elements to list
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";

    updateStats();

    taskInput.focus();
}

// Update task counter
function updateStats() {

    const allTasks = taskList.querySelectorAll("li");

    const doneTasks = taskList.querySelectorAll(
        "li.completed"
    );

    totalTasks.textContent = allTasks.length;

    completedTasks.textContent = doneTasks.length;
}

// Add task on button click
addButton.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});
