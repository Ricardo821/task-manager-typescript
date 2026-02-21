import type { Task } from "../models/Task";

const KEY = "tasks";

export function loadTasks(): Task[] {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}