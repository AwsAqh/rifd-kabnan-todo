import type { Task } from "../types"

function formatDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export default function TaskCard(props: {
  task: Task
  canLeft: boolean
  canRight: boolean
  onEdit: () => void
  onDelete: () => void
  onMoveLeft: () => void
  onMoveRight: () => void
}) {
  const { task, canLeft, canRight, onEdit, onDelete, onMoveLeft, onMoveRight } = props

  return (
    <article className="task">
      <div className="taskTitleRow">
        <h3 className="taskTitle">{task.title}</h3>
        <div className="taskActions" aria-label="Task actions">
          {canLeft && (
            <button className="iconBtn" onClick={onMoveLeft} aria-label="Move left">
              ←
            </button>
          )}
          {canRight && (
            <button className="iconBtn" onClick={onMoveRight} aria-label="Move right">
              →
            </button>
          )}
          <button className="iconBtn" onClick={onEdit}>
            Edit
          </button>
          <button className="iconBtn danger" onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>

      {task.description ? <p className="taskDesc">{task.description}</p> : null}

      <div className="taskMeta">
        <span>Created: {formatDate(task.createdAt)}</span>
      </div>
    </article>
  )
}
