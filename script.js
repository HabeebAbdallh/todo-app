const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// تحميل المهام
window.onload = renderTasks;

// إضافة بالزر
addBtn.onclick = addTask;

// إضافة بالـ Enter
input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

function addTask() {
    if (input.value === "") return;

    tasks.push({ text: input.value, completed: false });
    input.value = "";

    saveTasks();
    renderTasks();
}

function renderTasks(filter = "all") {
    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    filtered.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) li.classList.add("completed");

        span.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks(filter);
        };

        const del = document.createElement("button");
        del.textContent = "X";
        del.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks(filter);
        };

        li.appendChild(span);
        li.appendChild(del);
        taskList.appendChild(li);
    });

    taskCount.textContent = `Tasks: ${tasks.length}`;
}

function filterTasks(type) {
    renderTasks(type);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}