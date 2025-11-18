import React from 'react'

export default function Cart({ 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    addQty,
    reduceQty
}) {

    const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)

    const handleQuantityChange = (itemId, newQuantity) => {
    updateQuantity(itemId, parseInt(newQuantity))
  }

  return (
    <div className='w-full border border-black rounded-[4.5px] p-[20px] flex flex-col space-y-[20px] items-center'>
        <h2>Cart</h2>

        <div className='w-full'>
            {cartItems.length === 0 ? (
                <div className='text-center text-gray-500 py-8'>
                    <p>Your cart is empty</p>
                    <p className='text-sm'>Add some products to get started!</p>
                </div>
            ) : (
                <div className='space-y-4'>
                    <p className='text-end'><i>Showing {cartItems.length} items</i></p>
                    {cartItems.map(item => (
                        <div key={item.id} className='border border-gray-300 rounded-[4.5px] p-4 flex flex-row justify-between items-center'>
                            <div className='flex flex-row space-x-[10px] items-center'>
                                <div className='w-[100px] h-[100px] rounded-[4.5px] overflow-hidden'>
                                    <img 
                                        src={item.img} 
                                        alt={item.name} 
                                        className='object-cover' 
                                    />
                                </div>
                                <div>
                                    <h4 className='font-bold'>{item.name}</h4>
                                    <p className='text-gray-600'>RM {item.price}</p>
                                    <p className='text-sm text-gray-500'>{item.category}</p>
                                </div>
                            </div>
                            
                            <div className='flex flex-col space-y-[10px]'>
                                <div className='flex flex-row space-x-[4px] items-center'>
                                    <label className='text-sm'>Qty:</label>
                                    <input 
                                        type="number" 
                                        min="1" 
                                        value={item.quantity}
                                        onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                                        className='w-16 p-1 border border-gray-300 rounded text-center'
                                    />

                                    <button className='button-secondary'
                                        onClick={() => addQty(item.id)}
                                    >
                                        +
                                    </button>
                                    <button className='button-secondary'
                                        onClick={() => reduceQty(item.id)}
                                    >
                                        -
                                    </button>
                                </div>

                                <div className='flex flex-row space-x-[10px] items-center'>                                
                                    <div className='w-full'>
                                        <p className='font-bold'>RM {(item.price * item.quantity).toFixed(2)}</p>
                                    </div>

                                    <button 
                                        onClick={() => removeFromCart(item.id)}
                                        className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors'
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    <div className='border-t pt-4 mt-4'>
                        <div className='flex flex-row justify-between items-center'>
                            <div className='flex flex-col space-y-[4px] w-full'>
                                <div className='w-full flex flex-row justify-between'>
                                    <h3 className='text-xl font-bold w-[100px]'>Total:</h3>
                                    <h3 className='text-xl font-bold'>RM {totalPrice.toFixed(2)}</h3>
                                </div>

                                <button 
                                    className='bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition-colors'
                                    onClick={() => {
                                        console.log("Checked out item(s): ", cartItems, "Total Price: RM " + totalPrice.toFixed(2));
                                        alert(`Checkout successful! Total Price: RM ${totalPrice.toFixed(2)}`);
                                    }}
                                >
                                    Checkout
                                </button>

                                <button 
                                    className='button-secondary'
                                    onClick={() => {
                                        console.log("Clearing cart items");
                                        alert("All items have been removed from the cart.");
                                        cartItems.forEach(item => removeFromCart(item.id));
                                    }}
                                >
                                    Clear all
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    </div>
  )
}
