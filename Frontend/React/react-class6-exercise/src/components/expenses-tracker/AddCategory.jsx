import React from 'react'
import FormField from '../FormField'
import { useState } from 'react'

export default function AddCategory({ categoryList, setCategoryList }) {
    const [category, setCategory] = useState({
        categoryName: '',
        description: ''
    })

    const addCategory = () => {
        if (category.categoryName.trim()) {
            const newCategory = {
                id: categoryList.length + 1,
                name: category.categoryName,
                description: category.description
            }
            setCategoryList([...categoryList, newCategory])
            setCategory({ categoryName: '', description: '' }) 
        }
    }

  return (
    <div className='w-full flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
        <h2 className='text-center'>Add Category</h2>

        <div className='w-full flex flex-col space-y-[10px]'>
            <FormField
                label="Category Name"
                placeholder="Enter category name"
                type="text"
                name="categoryName"
                value={category.categoryName}
                onChange={e => setCategory({...category, categoryName: e.target.value})}
            />

            <FormField
                label="Description"
                placeholder="Enter description"
                type="text"
                name="description"
                value={category.description}
                onChange={e => setCategory({...category, description: e.target.value})}
                className='h-[100px]'
            />
        </div>

        <button
            onClick={addCategory}
        >
            + Add Category
        </button>

        <div className='mt-[20px]'>
            <h3>Existing Categories</h3>

            <div className='flex flex-col space-y-[10px] mt-[10px]'>
                {categoryList.length === 0 ? (
                    <div className='text-center text-gray-500 py-8'>
                        <p>No categories yet</p>
                        <p className='text-sm'>Add your first category above!</p>
                    </div>
                ) : (
                    categoryList.map((categoryItem) => (
                        <div key={categoryItem.id} className='flex flex-col space-y-[5px] border border-gray-300 rounded-[8px] px-[15px] py-[10px] bg-gray-100'>
                            <h4 className='font-bold'>{categoryItem.name}</h4>
                            <p className='text-sm text-gray-600'>{categoryItem.description}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    </div>
  )
}


