import React from 'react'
import Input from './Input'
import { useState } from 'react'

export default function KeyboardDemo() {
    const [inputValue, setInputValue] = useState("");
    const [charCount, setCharCount] = useState(0);
    const [wordCount, setWordCount] = useState(0);
    const [recentKeys, setRecentKeys] = useState([]);

    const handleChanges = (e) => {
        const value = e.target.value;
        setInputValue(value);
        setCharCount(value.length);
        setWordCount(value.split(/\s+/).filter(Boolean).length);
    }

    const handleKeyDown = (e) => {
        console.log(`Key Down: ${e.key}`);

        if (e.key === 'Enter') {
            alert('Enter key pressed!');
        } else if (e.key === 'Escape') {
            e.target.value = '';
            console.log('Input cleared on Esc key.');
        } else if (e.key === 'a' && e.ctrlKey) {
            console.log('Ctrl+A: Special action triggered!');
        }

        setRecentKeys(prevKeys => [...prevKeys, e.key].slice(-5), e.key);
    }

    const handleKeyUp = (e) => {
        console.log(`Key Up: ${e.key}`);
    }

  return (
    <div className='w-full border border-black rounded-[4.5px] p-[10px] flex flex-col space-y-[20px]'>
        <h2>Keyboard Demo</h2>

        <div className='flex flex-col space-y-[10px] border-b border-black pb-[10px]'>
            <h3 className='text-left font-bold'>Input:</h3>
            <Input
                type="text"
                name="keyboardDemo"
                value={inputValue}
                placeholder="Type something..."
                className="w-full"
                // onClick={handleEvent}
                onChange={handleChanges}
                onKeyDown={handleKeyDown}
                onKeyUp={handleKeyUp}
            />  
        </div>

        <div className='flex flex-col space-y-[10px] border-b border-black pb-[10px]'>
            <h3 className='text-left font-bold'>Output:</h3>

            <p><b>Character count(s): </b>{charCount}</p>
            <p><b>Word count(s): </b>{wordCount}</p>
            <p><b>Recent Key(s): </b>{recentKeys.join(", ")}</p>
        </div>

        <div className='flex flex-col space-y-[10px]'>
            <h3 className='text-left font-bold'>Special Commands:</h3>

            <ul className='text-left list-disc list-inside'>
                <li><b>Enter:</b> Show alert</li>
                <li><b>Esc:</b> Clear input</li>
                <li><b>Ctrl+A:</b> Special action</li>
            </ul>
        </div>
    </div>
  )
}
