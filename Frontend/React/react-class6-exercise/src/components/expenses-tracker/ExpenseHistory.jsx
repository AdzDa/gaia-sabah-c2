import React from 'react'

export default function ExpenseHistory({ expenseList, removeExpense }) {
    const totalExpenses = expenseList.reduce((total, expense) => total + expense.amount, 0)

    return (
        <div className='w-full flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
            <h2 className='text-center'>Expense History</h2>
            
            <div className='bg-blue-50 p-4 rounded-lg border border-blue-200'>
                <h3 className='text-lg font-bold text-center'>
                    Total Expenses: RM {totalExpenses.toFixed(2)}
                </h3>
            </div>

            <div className='flex flex-col space-y-[10px] mt-[10px]'>
                {expenseList.length === 0 ? (
                    <div className='text-center text-gray-500 py-8'>
                        <p>No expenses yet</p>
                        <p className='text-sm'>Add your first expense above!</p>
                    </div>
                ) : (
                    expenseList.map((expense) => (
                        <div key={expense.id} className='border border-gray-300 rounded-[8px] p-4 bg-gray-50'>
                            <div className='flex justify-between items-start'>
                                <div className='flex-1'>
                                    <h4 className='font-bold text-lg'>{expense.description}</h4>
                                    <div className='flex items-center space-x-2 mb-2'>
                                        <span className='bg-blue-500 text-white px-2 py-1 rounded-full text-xs'>
                                            {expense.category}
                                        </span>
                                        <span className='text-sm text-gray-500'>{expense.date}</span>
                                    </div>
                                </div>
                                
                                <div className='flex items-center space-x-3'>
                                    <span className='w-full font-bold text-lg'>
                                        RM {expense.amount.toFixed(2)}
                                    </span>
                                    {removeExpense && (
                                        <button 
                                            onClick={() => removeExpense(expense.id)}
                                            className='bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition-colors text-sm'
                                        >
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
