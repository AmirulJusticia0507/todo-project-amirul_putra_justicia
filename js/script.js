const form = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const todoList = document.getElementById('todo-list');
const filter = document.getElementById('filter');

let todos = [];

// Add new task
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const task = todoInput.value.trim();
    const date = dateInput.value;

    if(task === '' || date === '') {
        alert('Please enter both task and date!');
        return;
    }

    const todo = { task, date };
    todos.push(todo);
    renderTodos(todos);
    form.reset();
});

// Handle Delete and Edit clicks
todoList.addEventListener('click', (e) => {
    const index = e.target.dataset.index;
    if(e.target.classList.contains('delete-btn')) {
        // Delete task
        todos.splice(index, 1);
        renderTodos(todos);
    } 
    else if(e.target.classList.contains('edit-btn')) {
        // Edit task: replace li content with input fields
        const li = e.target.parentElement;
        li.innerHTML = `
            <input type="text" class="edit-task" value="${todos[index].task}">
            <input type="date" class="edit-date" value="${todos[index].date}">
            <button class="save-btn" data-index="${index}">Save</button>
            <button class="cancel-btn">Cancel</button>
        `;
    } 
    else if(e.target.classList.contains('save-btn')) {
        // Save edited task
        const li = e.target.parentElement;
        const newTask = li.querySelector('.edit-task').value.trim();
        const newDate = li.querySelector('.edit-date').value;

        if(newTask === '' || newDate === '') {
            alert('Please enter both task and date!');
            return;
        }

        todos[index] = { task: newTask, date: newDate };
        renderTodos(todos);
    } 
    else if(e.target.classList.contains('cancel-btn')) {
        // Cancel edit, re-render list
        renderTodos(todos);
    }
});

// Filter tasks
filter.addEventListener('change', () => {
    const value = filter.value;
    const today = new Date().toISOString().split('T')[0];

    if(value === 'today') {
        renderTodos(todos.filter(todo => todo.date === today));
    } else if(value === 'upcoming') {
        renderTodos(todos.filter(todo => todo.date > today));
    } else {
        renderTodos(todos);
    }
});

// Render task list
function renderTodos(list) {
    todoList.innerHTML = '';
    list.forEach((todo, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${todo.task} <span class="date">(${todo.date})</span></span>
            <div>
                <button class="edit-btn" data-index="${index}">Edit</button>
                <button class="delete-btn" data-index="${index}">Delete</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}
