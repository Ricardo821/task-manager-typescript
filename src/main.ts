import './style.css'
import type { Task } from "./models/Task";
import { loadTasks, saveTasks } from "./services/storage";
import { render } from "./ui/render";

let tasks: Task[] = loadTasks();

const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
<div class="container">
  <h1>Task Manager</h1>

<button id="themeToggle" class="theme-btn">🌙 Dark Mode</button>

  <div class="input-group">
    <input id="taskInput" placeholder="Nueva tarea..." />
    <button id="addBtn">Agregar</button>
  </div>

  <h2>Pendientes</h2>
  <ul id="pendingList"></ul>

  <h2>Completadas</h2>
  <table>
    <thead>
      <tr>
        <th>Tarea</th>
        <th>Acción</th>
      </tr>
    </thead>
    <tbody id="completedTable"></tbody>
  </table>
</div>
`;

const input = document.querySelector<HTMLInputElement>("#taskInput")!;
const addBtn = document.querySelector<HTMLButtonElement>("#addBtn")!;
const themeToggle = document.querySelector<HTMLButtonElement>("#themeToggle")!;

addBtn.addEventListener("click", () => {
  if (!input.value.trim()) return;

  const newTask: Task = {
    id: Date.now(),
    title: input.value,
    completed: false
  };

  tasks.push(newTask);
  saveTasks(tasks);
  input.value = "";
  render(tasks, t => tasks = t);
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

render(tasks, t => tasks = t);