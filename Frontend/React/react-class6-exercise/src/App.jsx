import './App.css'
import { useState } from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import TemperatureConverter from './components/TemperatureConverter'
import ExpenseHistory from './components/expenses-tracker/ExpenseHistory'
import AddCategory from './components/expenses-tracker/AddCategory'
import AddExpenses from './components/expenses-tracker/AddExpenses'

function App() {
  const [cartItems, setCartItems] = useState([])
  
  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [...prevItems, { ...product, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      )
    }
  }

  const addQty = (productId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  const reduceQty = (productId) => {
    setCartItems(prevItems => {
      return prevItems.map(item => {
        if (item.id === productId) {
          const newQuantity = item.quantity - 1;

          if (newQuantity <= 0) {
            return null;
          } else {
            return { ...item, quantity: newQuantity };
          }
        }

        return item;
      }).filter(item => item !== null); 
    });
  }

  //-----------------
  const [categoryList, setCategoryList] = useState([])
  const [expenseList, setExpenseList] = useState([])

  const addExpense = (expense) => {
    setExpenseList(prevExpenses => [...prevExpenses, expense]);
  }

  const removeExpense = (expenseId) => {
    setExpenseList(prevExpenses => 
      prevExpenses.filter(expense => expense.id !== expenseId)
    );
  }

  return (
    <div className='w-full p-[20px] flex flex-col space-y-[20px] items-center'>
      <TemperatureConverter/>

      <div className='w-full p-[20px] border border-black rounded-[4.5px] flex flex-col space-y-[20px] items-center'>
        <h1>Shopping Cart</h1>
        <ProductList 
          addToCart={addToCart} 
        />
        <Cart 
          cartItems={cartItems} 
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
          addQty={addQty}
          reduceQty={reduceQty}
        />
      </div>

      <div className='w-full p-[20px] border border-black rounded-[4.5px] flex flex-col space-y-[20px] items-center'>
        <h1>Personal Expenses Tracker</h1>
        
        <div className='w-full flex flex-row justify-between space-x-[10px]'>
          <AddCategory 
            categoryList={categoryList}
            setCategoryList={setCategoryList}
          />
          <AddExpenses 
            categoryList={categoryList}
            addExpense={addExpense}
            expenseList={expenseList}
          />
        </div>

        <ExpenseHistory
          expenseList={expenseList}
          removeExpense={removeExpense}
        />
      </div>
    </div>
  )
}

export default App
