import React from 'react'

export default function Header({children}) {
  return (
    <div className='w-full h-[100px] bg-slate-200 p-[20px]'>
      {children}
    </div>
  )
}
