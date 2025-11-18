import React from 'react'
import Input from './FormField'
import FormField from './FormField';

export default function EventDemo() {
    const handleEvent = (e) => {
        e.preventDefault();
        e.stopPropagation();

        console.log(`Event Type: ${e.type}`);
        console.log(`Input Value: ${e.target.value}`);
        console.log(`Event Target: ${e.target}`);
        console.log('Current Target:', e.currentTarget);
        console.log('Key Pressed:', e.key);
        console.log('Mouse button:', e.button);
    
    }

  return (
    <div className='w-full p-[20px] border border-black rounded-[4.5px]'>
        <FormField
            label="Event Demo"
            type="text"
            name="eventDemo"
            value=""
            // onChange={() => {}}
            placeholder="Type something..."
            className=""
            // onClick={handleEvent}
            onKeyDown={handleEvent}
        />
    </div>
  )
}