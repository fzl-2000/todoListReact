import React from 'react'

function DeletTodo({removeTodo,task}) {
  return (
    <svg onClick={()=>{removeTodo(task.id)}}
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  className="w-6 h-6 text-gray-500 hover:text-red-500 transition"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <polyline points="3 6 5 6 21 6" />
  <path d="M19 6l-1 14H6L5 6" />
  <path d="M10 11v6M14 11v6M8 6V4h8v2" />
</svg>

  )
}

export default DeletTodo