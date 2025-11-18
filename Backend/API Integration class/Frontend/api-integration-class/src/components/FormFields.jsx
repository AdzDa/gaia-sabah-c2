import React from 'react'

export default function FormFields({
    label,
    value,
    onChange,
    placeholder
}) {
  return (
    <div className='text-left w-full flex flex-col space-y-[4px]'>
        <label htmlFor="">{label}</label>
        
        <input 
            type="text" 
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className='p-[8px] border rounded-[4.5px]'
        />
    </div>
  )
}
