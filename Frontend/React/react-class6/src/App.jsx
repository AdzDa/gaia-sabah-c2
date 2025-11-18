import { useState } from 'react';
import './App.css'
import Counter from './components/Counter';
import FormFields from './components/FormFields';

function App() {
  // Used for Form
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setUserData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  }

  // Used for TODO List
  const [todo, setTodo] = useState({
    task: '',
    description: '',
    date: ''
  });

  const [todoList, setTodoList] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);

  const handleTodoInputChange = (e) => {
    setTodoInput(e.target.value);
  };

  const handleAddTodo = () => {
    if (todoInput.trim() !== '') {
      setTodoList((prevList) => [...prevList, todoInput.trim()]);
      setTodo('');
    }
  }

  return (
    <div className='flex flex-col justify-center items-center space-y-[20px]'>
      {/* <Counter/> */}

      <d justify-left align-startiv className='flex flex-row space-x-[20px]'>
        <div  className='w-[400px] border border-black rounded-[10px] flex flex-col justify-center items-center space-y-[20px] p-[20px]'>
          <h2 className='font-bold text-xl text-black'>Form</h2>

          <FormFields
            type="text"
            name="firstName"
            placeholder="Enter your first name"
            label="First Name"
            value={userData.firstName}
            // onChange={(e) => handleInputChange('firstName', e.target.value)}
            onChange = {handleInputChange}
          />

          <FormFields
            type="text"
            name="lastName"
            placeholder="Enter your last name"
            label="Last Name"
            value={userData.lastName}
            // onChange={(e) => handleInputChange('lastName', e.target.value)}
            onChange = {handleInputChange}
          />

          <FormFields
            type="text"
            name="email"
            placeholder="Enter your email"
            label="Email"
            value={userData.email}
            // onChange={(e) => handleInputChange('email', e.target.value)}
            onChange = {handleInputChange}
          />

          <FormFields
            type="text"
            name="phoneNumber"
            placeholder="Enter your Hp number"
            label="Phone Number"
            value={userData.phoneNumber}
            // onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
            onChange = {handleInputChange}
          />

          <button className='w-full'>
            Submit
          </button>
        </div>
        
        <div className='flex flex-col w-[400px] border border-black rounded-[4.5px] p-[20px]'>
          Data Entered:
          <p><b>First Name:</b> {userData.firstName}</p>
          <p><b>Last Name:</b> {userData.lastName}</p>
          <p><b>Email:</b> {userData.email}</p>
          <p><b>Phone Number:</b> {userData.phoneNumber}</p>
        </div>
      </d>

      <div className='flex flex-col w-full space-y-[20px] border-black border rounded-[4.5px] p-[20px]'>
        <h2 className='font-bold text-black'>TODO List</h2>

        <div className='flex flex-col w-full space-y-[10px]'>
          {/* <h3 className='font-bold text-black'>Input:</h3> */}
          <div className='flex flex-col space-y-[10px] '>
            {/* <input 
              type="text" 
              placeholder='Enter your todo item'
              className='border border-black rounded-[4.5px] px-[15px] py-[10px] w-full'
              value={todoInput}
            /> */}
            
            <FormFields
              type="text"
              name="task"
              placeholder="Enter your todo task"
              label="Task"
              value={todo.task}
              onChange={handleTodoInputChange}
            />

            <FormFields
              type="text"
              name="description"
              placeholder="Enter your todo description"
              label="Description"
              value={todo.description}
              onChange={handleTodoInputChange}
            />

            <button 
              onClick={handleAddTodo}
            >
              Submit
            </button>
          </div>
        </div>

        <div className='flex flex-col w-full space-y-[10px] border-t border-black pt-[10px]'>
          <h3 className='font-bold text-black'>Data Entered:</h3>

          <div>
            <table className='w-full border-collapse'>
              <thead>
                <tr className='bg-gray-200 text-black'>
                  <th className='border border-black px-[10px] py-[5px] w-[50px]'>No.</th>
                  <th className='border border-black px-[10px] py-[5px]'>Task</th>
                  <th className='border border-black px-[10px] py-[5px]'>Description</th>
                </tr>
              </thead>
              <tbody>
                {todoList.map((item, index) => (
                  <tr key={index}>
                    <td className='border border-black px-[10px] py-[5px]'>{index + 1}</td>
                    <td className='border border-black px-[10px] py-[5px]'>{item}</td>
                    <td className='border border-black px-[10px] py-[5px]'>{todo.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App
