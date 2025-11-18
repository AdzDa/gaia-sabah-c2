import React from 'react'
import navLink from '../data/navigationLink.js'

export default function Sidebar() {
  return (
    <div className='flex flex-col w-[300px] h-full bg-slate-300'>
        {/* <div className="p-4 bg-slate-400">
          <h3 className="font-bold text-lg">Navigation</h3>
        </div> */}
        {navLink.map((link, index) => (
            <a 
                key={index} 
                href={link.path} 
                className='px-[20px] py-[15px] border-b border-solid border-gray-400 hover:bg-slate-400 transition-colors duration-200'
            >
                {link.name}
            </a>
        ))}
    </div>
  )
}
