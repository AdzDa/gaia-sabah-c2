import React from 'react'
import { Star } from 'lucide-react';

export default function HeroSection({ restaurantData}) {
    const {
        id,
        img = "",
        name = "N/A",
        address = "N/A",
        phone = "N/A",
        email = "N/A",
        tagline = "N/A",
        rating = 0,
        reviews = 0,
        openingHours = "N/A",
        cuisine = "N/A",
    } = restaurantData || {};

    return (
    <div className='w-full p-[20px] border border-gray-300 rounded-[8px]'>
        <div className='w-full h-[300px] rounded-[4.5px]'>
            <img src={img} alt={name} className='w-full h-auto object-cover'/>
        </div>
        <h1 className="text-2xl font-bold mb-4">{name}</h1>
        <div className='flex flex-col space-y-[10px]'>
            <div>
                <p>Address: <b>{address}</b></p>
                <p>Operation Hours: <b>{openingHours}</b></p>
                <div className='items-center justify-center flex flex-row space-x-[10px]'>
                    <p>Phone: <b>{phone}</b></p>
                    <p>Email: <b>{email}</b></p>
                </div>
            </div>

            <div>
                <p><b><i>"{tagline}"</i></b></p>
            <p><b>{cuisine}</b></p>
            </div>
            <div className="flex justify-center items-center space-x-2">
                <p>Rating:</p>
                <Star className='inline text-yellow-500 fill-current' size={20} />
                <p><b>{rating}</b> - (<b>{reviews}</b> reviews)</p>
            </div>
        </div>
    </div>
  )
}
