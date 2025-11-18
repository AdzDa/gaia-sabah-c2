import './App.css'
import LoginPage from './components/example1/LoginPage'
import Threads from './components/nested-comments/Threads'
import EnhancedProductList from './components/products/EnhancedProductList'

function App() {
  return (
    <div className="flex flex-col items-center space-y-[20px] p-[20px]">
      <EnhancedProductList
        products={[
          {
            id:1,
            name: 'Laptop',
            price: 1200,
            description: 'A high performance laptop',
          },
          {
            id:2,
            name: 'Smartphone',
            price: 800,
            description: 'A latest model smartphone', 
          }
        ]}
        userRole="admin"
      />

      <div className='w-full'>
        <LoginPage
            // handleLogin={(username, password) => {
            //     console.log('Logging in with', username, password);
            // }}
        />
      </div>

      <div className='w-full'>
        <Threads/>
      </div>
    </div>
  )
}

export default App
