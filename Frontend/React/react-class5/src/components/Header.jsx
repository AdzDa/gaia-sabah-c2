import React from 'react'

export default function Header() {
  return (
    <header className='w-full h-auto p-[20px] flex flex-row justify-between items-center gap-auto'>
        <div>
            <h1>Logo</h1>
        </div>

        <div>
            <ul className='flex flex-row gap-[20px]'>
                <li>Menu</li>
                <li>Gallery</li>
                <li>About Us</li>
                <li>Contact</li>
            </ul>
        </div>
        
        <div>
            <button>
                Contact Us
            </button>
        </div>
    </header>
  )
}
