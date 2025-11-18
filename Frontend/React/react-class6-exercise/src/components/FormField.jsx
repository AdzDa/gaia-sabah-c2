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
}) {

  return (
    <div className='w-full flex flex-col space-y-[10px]'>
        <label className='flex justify-start'>{label}</label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`border border-gray-300 rounded-md p-2 ${className}`}
        />
    </div>
  )
}
