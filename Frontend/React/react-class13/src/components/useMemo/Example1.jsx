import React from 'react'
import { useState, useMemo, memo, useCallback } from 'react';

export default function Example1() {
    const [count, setCount] = useState(0);  
    const [name, setName] = useState("");

    // Expensive calculation (simulated with a loop)
    const calcSimulationWithMemoNoDependencies = useMemo(() => {
        console.log("Expensive calculation running...");
        console.log("Current count:", count);

        let total = 0;
        for (let i = 0; i < 1000; i++) {
            total += i;
            console.log("Current total inside loop:", total);
        }
        console.log("Calculation completed with count:", count);
        return total;
    }, [count]); // Empty dependency array means this runs only once

    const calcSimulationWithMemoWithDependencies = useMemo(() => {
        console.log("Expensive calculation running...");
        console.log("Current count:", count);

        let total = 0;
        for (let i = 0; i < 1000; i++) {
            total += i;
            console.log("Current total inside loop:", total);
        }
        
        console.log("Calculation completed with count:", count);
        return total;
    }, []); // Runs when count or name changes

    const calcSimulationWithoutMemoNoDependencies = () => {
        console.log("Expensive calculation running...");
        console.log("Current count:", count);

        let total = 0;
        for (let i = 0; i < 1000; i++) {
            total += i;
            console.log("Current total inside loop:", total);
        }
        console.log("Calculation completed with count:", count);
        return total;
    }; // No memoization, runs on every render

  return (
    <div className='flex flex-col space-y-[20px]'>
        <h2 className='text-lg font-bold'>useMemo</h2>
        <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
          <p><b>Count</b>: {count}</p>
          <button
            className='border border-black px-2 py-1 rounded-md'
            onClick={() => setCount(count + 1)}
          >
            Increment Count
          </button>
        </div>

        <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
          {/* <p><b>Calculation (No Dependencies)</b>: {calcSimulationWithMemoNoDependencies}</p> */}
          {/* <p><b>Calculation (With Dependencies)</b>: {calcSimulationWithMemoWithDependencies}</p> */}
          <p><b>Calculation (Without Memo)</b>: {calcSimulationWithoutMemoNoDependencies()}</p>
        </div>

        <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='Enter your name'
            className='border border-gray-400 p-[10px] rounded-[4.5px]'
          />
          <p><b>Name</b>: {name}</p>
        </div>
    </div>
  )
}
