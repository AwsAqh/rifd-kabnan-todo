import type { Task } from "./types"

const STORAGE_KEY = "rifd-kanban-tasks-v1"

function isTaskLike(x: unknown): x is Task {
  if (!x || typeof x !== "object") return false
  const t = x as Record<string, unknown>
  return (
    typeof t.id === "string" &&
    typeof t.title === "string" &&
    (t.description === undefined || typeof t.description === "string") &&
    (t.status === "todo" || t.status === "in_progress" || t.status === "done") &&
    typeof t.createdAt === "string"
  )
}

export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isTaskLike)
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
  
  }
}
