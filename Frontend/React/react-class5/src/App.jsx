import './App.css'
import { useState } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import MenuItem from './components/MenuItem'
import { restaurantDetails, menuItems } from './data/dummy/details'
import MenuCategory from './components/MenuCategory'

function App() {
  const [Category, setCategory] = useState('All')

  const filteredMenuItems = Category === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === Category)

  return (
    <div>
      <Header/>

      <div className='flex flex-col justify-center items-center space-y-[40px] p-[20px]'>
        <HeroSection restaurantData={restaurantDetails} />
        <MenuCategory 
          Category={Category} 
          setCategory={setCategory} 
        />
        
        <div className="text-center text-gray-600">
          <p>
            Showing {filteredMenuItems.length} {filteredMenuItems.length === 1 ? 'item' : 'items'}
            {Category !== 'All' && ` in "${Category}"`}
          </p>
        </div>
        
        <MenuItem menuData={filteredMenuItems} />
      </div>
    </div>
  )
}

export default App
