const apiUrl = 'https://jsonplaceholder.typicode.com/todos';
const container = document.getElementById('todo-container');

// Fetch and display todos (limiting to 12 for a clean UI)
async function fetchTodos() {
    try {
        const response = await fetch(`${apiUrl}?_limit=12`);
        const todos = await response.json();
        renderTodos(todos);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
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

// Delete functionality
async function deleteTodo(id) {
    try {
        const response = await fetch(`${apiUrl}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            const card = document.getElementById(`todo-${id}`);
            card.remove(); // Remove immediately without refresh
        }
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}

fetchTodos();