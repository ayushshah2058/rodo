import React from 'react'
import TodoApp from './components/TodoApp'

export default function App(){
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Todo</h1>
        <p className="subtitle">A modern, unique todo experience</p>
      </header>
      <main>
        <TodoApp />
      </main>
      <footer className="app-footer">Made with ❤️ — Ayush</footer>
    </div>
  )
}
