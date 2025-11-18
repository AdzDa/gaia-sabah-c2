import './App.css'
import Sidebar from './components/Sidebar.jsx'
import navLink from './data/navigationLink.js'
import Header from './components/Header.jsx'
import Content from './components/Content.jsx'
import Footer from './components/Footer.jsx'

const user = {
  name: 'Adzrul Danin',
  email: 'adzrul@example.com'
}

function App() {
  return (
    <div className="min-h-screen grid grid-cols-[300px_1fr] grid-rows-[auto_1fr_auto]">
      {/* Header spanning full width */}
      <div className="col-span-2">
        <Header>
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-black">LOGO</h1>
            </div>

            <div className='p-[10px] border border-gray-400 rounded-[4.5px] flex flex-row items-center space-x-3'>
              <img src="logo.png" alt="Logo" className="w-8 h-8 rounded-full" />
              <div className='flex flex-col justify-center items-start'>
                <p className="font-semibold text-black">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
            </div>
          </div>
        </Header>
      </div>

      {/* Sidebar on the left */}
      <div className="row-start-2">
        <Sidebar />
      </div>

      {/* Content area on the right */}
      <div className="row-start-2 p-6 bg-gray-50">
        <Content />
      </div>

      {/* Footer spanning full width */}
      <div className="col-span-2">
        <Footer />
      </div>
    </div>
  )
}

export default App