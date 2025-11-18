import React from 'react'
import { CART_ACTIONS, initialCartState, products } from '../../data/example/shopping'
import {useState, useEffect, useReducer} from 'react'

export default function ShoppingCart() {
    function cartReducer(state, action) {
        switch(action.type) {
            case CART_ACTIONS.ADD_ITEM:{
                const existingItem = state.items.find(item => item.id === action.payload.id);

                if (existingItem) {
                    return {
                        ...state,
                        items: state.items.map(item =>
                            item.id === action.payload.id
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        )
                    };
                }

                return {
                    ...state,
                    items: [...state.items, {...action.payload, quantity: 1}]
                };
            }
            case CART_ACTIONS.UPDATE_QUANTITY:{
                const {id, quantity} = action.payload;

                if (quantity <= 0) {
                    return {
                        ...state,
                        items: state.items.filter(item => item.id !== id)
                    };
                }

                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === id
                            ? { ...item, quantity }
                            : item
                    )
                };
            }
            case CART_ACTIONS.REMOVE_ITEM:{
                return {
                    ...state,
                    items: state.items.filter(item => item.id !== action.payload.id)
                };
            }
            case CART_ACTIONS.APPLY_COUPON:
                return {
                    ...state,
                    coupon: action.payload
                };
            case CART_ACTIONS.CLEAR_CART:
                return {
                    ...state,
                    items: [],
                    coupon: null
                };
            // case CART_ACTIONS.SET_SHIPPING_METHOD:
            //     return state;
            case CART_ACTIONS.SET_SHIPPING_COST:
                return {
                    ...state,
                    shippingCost: action.payload
                };
            default:
                return state;
        }  
    }

    // Move useReducer and functions to component level
    const [cartState, dispatch] = useReducer(cartReducer, initialCartState);

    const subTotal = cartState.items.reduce((total, item) => total + item.price * item.quantity, 0);
    const discount = cartState.coupon ? subTotal * cartState.coupon.discount : 0;
    const tax = (subTotal - discount) * cartState.taxRate;
    const total = subTotal - discount + tax + cartState.shippingCost;

    const addToCart = (item) => {
        dispatch({type: CART_ACTIONS.ADD_ITEM, payload: item});
    };
    
    const updateItemQuantity = (id, quantity) => {
        dispatch({type: CART_ACTIONS.UPDATE_QUANTITY, payload: {id, quantity}});
    };

    const removeFromCart = (id) => {
        dispatch({type: CART_ACTIONS.REMOVE_ITEM, payload: {id}});
    };

    const applyCoupon = (coupon) => {
        dispatch({type: CART_ACTIONS.APPLY_COUPON, payload: coupon});
    };

    const clearCart = () => {
        dispatch({type: CART_ACTIONS.CLEAR_CART});
    };

    const setShippingCost = (cost) => {
        dispatch({type: CART_ACTIONS.SET_SHIPPING_COST, payload: cost});
    };

  return (
    <div className='w-full flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
        <h2 className='text-[20px] font-bold'>Shopping Cart</h2>

        {/* Products Section */}
        <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[10px]'>
            <h3 className='font-bold text-[16px]'>Available Products:</h3>

            {products.length === 0 ? (
                <p><i>No available products</i></p>
            ) : (
                products.map(product => (
                    <div key={product.id} className='flex flex-col space-y-[10px] border border-black p-[10px] rounded-[4.5px]'>
                        <div>
                            <h4 className='font-semibold'>{product.name}</h4>
                            <p className='text-sm text-gray-600'>{product.description}</p>
                            <p className='text-sm font-bold'>${product.price.toFixed(2)}</p>
                        </div>
                        <button 
                            className='bg-blue-500 text-white px-[10px] py-[5px] rounded-[4px] hover:bg-blue-600'
                            onClick={() => addToCart(product)}
                        >
                            Add to Cart
                        </button>
                    </div>
                ))
            )}
        </div>

        {/* Cart Items Section */}
        <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[10px]'>
            <h3 className='font-bold text-[16px]'>Cart Items ({cartState.items.length}):</h3>

            {cartState.items.length === 0 ? (
                <p><i>Your cart is empty</i></p>
            ) : (
                <>
                    {cartState.items.map(item => (
                        <div key={item.id} className='flex justify-between items-center border-b border-gray-300 pb-[10px]'>
                            <div className='flex-1'>
                                <h4 className='font-semibold'>{item.name}</h4>
                                <p className='text-sm text-gray-600'>${item.price.toFixed(2)} each</p>
                            </div>
                            
                            <div className='flex items-center space-x-[10px]'>
                                <div className='flex items-center space-x-[5px]'>
                                    <button 
                                        className='text-white'
                                        onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                                    >
                                        -
                                    </button>
                                    <span className='px-[10px]'>{item.quantity}</span>
                                    <button 
                                        className='text-white'
                                        onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                                    >
                                        +
                                    </button>
                                </div>
                                
                                <p className='font-bold min-w-[80px] text-right'>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                                
                                <button 
                                    className='bg-red-500 text-white px-[8px] py-[2px] rounded hover:bg-red-600'
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className='border-t border-gray-300 pt-[10px] space-y-[5px]'>
                        <div className='flex justify-between'>
                            <span>Subtotal:</span>
                            <span>${subTotal.toFixed(2)}</span>
                        </div>
                        
                        {discount > 0 && (
                            <div className='flex justify-between text-green-600'>
                                <span>Discount:</span>
                                <span>-${discount.toFixed(2)}</span>
                            </div>
                        )}
                        
                        <div className='flex justify-between'>
                            <span>Tax:</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        
                        <div className='flex justify-between'>
                            <span>Shipping:</span>
                            <span>${cartState.shippingCost.toFixed(2)}</span>
                        </div>
                        
                        <div className='flex justify-between font-bold text-lg border-t border-gray-300 pt-[5px]'>
                            <span>Total:</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className='flex justify-between space-x-[10px] flex-row w-full'>
                        <button 
                            className= 'w-full text-white'
                            onClick={clearCart}
                        >
                            Clear Cart
                        </button>
                        
                        <button 
                            className='w-full text-white'
                        >
                            Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    </div>
  )
}
