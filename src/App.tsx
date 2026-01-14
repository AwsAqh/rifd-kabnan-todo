import { useEffect, useMemo, useState } from "react"
import type { Task, TaskStatus } from "./types"
import { STATUS_LABEL, STATUS_ORDER } from "./types"
import { loadTasks, saveTasks } from "./storage"
import { makeId } from "./id"
import Board from "./components/Board"
import TaskModal from "./components/TaskModal"

type DraftTask = { title: string; description?: string }

export default function App() {
  const [tasks, setTasks] = useState<Task[] | null>(null)
  const [search, setSearch] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Task | null>(null)

  useEffect(() => {
    setTasks(loadTasks())
  }, [])

  useEffect(() => {
    if (!tasks) return
    saveTasks(tasks)
  }, [tasks])

  const filteredTasks = useMemo(() => {
    if (!tasks) return null
    const q = search.trim().toLowerCase()
    if (!q) return tasks
    return tasks.filter((t) => t.title.toLowerCase().includes(q))
  }, [tasks, search])

  function openAdd() {
    setEditing(null)
    setModalOpen(true)
  }

  function openEdit(task: Task) {
    setEditing(task)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
  }

  function addTask(draft: DraftTask) {
    setTasks((prev) => {
      if (!prev) return prev
      const now = new Date().toISOString()
      const next: Task = {
        id: makeId(),
        title: draft.title.trim(),
        description: draft.description?.trim() ? draft.description.trim() : undefined,
        status: "todo",
        createdAt: now,
      }
      return [next, ...prev]
    })
  }

  function updateTask(id: string, draft: DraftTask) {
    setTasks((prev) => {
      if (!prev) return prev
      return prev.map((t) =>
        t.id === id
          ? {
              ...t,
              title: draft.title.trim(),
              description: draft.description?.trim() ? draft.description.trim() : undefined,
            }
          : t
      )
    })
  }

  function deleteTask(id: string) {
    const ok = window.confirm("Delete this task?")
    if (!ok) return
    setTasks((prev) => {
      if (!prev) return prev
      return prev.filter((t) => t.id !== id)
    })
  }

  function moveTask(id: string, direction: -1 | 1) {
    setTasks((prev) => {
      if (!prev) return prev
      return prev.map((t) => {
        if (t.id !== id) return t
        const idx = STATUS_ORDER.indexOf(t.status)
        const nextIdx = idx + direction
        if (nextIdx < 0 || nextIdx >= STATUS_ORDER.length) return t
        const nextStatus = STATUS_ORDER[nextIdx] as TaskStatus
        return { ...t, status: nextStatus }
      })
    })
  }

  function handleSave(draft: DraftTask) {
    if (editing) updateTask(editing.id, draft)
    else addTask(draft)
    closeModal()
  }

  return (
    <div className="container">
      <div className="header">
        <div className="title">
          <h1>Aws Kanban Board</h1>
          <p>Todo - In Progress - Done</p>
        </div>

        <div className="controls">
          <label className="srOnly" htmlFor="search">
            Search by title
          </label>
          <input
            id="search"
            className="input"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search by title"
          />
          <button className="button" onClick={openAdd}>
            + Add task
          </button>
        </div>
      </div>

      {!filteredTasks ? (
        <div className="empty">Loading...</div>
      ) : (
        <Board
          tasks={filteredTasks}
          onEdit={openEdit}
          onDelete={deleteTask}
          onMove={moveTask}
          statusLabel={STATUS_LABEL}
        />
      )}

      {modalOpen && (
        <TaskModal
          title={editing ? "Edit task" : "Add task"}
          initial={{
            title: editing?.title ?? "",
            description: editing?.description ?? "",
          }}
          onCancel={closeModal}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
