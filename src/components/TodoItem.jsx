import React from 'react'
import EditTodo from './EditTodo'
import DeletTodo from './DeletTodo'
function TodoItem({task,statusHandler,removeTodo}) {
  return (
    <li className='relative w-full bg-amber-950 flex items-center justify-between px-2 py-6 borrder-b'>
        <div>
            <input type='checkbox' className=''checked={task.status } onChange={()=>{statusHandler(task.id)}}/>
            <p className={`inline-block mt-1 ml-2 text-gray-600 ${task.status ?"line-through" :""}`}>
                {task.name}
            </p>
        </div>
            <div className='absolute right-0 flex items-center space-x-1'>
                <EditTodo/>
                <DeletTodo removeTodo={removeTodo} task={task}/>
            </div>
    </li>
  )
}

export default TodoItem