import { useEffect, useMemo, useState } from "react"

export default function TaskModal(props: {
  title: string
  initial: { title: string; description: string }
  onSave: (draft: { title: string; description?: string }) => void
  onCancel: () => void
}) {
  const { title, initial, onSave, onCancel } = props
  const [taskTitle, setTaskTitle] = useState(initial.title)
  const [description, setDescription] = useState(initial.description)
  const [touched, setTouched] = useState(false)

  const titleError = useMemo(() => {
    if (!touched) return ""
    if (!taskTitle.trim()) return "Title is required."
    return ""
  }, [taskTitle, touched])

  function submit() {
    setTouched(true)
    if (!taskTitle.trim()) return
    onSave({ title: taskTitle, description })
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onCancel()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onCancel])

  return (
    <div className="modalOverlay" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal">
        <div className="modalHeader">
          <h3>{title}</h3>
          <button className="iconBtn" onClick={onCancel} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="formRow">
          <label className="label" htmlFor="title">
            Title (required)
          </label>
          <input
            id="title"
            className="input"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="e.g., Build UI"
            autoFocus
          />
          {titleError ? <div className="error">{titleError}</div> : null}
        </div>

        <div className="formRow">
          <label className="label" htmlFor="desc">
            Description (optional)
          </label>
          <textarea
            id="desc"
            className="input textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details..."
          />
        </div>

        <div className="modalFooter">
          <button className="button secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="button" onClick={submit}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
