import React from 'react'
import { categoryList } from '../data/dummy/details'

export default function MenuCategory({ Category, setCategory }) {
  
  const handleCategory = (category) => {
    setCategory(category)
  }

  return (
    <div className='flex flex-col space-y-[10px]'>
        <h2><b>Menu Categories</b></h2>
        <ul className='flex flex-row space-x-4 overflow-x-auto'>
            {categoryList.map(category => (
                <li 
                    key={category}
                    onClick={() => handleCategory(category)}
                    className={`px-[15px] py-[8px] border rounded-[20px] whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                        Category === category 
                            ? 'bg-black text-white border-black' 
                            : 'border-gray-300 hover:bg-gray-200'
                    }`}                
                >
                    {category}
                </li>           
            ))}
        </ul>
    </div>
  )
}
