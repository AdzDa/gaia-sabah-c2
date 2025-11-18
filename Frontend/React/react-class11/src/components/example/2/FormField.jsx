import React from 'react'

export default function FormField({
    label, 
    type = 'text',
    name,
    value,
    onChange,
    options = [],
    placeholder = '',

}) {
  return (
    <div className='flex flex-col space-y-[2px]'>
        <label className='w-full font-bold text-left text-[18px]'>{label}</label>
        {type === 'select' ? (
            <select name={name} value={value} onChange={onChange}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        ) : (
            <input 
                className='w-full border border-gray-300 rounded-md p-2 text-black'
                type={type} 
                name={name} 
                value={value} 
                onChange={onChange} 
                placeholder={placeholder}
            />
        )}
    </div>
  )
}
