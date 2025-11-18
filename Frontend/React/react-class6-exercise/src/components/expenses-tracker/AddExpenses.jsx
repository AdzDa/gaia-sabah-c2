import React, { useState } from 'react'
import FormField from '../FormField'

export default function AddExpenses({
    categoryList,
    addExpense,
    expenseList
}) {
    const [expense, setExpense] = useState({
        category: '',
        description: '',
        amount: ''
    })

    const handleAddExpense = () => {
        if (expense.category && expense.description && expense.amount) {
            const newExpense = {
                id: expenseList.length + 1, // Incrementing ID based on current list length
                category: expense.category,
                description: expense.description,
                amount: parseFloat(expense.amount),
                date: new Date().toLocaleDateString()
            }
            addExpense(newExpense)
            setExpense({ category: '', description: '', amount: '' }) // Reset form
        } else {
            alert('Please fill all required fields')
        }
    }

  return (
    <div className='w-full flex flex-col justify-between border border-black rounded-[4.5px] p-[20px]'>
        <div className='w-full flex flex-col space-y-[20px] items-center'>
            <h2 className='text-center'>Add Expenses</h2>

            <div className='w-full flex flex-col space-y-[20px]'>
                <div className='w-full flex flex-col space-y-[10px]'>
                    <label className='font-bold'>Category</label>
                    <select 
                        name="category" 
                        value={expense.category}
                        onChange={e => setExpense({...expense, category: e.target.value})}
                        className='p-2 border border-gray-300 rounded'
                    >
                        <option value="">Select category</option>
                        {categoryList.map((category) => (
                            <option key={category.id} value={category.name}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <FormField
                    label="Description"
                    placeholder="Enter description"
                    type="text"
                    name="description"
                    value={expense.description}
                    onChange={e => setExpense({...expense, description: e.target.value})}
                />

                <FormField
                    label="Amount"
                    placeholder="Enter amount"
                    type="number"
                    name="amount"
                    value={expense.amount}
                    onChange={e => setExpense({...expense, amount: e.target.value})}
                />
            </div>
        </div>

        <button
            onClick={handleAddExpense}
        >
            + Add Expense
        </button>
    </div>
  )
}
