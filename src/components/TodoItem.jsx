import React, { useState } from 'react'

export default function TodoItem({ task, onDelete, onToggle, onEdit, onStartEdit, editing, onStopEdit }){
  const [draft, setDraft] = useState({ title: task.title, notes: task.notes })

  function save(){
    const title = draft.title.trim()
    if(!title) return
    onEdit({ title, notes: draft.notes })
    onStopEdit()
  }

  return (
    <div className={`todo ${task.completed ? 'done' : ''}`}>
      <div className="left">
        <button className="tick" onClick={onToggle} aria-label="Toggle complete">{task.completed ? '✔' : ''}</button>
        <div className="content">
          {editing ? (
            <div className="edit-mode">
              <input value={draft.title} onChange={e=>setDraft(d=>({...d,title:e.target.value}))} />
              <textarea value={draft.notes} onChange={e=>setDraft(d=>({...d,notes:e.target.value}))} placeholder="Notes (optional)" />
              <div className="edit-actions">
                <button className="btn" onClick={save}>Save</button>
                <button className="btn muted" onClick={onStopEdit}>Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <div className="title">{task.title}</div>
              {task.notes && <div className="notes">{task.notes}</div>}
            </>
          )}
        </div>
      </div>

      {!editing && (
        <div className="actions">
          <button className="btn ghost" onClick={onStartEdit} aria-label="Edit task">Edit</button>
          <button className="btn danger" onClick={onDelete} aria-label="Delete task">Delete</button>
        </div>
      )}
    </div>
  )
}
