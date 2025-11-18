import dummyData from "../dummyData/DummyData";

export default function ProductCard({productName, price, stock, rating, picUrl}) {
    return (
        // <div className="flex flex-row space-x-[10px]">
        //     {dummyData.map((item) => (
        //         <div key={item.id} className="w-[300px] h-[500px] flex flex-col space-y-[10px] border border-black p-[10px] rounded-[4.5px]">
        //             <img 
        //                 src={item.picUrl} 
        //                 alt={item.productName} 
        //                 className="w-full h-[300px] object-cover mb-[10px]"
        //             />
        //             <h2 className="text-lg font-semibold text-black">{item.productName}</h2>
        //             <p className="text-gray-600">Price: RM {item.price}</p>
        //             <p className="text-gray-600">Stock: {item.stock}</p>
        //             <p className="text-yellow-500">Rating: *{item.rating}</p>

        //             <button>
        //                 Add to Cart
        //             </button>
        //         </div>
        //     ))}
        // </div>

        <div>
            <div className="w-[300px] h-[500px] flex flex-col space-y-[10px] border border-black p-[10px] rounded-[4.5px]">
                <img 
                    src={item.picUrl} 
                    alt={item.productName} 
                    className="w-full h-[300px] object-cover mb-[10px]"
                />
                <h2 className="text-lg font-semibold text-black">{item.productName}</h2>
                <p className="text-gray-600">Price: RM {item.price}</p>
                <p className="text-gray-600">Stock: {item.stock}</p>
                <p className="text-yellow-500">Rating: *{item.rating}</p>

                <button>
                    Add to Cart
                </button>
            </div>                
        </div>
    );
}