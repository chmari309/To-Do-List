const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

// Page load hote hi data load karein
window.onload = loadTasks;

// 1. Task Add karne ki function
function addTask() {
    if (input.value.trim() === '') return alert("Kuch likhna zaroori hai!");

    const taskText = input.value;
    createTaskElement(taskText);
    saveTask(taskText);
    input.value = '';
}

// 2. HTML Element banane ki function (UI)
function createTaskElement(text, isCompleted = false) {
    const li = document.createElement('li');
    
    li.innerHTML = `
        <span class="${isCompleted ? 'completed' : ''}" onclick="toggleComplete(this)">${text}</span>
        <div class="actions">
            <button class="edit-btn" onclick="editTask(this)">Edit</button>
            <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
        </div>
    `;
    list.appendChild(li);
}

// 3. Task Edit karne ki logic
function editTask(button) {
    const li = button.parentElement.parentElement;
    const span = li.querySelector('span');
    const oldText = span.textContent;

    const newText = prompt("Task ko edit karein:", oldText);

    if (newText !== null && newText.trim() !== "") {
        span.textContent = newText;
        updateStorage(oldText, newText); // Storage mein bhi badal dein
    }
}

// 4. Task Complete (Strike-through) karne ki logic
function toggleComplete(element) {
    element.classList.toggle('completed');
}

// 5. Task Delete karne ki logic
function deleteTask(button) {
    const li = button.parentElement.parentElement;
    const taskText = li.querySelector('span').textContent;
    
    li.remove();
    removeTaskFromStorage(taskText);
}

// --- LOCAL STORAGE FUNCTIONS ---

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => createTaskElement(task));
}

function removeTaskFromStorage(taskToRemove) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.filter(t => t !== taskToRemove);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateStorage(oldText, newText) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const index = tasks.indexOf(oldText);
    if (index !== -1) {
        tasks[index] = newText;
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
}