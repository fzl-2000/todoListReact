import React from 'react'

function EditTodo({setEditMode}) {
  return (
  <svg onClick={()=>{setEditMode(true)}}
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  className="w-6 h-6 text-gray-500 hover:text-blue-500 transition"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M3 21v-3.6L14.8 5.6a1.5 1.5 0 0 1 2.1 0l1.5 1.5a1.5 1.5 0 0 1 0 2.1L6.6 21H3z" />
  <path d="M14.1 6.9l2.9 2.9" />
</svg>

  )
}

export default EditTodo