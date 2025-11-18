import './App.css'
import ProductCard from './components/ProductCard.jsx';
import dummyData from "./dummyData/DummyData";

function App() {
  return (
    <div>
      {dummyData.map((item) => (
        <ProductCard key={item.id} {...item}/>
      ))}
    </div>
  )
}

export default App

