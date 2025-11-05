import React, { useState } from 'react'
import Input from './Input'
import ButtonAdd from './ButtonAdd'
import TodoItem from './TodoItem'
import TodoList from './TodoList'

function Todo() {
  let [todoes,setTodoes]=useState([
  {
    name:"Eating brakfast"
    ,
    status:false
  }
  ,
  {
    name:"Going to gym"
    ,
    status:true
  }

  ,
  {
    name:"Whatch film"
    ,
    status:false
  }

])
  return (
    <div className='flex  flex-col gap-3 items-center justify-center border-double
 w-lg bg-amber-500 p-2.5'>
        <h1>Todo List</h1>
        <span className='text-gray-500'>you can add ,edit , delete your tasks</span>
        <div className="w-full flex gap-2">
            <Input/>
            <ButtonAdd/>
        </div>
        <div className='w-full'>
        <TodoList todoes={todoes}/>
       </div>
    </div>
  )
}

export default Todo