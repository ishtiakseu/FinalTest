const apiUrl = 'https://jsonplaceholder.typicode.com/todos';
const container = document.getElementById('todo-container');

async function fetchTodos() {
        const response = await fetch(`${apiUrl}?_limit=12`);
        const todos = await response.json();
        renderTodos(todos);
}

function renderTodos(todos) {
    container.innerHTML = '';
    todos.forEach(todo => {
        const card = document.createElement('div');
        card.className = 'card';
        card.id = `todo-${todo.id}`;
        
        const statusText = todo.completed ? 'Status: Completed' : 'Status: Pending';
        const statusClass = todo.completed ? 'completed' : 'pending';

        card.innerHTML = `
            <h3>${todo.title}</h3>
            <p class="status ${statusClass}">${statusText}</p>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
        `;
        container.appendChild(card);
    });
}

async function deleteTodo(id) {
        const response = await fetch(`${apiUrl}/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            const card = document.getElementById(`todo-${id}`);
            card.remove();
        }
}

fetchTodos();