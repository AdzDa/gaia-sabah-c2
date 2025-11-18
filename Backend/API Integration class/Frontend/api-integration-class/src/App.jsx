import './App.css'
import { useState, useEffect } from 'react'
import axios from 'axios'
import FormFields from './components/FormFields'

function App() {
  const API_URL = 'http://localhost:8000'

  const [todos, setTodos] = useState([])
  const [todoId, setTodoId] = useState(null)

  const [books, setBooks] = useState([])
  const [bookId, setBookId] = useState(null)

  const [booksFormData, setBooksFormData] = useState({
    title: '',
    author: '',
    description: '',
    published_year: 2024,  // Changed to number
    isDeleted: false,
    isAvailable: true,
    price: 0,
    quantity: 0
  })

  const [todosFormData, setTodosFormData] = useState({
    title: '',
    description: '',
    completed: false  // Changed from isCompleted to completed
  })
  
  useEffect(() => {
    fetchTodos()
    fetchBooks()
  }, [])

  const fetchTodos = async () => {
    try {
      const response = await axios.get(`${API_URL}/todos`)
      setTodos(response.data)
    } catch (error) {
      console.error('Error fetching todos:', error)
    }
  }

  const fetchBooks = async () => {
    try {
      const response = await axios.get(`${API_URL}/books`)
      setBooks(response.data)
    } catch (error) {
      console.error('Error fetching books:', error)
    }
  }

  // --------------- POST request ---------------
  const createTodo = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(`${API_URL}/todos`, todosFormData)
      setTodos([...todos, response.data])
      setTodosFormData({
        title: '',
        description: '',
        completed: false  // Changed from isCompleted
      })

      fetchTodos()
    } catch (error) {
      console.error('Error creating todo:', error)
      alert('Failed to create todo. Please try again.')
    }
  }

  const createBook = async (e) => {
    e.preventDefault()
    try {
      // const response = await axios.post(`${API_URL}/books`, booksFormData)
      // setBooks([...books, response.data])

      await axios.post(`${API_URL}/books`, 
        {
          title: booksFormData.title,
          author: booksFormData.author,
          description: booksFormData.description,
          published_year: parseInt(booksFormData.published_year) || 2024,  // Convert to integer
          isDeleted: booksFormData.isDeleted,
          isAvailable: booksFormData.isAvailable,
          price: parseInt(booksFormData.price) || 0,  // Ensure it's integer
          quantity: parseInt(booksFormData.quantity) || 0  // Ensure it's integer
        }
      )
      setBooksFormData({
        title: '', 
        author: '',
        description: '',
        published_year: 2024,  // Reset to number
        isDeleted: false,
        isAvailable: true,
        price: 0,
        quantity: 0
      })

      fetchBooks()
    } catch (error) {
      console.error('Error creating book:', error)
      alert('Failed to create book. Please try again.')
    }
  }

  // -------------- PUT Request ---------------

  const updateTodo = async (e) => {
    e.preventDefault()

    try {
      const response = await axios.put(`${API_URL}/todos/${todoId}`, todosFormData)
      setTodos(todos.map(todo => (todo.id === todoId ? response.data : todo)))

      setTodoId(null)
      setTodosFormData({
        title: '',
        description: '',
        completed: false  // Fixed: changed from isCompleted
      })
      fetchTodos()
    } catch (error) {
      console.error('Error updating todo:', error)
      alert('Failed to update todo. Please try again.')
    }
  }

  const updateBook = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.put(`${API_URL}/books/${bookId}`, booksFormData)
      setBooks(books.map(book => (book.id === bookId ? response.data : book)))

      setBookId(null)
      setBooksFormData({
        title: '',  
        author: '',
        description: '',
        published_year: 2024,  // Fixed: changed to number
        isDeleted: false,
        isAvailable: true,
        price: 0,
        quantity: 0
      })
      fetchBooks()
    } catch (error) {
      console.error('Error updating book:', error)
      alert('Failed to update book. Please try again.')
    }
  }

  // -------------- DELETE Request ---------------

  const deleteTodo = async (todoId) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await axios.delete(`${API_URL}/todos/${todoId}`)
        setTodos(todos.filter(todo => todo.id !== todoId))
        fetchTodos()
      } catch (error) {
        console.error('Error deleting todo:', error)
        alert('Failed to delete todo. Please try again.')
      }
      // return
    }
  }

  const deleteBook = async (bookId) => {
    if (!window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`${API_URL}/books/${bookId}`)
        setBooks(books.filter(book => book.id !== bookId))
        fetchBooks()
      } catch (error) {
        console.error('Error deleting book:', error)
        alert('Failed to delete book. Please try again.')
      }
    }
  } 
  
  return (
    <div className="flex flex-row space-y-[20px] justify-center items-center h-full w-full p-[20px]">
      <div className='flex flex-row space-x-[20px]'>
        <div className='w-full flex flex-col space-y-[20px] align-between justify-between bordered-box'>
          <div className='flex flex-col space-y-[10px]'>
            <h4>Add New Books List</h4>

            <div className='flex flex-col space-y-[10px]'>
              <FormFields
                label="Title"
                value={booksFormData.title}
                onChange={(e) => setBooksFormData({...booksFormData, title: e.target.value})}
                placeholder="Enter title"
              />

              <FormFields
                label="Author"
                value={booksFormData.author}
                onChange={(e) => setBooksFormData({...booksFormData, author: e.target.value})}
                placeholder="Enter author"
              />

              <FormFields
                label="Description"
                value={booksFormData.description}
                onChange={(e) => setBooksFormData({...booksFormData, description: e.target.value})}
                placeholder="Enter description"
              />

              <FormFields
                label="Published Year"
                value={booksFormData.published_year}
                onChange={(e) => setBooksFormData({...booksFormData, published_year: e.target.value})}
                placeholder="Enter published year"
              />

              <FormFields
                label="Price"
                value={booksFormData.price}
                onChange={(e) => setBooksFormData({...booksFormData, price: e.target.value})}
                placeholder="Enter price"
              />

              <FormFields
                label="Quantity"
                value={booksFormData.quantity}
                onChange={(e) => setBooksFormData({...booksFormData, quantity: e.target.value})}
                placeholder="Enter quantity"
              />

              {/* <FormFields
                label="Title"
                value={booksFormData.title}
                onChange={(e) => setBooksFormData({...booksFormData, title: e.target.value})}
                placeholder="Enter title"
              />

              <FormFields
                label="Title"
                value={booksFormData.title}
                onChange={(e) => setBooksFormData({...booksFormData, title: e.target.value})}
                placeholder="Enter title"
              /> */}
            </div>
          </div>

          <div className='border-t pt-[10px] w-full flex flex-row space-x-[10px] justify-between'>
            <button
              className='w-full'
              onClick={createBook}
            >
              Add Book
            </button>

            <button
              className='w-full'
              onClick={updateBook}
            >
              Update Book
            </button>
          </div>
        </div>

        <div className='bordered-box w-full'>
          <h4 className='mb-[10px]'>Books List</h4>
          {console.log(books)}

          <div className='w-full flex flex-col space-y-[10px]'>
            {books.map((book) => (
              <div 
                key={book.id} 
                className='p-[10px] border rounded-[4.5px] flex flex-col space-y-[10px]'
              >
                <h5 className='font-bold'>{book.title} by {book.author}</h5>

                <div className=''>
                  <p>{book.description}</p>
                  <p>Published Year: {book.published_year}</p>
                  <p>Price: ${book.price}</p>
                  <p>Quantity: {book.quantity}</p>
                </div>

                <div className='border-t pt-[10px] flex flex-row space-x-[10px]'>
                  <button
                    className='w-full'
                    onClick={() => {
                      setBookId(book.id)
                      setBooksFormData({
                        title: book.title,    
                        author: book.author,
                        description: book.description,
                        published_year: book.published_year,
                        isDeleted: book.isDeleted,
                        isAvailable: book.isAvailable,
                        price: book.price,
                        quantity: book.quantity
                      })
                    }}
                  >
                    Edit
                  </button>
                  
                  <button
                    className='w-full'
                    onClick={() => deleteBook(book.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
