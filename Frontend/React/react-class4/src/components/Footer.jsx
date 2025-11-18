import React from 'react'
import navLink from '../data/navigationLink'

export default function Footer() {
  return (
    <div className="w-full bg-gray-800 text-white py-4 px-6 flex flex-col">
        <div className='flex flex-row space-x-4 items-center justify-center'>
            {navLink.map((link, index) => (
                <a key={index} href={link.path} className="block py-2 hover:underline">
                    {link.name}
                </a>
            ))}
        </div>

        <div className="flex justify-between items-center">
            <p>&copy; 2025 React Class 4</p>
            <p>Built with React & Tailwind CSS</p>
        </div>
    </div>
  )
}
