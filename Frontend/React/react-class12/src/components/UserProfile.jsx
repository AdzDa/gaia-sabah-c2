import React from 'react'
import { useParams } from 'react-router-dom';

const users = [
  {id: 1, name: 'Alice', age: 28, email: 'alice@example.com'},
  {id: 2, name: 'Bob', age: 32, email: 'bob@example.com'},
  {id: 3, name: 'Charlie', age: 25, email: 'charlie@example.com'},
  {id: 4, name: 'Diana', age: 30, email: 'diana@example.com', category: 'user' }
];

const secondUsers = {
    1: {name: 'Alice', age: 28, email: 'alice@example.com'},
    2: {name: 'Bobby', age: 32, email: 'bobby@example.com'},
    3: {name: 'Charlie', age: 25, email: 'charlie@example.com'},
    // 4: {name: 'Diana', age: 30, email: 'diana@example.com'}
};

export default function UserProfile({userGroup}) {
    const {id} = useParams();
    // const {ids} = useParams();
    
    let user;
    if (userGroup === "user") {
        user = secondUsers[id];
    } else {
        user = users.find(user => user.id === parseInt(id));
    }

    if (!user) {
        return (
            <div className='border border-black rounded-[4.5px] p-[20px]'>
                <h2 className='text-xl font-bold mb-4'>User Not Found</h2>
                <p><i>The user with ID "{id}" does not exist.</i></p>
            </div>
        )
    }   
    
  return (
    <div className='border border-black rounded-[4.5px] p-[20px]'>
        <div className='border border-black p-[20px] rounded-[4.5px]'>
            <h2 className='text-xl font-bold mb-4'>User Profile</h2>
            <p><strong>Data Source:</strong> {userGroup === "user" ? "Object (secondUsers)" : "Array (users)"}</p>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Email:</strong> {user.email}</p>
        </div>
    </div>
  )
}
