import type { Task } from "../types"
import { STATUS_ORDER } from "../types"
import TaskCard from "./TaskCard"

export default function Column(props: {
  title: string
  status: Task["status"]
  tasks: Task[]
  onEdit: (t: Task) => void
  onDelete: (id: string) => void
  onMove: (id: string, dir: -1 | 1) => void
}) {
  const { title, tasks, status, onEdit, onDelete, onMove } = props
  const idx = STATUS_ORDER.indexOf(status)
  const canLeft = idx > 0
  const canRight = idx < STATUS_ORDER.length - 1

  return (
    <section className="column" aria-label={title}>
      <div className="columnHeader">
        <h2>{title}</h2>
        <div className="badge">{tasks.length}</div>
      </div>

      {tasks.length === 0 ? (
        <div className="empty">No tasks in this column</div>
      ) : (
        tasks.map((t) => (
          <TaskCard
            key={t.id}
            task={t}
            canLeft={canLeft}
            canRight={canRight}
            onEdit={() => onEdit(t)}
            onDelete={() => onDelete(t.id)}
            onMoveLeft={() => onMove(t.id, -1)}
            onMoveRight={() => onMove(t.id, 1)}
          />
        ))
      )}
    </section>
  )
}
