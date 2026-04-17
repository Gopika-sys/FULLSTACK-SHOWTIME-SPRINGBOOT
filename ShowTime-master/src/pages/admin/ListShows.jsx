/*import { useEffect } from 'react';
import React, { useState } from "react";
import { dummyShowsData } from "../../assets/assets";
import Title from '../../components/admin/Title';

const ListShows= () => {
  const  currency = import.meta.env.VITE_CURRENCY

  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  const getAllShows = async () => {
    try{
      setShows([{
        movie:dummyShowsData[0],
        showDateTime: "2025-06-30T02:30:00.0002",
        showPrice: 59,
        occupiedSeats:{
          A1:"user_1",
          B1:"user_2",
          C1:"user_3"
        }
      }]);
      setLoading(false);
    }catch(error){
      console.log(error);
    }
    
  }
  useEffect(()=>{
    getAllShows();
  },[]);


  return !loading ? (
  <>
  <Title text1="List" text2="Shows" />
  <div className='max-w-4xl mt-6 overflow-x-auto'>
    <table className='w-full border-collapse rounded-md overflow-hidden
    text-nowrap'>
      <thead>
        <tr className='bg-primary/20 text-left text-white'>
        <th className='p-2 font-medium pl-5'>Movie Name</th>
        <th className='p-2 font-medium pl-5'>Show Time</th>
        <th className='p-2 font-medium pl-5'>Total Bookings</th>
        <th className='p-2 font-medium pl-5'>Earnings</th>

        </tr>
      </thead>

    </table>

  </div>

  </>
  ) : <Loading />
};
export default ListShows;
*/

import React, { useEffect, useState } from "react";
import { dummyShowsData } from "../../assets/assets";
import Title from '../../components/admin/Title';

const ListShows = () => {
    const currency = import.meta.env.VITE_CURRENCY || "$";

    const [shows, setShows] = useState([]);
    const [loading, setLoading] = useState(true);

    // Helper function to get the exact format: Mon, June 30 at 8:00 AM
    const formatShowTime = (dateString) => {
        const date = new Date(dateString);
        
        const datePart = date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'long',
            day: 'numeric'
        });

        const timePart = date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });

        return { datePart, timePart };
    };

    const getAllShows = async () => {
        try {
            // Mocking data based on your project structure
            if (dummyShowsData && dummyShowsData.length > 0) {
                setShows([{
                    _id: "show_001",
                    movie: dummyShowsData[0],
                    showDateTime: "2025-06-30T08:00:00.000Z",
                    showPrice: 59,
                    occupiedSeats: {
                        A1: "user_1",
                        B1: "user_2",
                        C1: "user_3"
                    }
                }]);
            }
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        getAllShows();
    }, []);

    if (loading) {
        return (
            <div className='flex items-center justify-center min-h-[60vh] w-full'>
                <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className='pb-10'>
            <Title text1="List" text2="Shows" />

            <div className='max-w-5xl mt-8 overflow-x-auto rounded-2xl border border-white/5 bg-[#161012] shadow-2xl'>
                <table className='w-full text-left border-collapse'>
                    <thead>
                        <tr className='bg-primary/10 text-white border-b border-white/5'>
                            <th className='p-5 font-semibold pl-8 uppercase text-[11px] tracking-widest text-gray-400'>Movie</th>
                            <th className='p-5 font-semibold uppercase text-[11px] tracking-widest text-gray-400'>Show Time</th>
                            <th className='p-5 font-semibold text-center uppercase text-[11px] tracking-widest text-gray-400'>Bookings</th>
                            <th className='p-5 font-semibold text-right pr-10 uppercase text-[11px] tracking-widest text-gray-400'>Earnings</th>
                        </tr>
                    </thead>

                    <tbody className='text-gray-300'>
                        {shows.map((show) => {
                            const { datePart, timePart } = formatShowTime(show.showDateTime);
                            const bookingCount = Object.keys(show.occupiedSeats || {}).length;

                            return (
                                <tr key={show._id} className='border-b border-white/5 hover:bg-white/[0.02] transition-colors'>
                                    {/* Movie Info */}
                                    <td className='p-4 pl-8'>
                                        <div className='flex items-center gap-4'>
                                            <img 
                                                src={show.movie?.poster_path} 
                                                className='w-10 h-14 object-cover rounded shadow-md border border-white/10' 
                                                alt="" 
                                            />
                                            <span className='font-bold text-gray-100'>{show.movie?.title}</span>
                                        </div>
                                    </td>

                                    {/* Date & Time Column: Fixed Format */}
                                    <td className='p-4'>
                                        <div className='flex items-center gap-1.5 whitespace-nowrap'>
                                            <span className='text-gray-200 font-medium'>{datePart}</span>
                                            <span className='text-gray-500 text-xs'>at</span>
                                            <span className='text-primary font-bold'>{timePart}</span>
                                        </div>
                                    </td>

                                    {/* Bookings */}
                                    <td className='p-4 text-center'>
                                        <span className='px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-gray-400 uppercase'>
                                            {bookingCount} Sold
                                        </span>
                                    </td>

                                    {/* Earnings */}
                                    <td className='p-4 text-right pr-10 font-bold text-white'>
                                        {currency}{bookingCount * show.showPrice}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                {shows.length === 0 && (
                    <div className='p-20 text-center text-gray-500 italic'>
                        No shows found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ListShows;
