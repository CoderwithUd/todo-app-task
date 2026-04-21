import React from 'react'

export default function TodoList({todos}) {
  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex items-center justify-between border-b border-zinc-800 py-2 text-sm text-zinc-200"
        >
          <span>{todo.todo}</span>
        
          <span className={`text-xs font-medium ${!todo.completed ? 'text-green-500' : 'text-zinc-500'}`}>
  {todo.completed ? "Done" : "Pending"}
</span>

        </li>
      ))}
    </ul> 
  )
}
