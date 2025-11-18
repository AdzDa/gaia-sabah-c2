import React from 'react'

export default function FormFields({
    label, 
    type, 
    name, 
    value, 
    onChange,
    placeholder,
    className = "",
}) {

  const inputStyles = {
    border: '1px solid black',
    padding: '5px',
    borderRadius: '4.5px',
    color: 'black',
  }

  return (
    <div className='w-full flex flex-col space-y-[10px] '>
        <label className='w-full flex justify-start font-bold text-black'>{label}</label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            style={inputStyles}
            placeholder={placeholder}
            className={className}
        />
    </div>
  )
}
