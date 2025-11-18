import React from 'react'

export default function FormField({
    label,
    type,
    name,
    value,
    onChange,
    placeholder,
    className = "",
    onClick = null,
    onKeyDown = null
}) {

  return (
    <div className='w-full flex flex-col space-y-[10px]'>
        <label className='w-full flex justify-start font-bold'>{label}</label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`w-full border border-gray-300 rounded-md p-2 ${className}`}
            onClick={onClick}
            onKeyDown={onKeyDown}
        />
    </div>
  )
}
