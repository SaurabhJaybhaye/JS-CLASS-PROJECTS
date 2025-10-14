const API_URL = "http://localhost:5000/api/todos";

const todoList = document.getElementById("todoList");
const addBtn = document.getElementById("addBtn");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");

// Fetch all todos on load
window.addEventListener("DOMContentLoaded", getTodos);

// Get all todos
async function getTodos() {
  todoList.innerHTML = "<p>Loading...</p>";
  const res = await fetch(API_URL);
  const todos = await res.json();

  todoList.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;
    li.innerHTML = `
      <div>
        <strong>${todo.title}</strong><br/>
        <small>${todo.description || ""}</small>
      </div>
      <div class="todo-actions">
        <button class="complete" onclick="toggleComplete('${todo._id}', ${
      todo.completed
    })">
          ${todo.completed ? "Undo" : "Done"}
        </button>
        <button class="delete" onclick="deleteTodo('${
          todo._id
        }')">Delete</button>
      </div>
    `;
    todoList.appendChild(li);
  });
}

// Add new todo
addBtn.addEventListener("click", async () => {
  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if (!title) return alert("Title is required!");

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });

  titleInput.value = "";
  descInput.value = "";
  getTodos();
});

// Toggle complete status
async function toggleComplete(id, currentStatus) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !currentStatus }),
  });
  getTodos();
}

// Delete todo
async function deleteTodo(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  getTodos();
}
