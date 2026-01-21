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

// Delete task
todoList.addEventListener('click', (e) => {
    if(e.target.tagName === 'BUTTON') {
        const index = e.target.dataset.index;
        todos.splice(index, 1);
        renderTodos(todos);
    }
});

// Filter tasks
filter.addEventListener('change', () => {
    const value = filter.value;
    if(value === 'today') {
        const today = new Date().toISOString().split('T')[0];
        renderTodos(todos.filter(todo => todo.date === today));
    } else if(value === 'upcoming') {
        const today = new Date().toISOString().split('T')[0];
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
            <button data-index="${index}">Delete</button>
        `;
        todoList.appendChild(li);
    });
}
