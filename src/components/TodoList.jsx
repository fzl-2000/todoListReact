import React from 'react'
import TodoItem from './TodoItem'

function TodoList({todoes}) {
  return (
    <ul className='w-full'>
    {
        todoes.map((task,index)=><TodoItem task={task} key={index}/>)
    }
    </ul>
  )
}

export default TodoList