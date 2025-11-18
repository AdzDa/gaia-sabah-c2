import './App.css'
import { memo, useState, useCallback } from 'react';
import SecChildComponent from './components/SecChildComponent';
import Example1 from './components/useMemo/Example1';

const ChildComponent = memo(({ name }) => {
  console.log("Child Component Rendered");
  return (
    <div>
      <h2>This is the Child Component</h2>
      <p>Hello, <b>{name}</b></p>
    </div>
  )
});

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");
  const names = [
    'Alice',
    'Bob',
    'Charlie',
    'David',
    'Eve'
  ]

  const changeName = () => {
    const randomIndex = Math.floor(Math.random() * names.length);
    setName(names[randomIndex]);

    console.log("Name changed to:", names[randomIndex]);
    console.log(`Current index: ${randomIndex}`);
  };

  const [nameWithoutMemo, setNameWithoutMemo] = useState("John");

  const changeNameWithoutMemo = () => {
    const randomIndex = Math.floor(Math.random() * names.length);
    setNameWithoutMemo(names[randomIndex]);

    console.log("Name changed to:", names[randomIndex]);
    console.log(`Current index: ${randomIndex}`);
  };

  const handleClickWithoutCallback = () => {
    console.log("Button clicked - Without Callback");
  };

  const handleClickWithCallback = useCallback(() => {
    console.log("Button clicked - With Callback");
  }, []);

  return (
    <div className='flex flex-col space-y-[40px]'>
      <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[4.5px]'>
        <h2><b>Performance Optimization - with Memo</b></h2>

        <div>
          <p>Check the console log to see how many times the ChildComponent renders. Click the button to see how it affects rendering</p>
        </div>
        <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[4.5px]'>
          <h3><b>Count: </b>{count}</h3>

          <button onClick={() => {
            setCount(count + 1);
            console.log("Rendered");
          }}>
            Increase
          </button>
        </div>

        <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[4.5px]'>
          {/* <h3><b>Name: </b>{name}</h3> */}
          <ChildComponent name={name} />

          <button onClick={changeName}>
            Change Name
          </button>
        </div>
      </div>

      <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[4.5px]'>
        <h2><b>Performance Optimization - without Memo</b></h2>

        <div>
          <p>Check the console log. This time child component will render regardless which button is clicked. Click the button to see how it affect rendering</p>
        </div>
        <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[4.5px]'>
          <h3><b>Count: </b>{count}</h3>

          <button onClick={() => setCount(count + 1)}>
            Increase
          </button>
        </div>

        <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[4.5px]'>
          <h3><b>Name: </b>{nameWithoutMemo}</h3>
          {/* <ChildComponent name={name} /> */}

          <button onClick={changeNameWithoutMemo}>
            Change Name
          </button>
        </div>
      </div>

      <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[4.5px]'>
        <h2><b>Performance Optimization - with and without Callback</b></h2>

        <div>
          <p>Check the console log. This time child component will render regardless which button is clicked. Click the button to see how it affect rendering</p>
        </div>
        <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[4.5px]'>
          <h3><b>Count: </b>{count}</h3>

          <button onClick={() => setCount(count + 1)}>
            Increase
          </button>
        </div>

        <div className='flex flex-col space-y-[10px] border border-black p-[20px] rounded-[4.5px]'>
          <SecChildComponent
            name={name}
            label="Without Callback"
            onButtonClick={handleClickWithoutCallback}
            // onButtonClick={handleClickWithCallback}
          />

          <SecChildComponent
            name={name}
            label="With Callback"
            onButtonClick={handleClickWithCallback}
          />
        </div>
      </div>

      <div className='border border-black rounded-[4.5px] p-[20px]'>
          <Example1/>
      </div>
    </div>
  )
}

export default App
