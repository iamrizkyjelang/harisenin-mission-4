let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
const todoTableBody = document.querySelector('#todo-table tbody');
const doneList = document.getElementById('done-list');
const timeDiv = document.getElementById('time');

function updateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        timeZone: 'Asia/Jakarta' 
    };
    timeDiv.textContent = now.toLocaleString('id-ID', options);
    setTimeout(updateTime, 1000); // Update every second
}

function getCurrentDate() {
    const now = new Date();
    return now.toISOString().split('T')[0]; // YYYY-MM-DD
}

function isOverdue(taskDate) {
    const today = new Date(getCurrentDate());
    const taskD = new Date(taskDate);
    return taskD < today;
}

function renderTasks() {
    todoTableBody.innerHTML = '';
    doneList.innerHTML = '';
    tasks.forEach((task, index) => {
        if (!task.done) {
            const row = document.createElement('tr');
            const overdueClass = isOverdue(task.date) ? 'overdue' : '';
            row.innerHTML = `
                <td><input type="checkbox" onclick="toggleDone(${index})"></td>
                <td class="${overdueClass}">${task.text}</td>
                <td class="${overdueClass}">${task.priority}</td>
                <td class="${overdueClass}">${task.date}</td>
                <td><button class="task-delete-btn" onclick="deleteTask(${index})">Hapus</button></td>
            `;
            todoTableBody.appendChild(row);
        } else {
            const li = document.createElement('li');
            li.classList.add('done-task');
            li.textContent = `${task.text} (${task.priority}, ${task.date})`;
            doneList.appendChild(li);
        }
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const text = document.getElementById('task-input').value.trim();
    const priority = document.getElementById('priority-select').value;
    if (text === '') return;
    tasks.push({ text, priority, date: getCurrentDate(), done: false });
    document.getElementById('task-input').value = '';
    renderTasks();
}

function toggleDone(index) {
    tasks[index].done = !tasks[index].done;
    renderTasks();
}

function deleteTask(index) {
    if (confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
        tasks.splice(index, 1);
        renderTasks();
    }
}

function deleteAllTasks() {
    if (confirm('Apakah Anda yakin ingin menghapus semua tugas?')) {
        tasks = [];
        renderTasks();
    }
}

updateTime();
renderTasks();