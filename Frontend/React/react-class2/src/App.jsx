import './App.css'
import JSXExample from './components/JSXExample';
import PersonalInfo from './components/PersonalInfo';

function App() {
  return (
    <div className='flex flex-col items-center space-y-[20px]'>
      <header className='border-1 border-solid rounded-[4.5px] p-[20px] flex flex-col items-center space-y-[10px]'>
        <h1>Welcome to React</h1>
        <p>This is a simple React application.</p>

        <div className="border-1 border-solid rounded-[4.5px] px-[15px] py-[10px]">
          <p><b>Current Date: </b>{new Date().toLocaleDateString()}</p>
          <p><b>Current Time: </b>{new Date().toLocaleTimeString()}</p>
        </div>
      </header>

      <JSXExample className="p-[20px] border-1 border-solid rounded-[4.5px]" />
      <PersonalInfo />
    </div>
  )
}

export default App;
