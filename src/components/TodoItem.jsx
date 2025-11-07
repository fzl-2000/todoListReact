import React, { useState } from "react";
import EditTodo from "./EditTodo";
import DeletTodo from "./DeletTodo";
import Input from "./Input"
function TodoItem({ task, statusHandler, removeTodo ,changeHandler }) {
  let [editMode, setEditMode] = useState(false);
  let [newValue, setNewValue] = useState(task.name);
  function closeInput(e){
    if(e.key==="Enter"){
       if (newValue.trim() === "") {
      removeTodo(task.id);
      setEditMode(false);
      return;
    }
      changeHandler(task.id,e.target.value)
      setEditMode(false)
    }
  }
  return (
    <li className="relative w-full bg-gray-200 flex items-center justify-between px-2 py-6 borrder-b my-1.5">
      {editMode ? (
        <Input value={newValue} onChange={(e)=>{setNewValue(e.target.value)}} onKeyDown={(e)=>{closeInput(e)}}/>
      ) : (
        <>
          <div>
            <input
              type="checkbox"
              className=""
              checked={task.status}
              onChange={() => {
                statusHandler(task.id);
              }}
            />
            <p
              className={`inline-block mt-1 ml-2 text-gray-600 ${
                task.status ? "line-through" : ""
              }`}
            >
              {task.name}
            </p>
          </div>
          <div className="absolute right-0 flex items-center space-x-1 ">
            <EditTodo setEditMode={setEditMode}/>
            <DeletTodo removeTodo={removeTodo} task={task} />
          </div>
        </>
      )
      
      }
    </li>
  );
}

export default TodoItem;
