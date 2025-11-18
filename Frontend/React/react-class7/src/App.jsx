import './App.css'
import ContactUs from './components/ContactUs'
import EventDemo from './components/EventDemo'
import InteractiveButton from './components/InteractiveButton'
import KeyboardDemo from './components/KeyboardDemo'

function App() {
  return (
    <div className='w-full flex flex-row space-x-[20px]'>
      <div className='flex flex-col space-y-[20px]'>
        <EventDemo/>
        <InteractiveButton/>
        <KeyboardDemo/>
      </div>

      <div>
        <ContactUs/>
      </div>
    </div>    
  )
}

export default App
