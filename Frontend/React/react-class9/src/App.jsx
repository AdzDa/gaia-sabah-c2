import './App.css'
import LifeCycleDemo from './components/LifeCycleDemo'
import RealTimeClock from './components/RealTimeClock'
import UserProfile from './components/UserProfile'
import WindowTracker from './components/WindowTracker'

function App() {
  return (
    <div className='flex flex-row space-x-[20px]'>
      {/* <LifeCycleDemo /> */}

      <div className='flex flex-col space-y-[20px]'>
        <RealTimeClock/>
        <WindowTracker/>
      </div>
      
      <UserProfile/>
    </div>
  )
}

export default App
