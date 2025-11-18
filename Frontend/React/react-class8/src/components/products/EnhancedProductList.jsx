import React from 'react'

export default function EnhancedProductList({ 
    products,
    userRole
}) {
  return (
    <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] w-full p-[20px]'>
        <h4>EnhancedProductList</h4>

        {products && products.length > 0 ? (
            <div className='flex flex-col space-y-[10px]'>
                <ul className='flex flex-col space-y-[10px]'>
                    {products.map((product) => (
                        <li 
                            key={product.id}
                            className='border border-black rounded-[4.5px] p-[10px]'
                            >
                            {product.name} - RM {product.price.toFixed(2)}
                        </li>
                    )) }
                </ul>

                {userRole === 'admin' && (
                    <button>
                        Edit Products
                    </button>
                )} 
            </div> 
        ) : (
            <p><i>No products available</i></p>
        )}
    </div>
  )
}
