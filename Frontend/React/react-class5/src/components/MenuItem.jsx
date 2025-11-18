import React from 'react'

export default function MenuItem({ menuData }) {
  const onOrder = (id, name, price) => {
    alert(`Order: id-${id}; ${name} - RM ${price}`);
    console.log(`Order: id-${id}; ${name} - RM ${price}`);
  }

  console.log('MenuData:', menuData);

  if (!menuData) {
    return <div>No menu items available</div>;
  }

  return (
    <div className='justify-center items-center flex flex-wrap gap-[20px]'>
        {menuData.map(menuItem => {
            const {
                id = 0,
                name = "N/A",
                price = "N/A",
                description = "N/A",
                img = "",
                calories = 0,
                isVegetarian = false,
                isSpicy = false,
                category = "N/A"
            } = menuItem || {};

            return (
                <div key={id} className='w-[350px] h-[550px] p-[20px] border border-gray-300 rounded-[8px] flex flex-col space-y-[10px] shadow-sm hover:shadow-md transition-shadow justify-between'>
                    <div className='flex flex-col space-y-[10px] h-[300px] justify-between'>
                        <div className='flex flex-col space-y-[10px]'>
                            <div className='flex flex-col space-y-[10px]'>
                                <div className='rounded-[4.5px] w-full h-[200px]'>
                                    <img src={img} alt={name} className='w-full h-full object-cover'/>
                                </div>
                                <h2><b>{name}</b></h2>                    
                            </div>

                            <div>
                                <p>Price: <b>RM {price}</b></p>
                                <p>Description: <i><b>{description}</b></i></p>
                                <p>Category: <b>{category}</b></p>
                            </div>
                        </div>

                    </div>
                    
                    <div className='flex flex-col space-y-[10px]'>
                        <div className='flex flex-row space-x-[10px] justify-end'>
                            {isSpicy && (
                                <div className='border rounded-[4.5px] text-white bg-red-500 border-red-500 px-[15px] py-[4px]'>
                                    <p><b>Spicy</b></p>            
                                </div>
                            )}

                            {isVegetarian && (
                                <div className='border rounded-[4.5px] text-white bg-green-500 border-green-500 px-[15px] py-[4px]'>
                                    <p><b>Vegetarian</b></p>            
                                </div>
                            )}
                        </div>

                        <button 
                            onClick={() => onOrder(id, name, price)}
                            className='w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors'
                        >
                            Order
                        </button>
                    </div>
                </div>
            );
        })}

        {/* <div>
            <img src={img} alt={name} className='w-full h-auto'/>
            <h2><b>{name}</b></h2>

            <div>
                <p>Price: <b>${price}</b></p>
                <p>Description: <i><b>{description}</b></i></p>
                <p>Category: <b>{category}</b></p>
            </div>

            <div className='flex flex-row space-x-[10px] justify-end'>
                <div>
                    <p>{isSpicy ? "Spicy" : ""}</p>            
                </div>
    
                <div>
                    <p>{isVegetarian ? "Vegetarian" : ""}</p>
                </div>

                {isSpicy && (
                    <div className='border rounded-[4.5px] text-white bg-red-500 border-red-500 px-[15px] py-[4px]'>
                        <p><b>Spicy</b></p>            
                    </div>
                )}

                {isVegetarian && (
                    <div className='border rounded-[4.5px] text-white bg-green-500 border-green-500 px-[15px] py-[4px]'>
                        <p><b>Vegetarian</b></p>            
                    </div>
                )}
            </div>

            <button 
                onClick={() => onOrder(id)}
                className='w-full'
            >
                Order
            </button>
        </div> */}
    </div>
  )
}