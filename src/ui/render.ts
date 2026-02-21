
import type { Task } from "../models/Task";  
import { saveTasks } from "../services/storage";

export function render(
  tasks: Task[],
  setTasks: (tasks: Task[]) => void
) {
  const pendingList = document.querySelector("#pendingList")!;
  const completedTable = document.querySelector("#completedTable")!;

  pendingList.innerHTML = "";
  completedTable.innerHTML = "";

  tasks.forEach(task => {
    if (!task.completed) {
      const li = document.createElement("li");
      li.className = "task-item fade-in";

      li.innerHTML = `
        <span>${task.title}</span>
        <div>
          <button class="complete-btn">✔</button>
          <button class="delete-btn">X</button>
        </div>
      `;

      li.querySelector(".complete-btn")!
        .addEventListener("click", () => {
          task.completed = true;
          saveTasks(tasks);
          render(tasks, setTasks);
        });

      li.querySelector(".delete-btn")!
        .addEventListener("click", () => {
          const newTasks = tasks.filter(t => t.id !== task.id);
          setTasks(newTasks);
          saveTasks(newTasks);
          render(newTasks, setTasks);
        });

      pendingList.appendChild(li);
    } else {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${task.title}</td>
        <td>
          <button class="delete-btn">Eliminar</button>
        </td>
      `;

      row.querySelector("button")!
        .addEventListener("click", () => {
          const newTasks = tasks.filter(t => t.id !== task.id);
          setTasks(newTasks);
          saveTasks(newTasks);
          render(newTasks, setTasks);
        });

      completedTable.appendChild(row);
    }
  });
}