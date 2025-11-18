import './App.css'
import FormWizard from './components/example/2/FormWizard'
import TicTacToe from './components/example/exercise/1/TicTacToe'
import ShoppingCart from './components/example/ShoppingCart'

function App() {
  return (
    <div className='flex flex-row space-x-[20px]'>
      <ShoppingCart/>
      <FormWizard/>

      <div className='flex flex-col space-y-[10px]'>
        <TicTacToe/>
      </div>
    </div>
  )
}

export default App
