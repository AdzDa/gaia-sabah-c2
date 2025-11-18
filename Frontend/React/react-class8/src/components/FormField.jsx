import React from 'react'

export default function FormField({
    label,
    type,
    name,
    value,
    onChange,
    placeholder,
    className = "",
}) {
  return (
    <div className='w-full flex flex-col space-y-[10px] '>
        <label htmlFor="" className='text-left'><b>{label}</b></label>
        <input 
            type={type} 
            name={name} 
            value={value} 
            onChange={onChange} 
            placeholder={placeholder} 
            className={`border border-gray-300 p-2 rounded-md ${className}`} />
    </div>
  )
}
