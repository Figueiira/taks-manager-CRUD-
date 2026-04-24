const API = "http://localhost:3002/tasks";

async function loadTasks() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="task-text ${task.concluido ? "completed" : ""}">
        ${task.titulo}
      </span>

      <div class="task-actions">
        <button class="complete-btn" onclick="toggleTask(${task.id})">✔</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

async function addTask() {
  const input = document.getElementById("taskInput");

  if (!input.value.trim()) return;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo: input.value })
  });

  input.value = "";
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  loadTasks();
}

async function toggleTask(id) {
  await fetch(`${API}/${id}/toggle`, {
    method: "PATCH"
  });

  loadTasks();
}

loadTasks();