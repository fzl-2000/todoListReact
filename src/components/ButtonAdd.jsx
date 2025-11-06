import React from "react";

function ButtonAdd({onClick}) {
  return (
    <button  className="w-1/5 bg-blue-500 text-white rounded-lg cursor-pointer py-2 transition-all duration-200 hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:outline-none" 
    onClick={onClick}>
      Add
    </button>
  );
}

export default ButtonAdd;
