const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

document.getElementById("addBtn").addEventListener("click", addTask);
window.onload = loadTasks;

function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        alert("Please enter a task");
        return;
    }
    createTask(text);
    saveTasks();
    taskInput.value = "";
}

function createTask(text, completed = false) {
    const li = document.createElement("li");
    if (completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = text;

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.className = "task-btn done-btn";
    doneBtn.onclick = () => {
        li.classList.toggle("completed");
        saveTasks();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "✎";
    editBtn.className = "task-btn edit-btn";
    editBtn.onclick = () => {
        const newText = prompt("Edit task", span.textContent);
        if (newText) {
            span.textContent = newText.trim();
            saveTasks();
        }
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "✖";
    delBtn.className = "task-btn delete-btn";
    delBtn.onclick = () => {
        li.remove();
        saveTasks();
    };

    li.append(span, doneBtn, editBtn, delBtn);
    taskList.appendChild(li);
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
    updateReport(tasks);
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];
    taskList.innerHTML = "";
    tasks.forEach(task => createTask(task.text, task.completed));
    updateReport(tasks);
}

function updateReport(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;
}
