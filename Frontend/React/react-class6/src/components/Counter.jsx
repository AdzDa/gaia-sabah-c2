import React from 'react'
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  const add = () => {
    setCount(count + 1);
  };

  const decrease =() => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[10px]'>
      <h2 className='text-black'>Counter : {count}</h2>

      <div className='flex flex-row space-x-[10px]'>
        <button
          onClick={add}
        >
          Add +
        </button>
        
        <button
          onClick={decrease}
        >
          Decrease -
        </button>
        
        <button
          onClick={reset}
        >
          Reset
        </button>
      </div>
    </div>
  )
}
