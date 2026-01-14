import type { Task } from "../types"
import { STATUS_ORDER } from "../types"
import Column from "./Column"

export default function Board(props: {
  tasks: Task[]
  onEdit: (t: Task) => void
  onDelete: (id: string) => void
  onMove: (id: string, dir: -1 | 1) => void
  statusLabel: Record<Task["status"], string>
}) {
  const { tasks, onEdit, onDelete, onMove, statusLabel } = props

  return (
    <div className="board">
      {STATUS_ORDER.map((status) => {
        const colTasks = tasks.filter((t) => t.status === status)
        return (
          <Column
            key={status}
            title={statusLabel[status]}
            tasks={colTasks}
            status={status}
            onEdit={onEdit}
            onDelete={onDelete}
            onMove={onMove}
          />
        )
      })}
    </div>
  )
}
