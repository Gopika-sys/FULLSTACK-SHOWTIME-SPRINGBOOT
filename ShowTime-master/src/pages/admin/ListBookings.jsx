/*import { useEffect } from 'react';
import { useState } from 'react';
import React from "react";
import { dummyBookingData } from '../../assets/assets';
import Title from '../../components/admin/Title';

const ListBookings = () => {
  const currency = import.meta.env.VITE_CURRENCY 

  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getAllBookings = async () => {

      setBookings(dummyBookingData);
      setIsLoading(false);
    };
    useEffect(() => {
      getAllBookings();
    }, []);

  return !isLoading ?(
  <>
  <Title text1="List" text2="Bookings" />
  <div className='max-w-4xl mt-6 overflow-x-auto'>
    <table className='w-full border-collapse rounded-md overflow-hidden
    text-nowrap'>
      <thead>
        <tr className='bg-primary/20 text-left text-white'>
        <th className='p-2 font-medium pl-5'>User Name</th>
         <th className='p-2 font-medium pl-5'>Movie Name</th>
          <th className='p-2 font-medium pl-5'>Show Time</th>
           <th className='p-2 font-medium pl-5'>Seats</th>
            <th className='p-2 font-medium pl-5'>Amount</th>

        </tr>
      </thead>

    </table>

  </div>
    
  </>
  ) : <Loading />
};
export default ListBookings;
*/


import React, { useEffect, useState } from 'react';
import Title from '../../components/admin/Title';
// FIX: Match the exact export name from your assets.js
import { dummyBookingData } from '../../assets/assets'; 

const ListBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const currency = import.meta.env.VITE_CURRENCY || "$";

    useEffect(() => {
        // FIX: Ensure we use the correct variable name here as well
        if (dummyBookingData) {
            setBookings(dummyBookingData);
        }
        setLoading(false);
    }, []);

    if (loading) return <div className="p-5 text-white">Loading...</div>;

    return (
        <div className='w-full'>
            <Title text1="List" text2="Bookings" />

            <div className='mt-8 overflow-x-auto'>
                <div className='min-w-[800px] bg-[#1a1012] border border-primary/20 rounded-xl overflow-hidden shadow-2xl'>
                    
                    {/* Table Header */}
                    <div className='grid grid-cols-[1.5fr_2fr_2fr_1fr_1fr] items-center py-4 px-6 bg-primary/10 border-b border-primary/20 text-gray-400 font-medium text-xs uppercase tracking-wider'>
                        <p>User Name</p>
                        <p>Movie Name</p>
                        <p>Show Time</p>
                        <p className='text-center'>Seats</p>
                        <p className='text-right'>Amount</p>
                    </div>

                    {/* Table Body */}
                    {bookings.map((item, index) => (
                        <div key={index} className='grid grid-cols-[1.5fr_2fr_2fr_1fr_1fr] items-center py-5 px-6 border-b border-primary/10 last:border-0 hover:bg-white/5 transition-colors'>
                            
                            {/* FIX: Access user.name from your data */}
                            <p className='text-white font-bold'>{item.user?.name || "Guest User"}</p>
                            
                            {/* FIX: Access movie.title from your nested show object */}
                            <p className='text-gray-300'>{item.show?.movie?.title}</p>
                            
                            {/* FIX: Access showDateTime from nested show object */}
                            <p className='text-gray-400 text-sm'>
                                {new Date(item.show?.showDateTime).toLocaleString([], {
                                    weekday: 'short', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit'
                                })}
                            </p>
                            
                            {/* FIX: Access bookedSeats and join them so they show as "D1, D2" instead of 0 */}
                            <p className='text-center text-gray-300 font-medium'>
                                {Array.isArray(item.bookedSeats) ? item.bookedSeats.join(', ') : "0"}
                            </p>

                            <p className='text-right text-white font-bold text-lg'>
                                {currency}{item.amount}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ListBookings;