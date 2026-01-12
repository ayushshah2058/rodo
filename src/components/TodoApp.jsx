import React, { useEffect, useState, useRef } from 'react'
import TodoItem from './TodoItem'

const STORAGE_KEY = 'todo.tasks.v1'

function uid(){
  return Date.now().toString(36) + Math.random().toString(36).slice(2,8)
}

export default function TodoApp(){
  const [tasks, setTasks] = useState(()=>{
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    }catch(err){
      return []
    }
  })
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState(null)
  const titleRef = useRef()

  useEffect(()=>{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  },[tasks])

  function addTask(e){
    e.preventDefault()
    const title = titleRef.current.value.trim()
    if(!title) return
    const newTask = { id: uid(), title, notes: '', completed:false, createdAt:Date.now() }
    setTasks([newTask,...tasks])
    titleRef.current.value = ''
  }

  function deleteTask(id){
    setTasks(t=>t.filter(x=>x.id!==id))
  }

  function updateTask(id, patch){
    setTasks(t=>t.map(x=> x.id===id ? {...x,...patch} : x))
  }

  function toggleComplete(id){
    setTasks(t=>t.map(x=> x.id===id ? {...x, completed:!x.completed} : x))
  }

  const visible = tasks.filter(t=> t.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="todo-shell">
      <div className="controls">
        <form onSubmit={addTask} className="add-form">
          <input ref={titleRef} placeholder="Add a new task..." aria-label="New task title" />
          <button type="submit" className="btn primary">Add</button>
        </form>
        <div className="search">
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tasks..." />
        </div>
      </div>

      <div className="list">
        {visible.length===0 ? (
          <div className="empty">No tasks — add your first one ✨</div>
        ) : visible.map(task=> (
          <TodoItem key={task.id}
                    task={task}
                    onDelete={()=>deleteTask(task.id)}
                    onToggle={()=>toggleComplete(task.id)}
                    onEdit={patch=>updateTask(task.id, patch)}
                    onStartEdit={()=>setEditingId(task.id)}
                    editing={editingId===task.id}
                    onStopEdit={()=>setEditingId(null)}
          />
        ))}
      </div>

      <div className="meta">
        <span>{tasks.length} total</span>
        <span>{tasks.filter(t=>t.completed).length} completed</span>
      </div>
    </section>
  )
}
