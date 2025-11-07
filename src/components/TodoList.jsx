import React from 'react'
import TodoItem from './TodoItem'

function TodoList({todoes,statusHandler,removeTodo,changeHandler}) {
return (
    <ul className="w-full gap-2">
      {todoes && todoes.length > 0 ? (
        todoes.map((task, index) => (
          <TodoItem
            task={task}
            key={index}
            statusHandler={statusHandler}
            removeTodo={removeTodo}
            changeHandler={changeHandler}
          />
        ))
      ) : (
        <h1 className="text-center text-black-300 mt-2">There is no task</h1>
      )}
    </ul>
  )
}

export default TodoList