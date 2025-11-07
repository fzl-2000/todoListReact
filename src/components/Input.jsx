import React from 'react'

function Input({onKeyDown ,value,onChange}) {
  return (
    <input value={value}  onChange={onChange} onKeyDown={onKeyDown} type="text" id="large-input" className="block w-4/5 pb-2 pt-2 pr-2.5 pl-2.5 border-b border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500"/>
  
  )
}

export default Input