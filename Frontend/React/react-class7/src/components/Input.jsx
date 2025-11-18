import React from 'react'

export default function Input({
    type,
    name,
    value,
    onChange = null,
    placeholder,
    className = "",
    onClick = null,
    onKeyDown = null,
    onKeyUp = null
}) {
  return (
    <input 
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`border border-gray-300 rounded-md p-2 ${className}`}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
    />
  )
}
