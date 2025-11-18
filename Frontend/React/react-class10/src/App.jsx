import './App.css'
import DataComponent from './components/example/DataComponent'
import ArticleList from './components/example/exercise/ArticleList'
import WeatherApp from './components/example/exercise/WeatherApp'
import UserManagement from './components/example/user-management/UserManagement'

function App() {
  return (
    <div className='flex flex-col space-y-[10px]'>
      {/* <DataComponent/> */}
      <UserManagement/>

      <WeatherApp/>
      <ArticleList/>
    </div>
  )
}

export default App
