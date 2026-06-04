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
            <p class="status ${statusClass}" id="status-${todo.id}">${statusText}</p>
            <button class="toggle-btn" onclick="toggleStatus(${todo.id}, ${todo.completed})">Toggle Status</button>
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

async function toggleStatus(id, currentStatus) {
    const newStatus = !currentStatus;
        const response = await fetch(`${apiUrl}/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
            body: JSON.stringify({
                completed: newStatus
            })
        });

        if (response.ok) {
            const statusElement = document.getElementById(`status-${id}`);
            const toggleBtn = statusElement.nextElementSibling;
            
            if (newStatus) {
                statusElement.textContent = 'Status: Completed';
                statusElement.className = 'status completed';
            } else {
                statusElement.textContent = 'Status: Pending';
                statusElement.className = 'status pending';
            }
            toggleBtn.setAttribute('onclick', `toggleStatus(${id}, ${newStatus})`);
        }
}
fetchTodos();