const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const counter = document.getElementById("task-counter");
const clearBtn = document.getElementById("clear-completed");

let tasks = [];

function loadTasks() {
    const saved = localStorage.getItem("tasks");
    if (saved) {
        tasks = JSON.parse(saved);
        tasks.forEach(task => renderTask(task));
        updateCounter();
    }
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(text) {
    const task = {
        id: Date.now(),
        text: text,
        done: false,
        createdAt: new Date().toISOString()
    };
    tasks.push(task);
    renderTask(task);
    saveTasks();
    updateCounter();
}

function renderTask(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    if (task.done) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.text;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    list.appendChild(li);
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.done = !task.done;
        saveTasks();
        updateList();
        updateCounter();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    updateList();
    updateCounter();
}

function clearCompletedTasks() {
    tasks = tasks.filter(t => !t.done);
    saveTasks();
    updateList();
    updateCounter();
}

function updateList() {
    list.innerHTML = "";
    tasks.forEach(task => renderTask(task));
}

function updateCounter() {
    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;
    counter.textContent = `${total} zadań • ${done} ukończone`;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text !== "") {
        addTask(text);
        input.value = "";
    }
});

clearBtn.addEventListener("click", clearCompletedTasks);

loadTasks();
