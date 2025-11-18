import React from 'react'
import { products } from '../data/dummy/product'

export default function ProductList({ addToCart }) {
  
  const handleAddToCart = (product) => {
    addToCart(product)
    // Optional: Show success message
    alert(`${product.name} added to cart!`)
  }

  return (
    <div className='w-full flex flex-col space-y-[20px] items-center border border-black rounded-[4.5px] p-[20px]'>
        <h2>Product List</h2>

        <div className='w-full grid grid-cols-3 gap-[20px]'>
            {products.map(product => (
                <div key={product.id} className='w-full border p-[10px] rounded-[4.5px]'>
                    <div className='flex flex-col space-y-[10px]'>
                        <div className='flex flex-col space-y-[5px]'>
                            <div className='w-full h-[250px] rounded-[4.5px] overflow-hidden'>
                                <img src={product.img} alt={product.name} className='w-full h-auto object-cover' />
                            </div>
                            <h3 className='font-bold text-lg'>{product.name}</h3>
                        </div>

                        <div className='flex flex-col space-y-[5px]'>
                            <p className='text-gray-600'>RM {product.price}</p>
                            <p className='text-sm text-gray-500'>{product.description}</p>
                        </div>

                        <div className='flex flex-row space-x-[10px]'>
                            <button className='button-secondary'>Buy Now</button>
                            <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        
    </div>
  )
}
