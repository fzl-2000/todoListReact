import React from 'react'
import TodoItem from './TodoItem'

function TodoList({todoes,statusHandler}) {
  return (
    <ul className='w-full'>
    {
        todoes.map((task,index)=><TodoItem task={task} key={index} statusHandler={statusHandler}/>)
    }
    </ul>
  )
}

export default TodoList