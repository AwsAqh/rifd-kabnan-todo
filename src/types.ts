export type TaskStatus = "todo" | "in_progress" | "done"

export type Task = {
  id: string
  title: string
  description?: string
  status: TaskStatus
  createdAt: string
}

export const STATUS_ORDER: TaskStatus[] = ["todo", "in_progress", "done"]

export const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: "Todo",
  in_progress: "In Progress",
  done: "Done",
}
