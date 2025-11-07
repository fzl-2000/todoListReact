import React, { useState } from 'react'
import Input from './Input'
import ButtonAdd from './ButtonAdd'
import TodoItem from './TodoItem'
import TodoList from './TodoList'
import { v4 as uuidv4 } from 'uuid';


function Todo() {
  //states
  let [todoes,setTodoes]=useState([
  {
    id:uuidv4()
    ,
    name:"Eating brakfast"
    ,
    status:false
  }
  ,
  {
    id:uuidv4()
    ,
    name:"Going to gym"
    ,
    status:true
  }
  ,
  {
    id:uuidv4()
    ,
    name:"Whatch film"
    ,
    status:false
  }

])
let [value,setValue]=useState("")


//add task handler
function AddTaskHandler(e) {
  if(value===""){
    return;
  }
 else{
     let newTodo={id:uuidv4(),name:value,status:false}
    setTodoes([...todoes,newTodo])
    setValue("")
 }
}
let keydownHandler=(e)=>{
if(e.key==="Enter"){
  AddTaskHandler(e)

}
}
//status handler
function statusHandler(todoId) {
 let updatedTodo= todoes.map((task)=>{
    if(task.id===todoId){
      task.status=!task.status
      return task
    }
    return task
      }
    )
    setTodoes(updatedTodo)
  
  
}
// edit function
function removeTodo(todoId) {
 let updatedTodoes2= todoes.filter((item)=>{
    return item.id!= todoId
  })
  setTodoes(updatedTodoes2)
}
function changeHandler(todoId,newName) {
 let updatedTodo3= todoes.map((item)=>{
    if(item.id===todoId){
      item.name=newName
      return item
    }
    return item
  })
  setTodoes(updatedTodo3)
  
}
  return (
    <div className='flex  flex-col gap-3 items-center justify-center border-double
 w-lg bg-amber-500 p-2.5'>
        <h1>Todo List</h1>
        <span className='text-gray-500'>you can add ,edit , delete your tasks</span>
        <div className="w-full flex gap-2" >
            <Input onKeyDown={keydownHandler} value={value} onChange={(e)=>setValue(e.target.value)}/>
            <ButtonAdd onClick={AddTaskHandler}/>
        </div>
        <div className='w-full'>
        <TodoList todoes={todoes} changeHandler={changeHandler} statusHandler={statusHandler} removeTodo={removeTodo}/>
       </div>
    </div>
  )
}

export default Todo