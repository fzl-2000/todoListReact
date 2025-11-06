import React from 'react'
function TodoItem({task,statusHandler}) {
  return (
    <li className='relative w-full bg-amber-950 flex items-center justify-between px-2 py-6 borrder-b'>
        <div>
            <input type='checkbox' className=''checked={task.status } onChange={()=>{statusHandler(task.id)}}/>
            <p className={`inline-block mt-1 ml-2 text-gray-600 ${task.status ?"line-through" :""}`}>
                {task.name}
            </p>
        </div>
            <div className='absolute right-0 flex items-center space-x-1'>
                edit
                delete
            </div>
    </li>
  )
}

export default TodoItem