/*import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import React,{useState}from "react";
import { useParams } from "react-router-dom";
import { assets, dummyDateTimeData, dummyShowsData } from "../assets/assets";
import { ArrowRightIcon, ClockIcon } from 'lucide-react';
import isoTimeFormat from '../lib/isoTimeFormat';
import BlurCircle from '../components/BlurCircle';
import toast from 'react-hot-toast';




const SeatLayout = () => {

    const groupRows = [["A", "B"],["C","D"],["E","F"],["G","H"],["I","J"]]



    const {id, date}= useParams();

    const [selectedSeats, setSelectedSeats]=useState([])
    const [selectedTime, setSelectedTime]=useState(null)
    const [show,setShow]=useState(null)

    const navigate=useNavigate();

    const getShow=async()=>{
        const show = dummyShowsData.find(show => show._id ===id)
        if(show){
        setShow({
            movie: show,
            dateTime: dummyDateTimeData
        })
    }
}

const handleSeatClick=(seatId)=>{
    if(!selectedTime){
        return toast("Please select time first")
    }
    if(!selectedSeats.includes(seatId) && selectedSeats.length > 4){
        return toast("You can only select 5 seats")
    }
    setSelectedSeats(prev => prev.includes(seatId) ? prev.filter(seat => seat !==
        seatId) : [...prev, seatId])
    
}


const renderSeats = (row,count=9)=>(
    <div key={row} className='flex gap-2 mt-2'>
        <div className='flex flex-wrap items-center justify-center gap-2'>
            {Array.from({length:count},(_, i)=>{
                const seatId = `${row}${i+1}`;
                return(
                    <button key={seatId} onClick={()=> handleSeatClick 
                        (seatId)} className={`h-8 w-8 rounded border border-primary/
                        60 cursor-pointer ${selectedSeats.includes(seatId) &&
                        "bg-primary text-white"}`}>
                        {seatId}
                        </button>
                    );
                })}
                </div>
        </div>
)

useEffect(()=>{
    getShow();
},[])

    return show?(
        <div className='flex flex-col md:flex-row px-6 md:px-16 lg:px-40 py-30 
        md:pt-50'>
            <div className='w-60 bg-primary/10 border border-primary/20 rounded-lg py-10 
            h-max md:sticky md:top-30'>
                <p className='text-lg font-semibold px-6'>Available Timings</p>
                <div className='mt-5 space-y-1'>
                    {show.dateTime[date].map((item)=>(
                        <div key={item.time} onClick={()=> setSelectedTime(item)} className={`flex items-center gap-2 px-6 py-2 w-max rounded-r-md 
                        cursor-pointer transition ${selectedTime?.time === item.time ? 
                            "bg-primary text-white" : "hover:bg-primary/20"}`}>
                            <ClockIcon className='w-4 h-4'/>
                            <p className='text-sm'>
                                { isoTimeFormat(item.time)}
                            </p>
                            </div>

                    ))}
                </div>
            </div>


            <div className='relative flex-1 flex flex-col items-center max-md:mt-16'>
                <BlurCircle  top='-100px' left='-100px'/>
                <BlurCircle bottom='0' right='0'/>
                <h1 className='text-2xl font-semibold mb-4'>Select your seat</h1>
                <img src={assets.screenImage} alt="screen"/>
                <p className='text-gray-400 text-sm mb-6'>SCREEN SIDE</p>

                <div className='flex flex-col items-center mt-10 text-x5 text-gray-300'>
                    <div className='grid grid-cols-2 md:grid-cols-1 gap-8 md:gap-2 mb-6'>
                        {groupRows[0].map((row)=>renderSeats(row))}
                    </div>
                    <div className='grid grid-cols-2 gap-11'>
                    {groupRows.slice(1).map((group, idx)=>(
                        <div key={idx}>
                            {group.map((row)=>renderSeats(row))}
                            </div>
                    ))}

                    </div>
                </div>
                <button  onClick ={()=> navigate('/my-bookings')} className='flex items-center gap-1 mt-20 px-10 py-3 text-sm 
                bg-primary hover:bg-primary-dull transition rounded-full font-medium
                cursor-pointer active:scale-95'>
                    Proceed to Checkout 
                    <ArrowRightIcon  strokeWidth={3} className='w-4 h-4'/>
                </button>


            </div>

        </div>
    ):(
            <Loading />
    )
}
export default SeatLayout;
*/


import { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import React from "react";
import { assets, dummyDateTimeData, dummyShowsData } from "../assets/assets";
import { ArrowRightIcon, ClockIcon } from 'lucide-react';
import isoTimeFormat from '../lib/isoTimeFormat';
import BlurCircle from '../components/BlurCircle';
import toast from 'react-hot-toast';

const SeatLayout = () => {
    const groupRows = [["A", "B"], ["C", "D"], ["E", "F"], ["G", "H"], ["I", "J"]];

    const { id, date } = useParams();
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [selectedTime, setSelectedTime] = useState(null);
    const [show, setShow] = useState(null);
    const navigate = useNavigate();

    const getShow = useCallback(() => {
        const foundShow = dummyShowsData.find(item => item._id === id);
        if (foundShow) {
            setShow({
                movie: foundShow,
                dateTime: dummyDateTimeData
            });
        }
    }, [id]);

    const handleSeatClick = (seatId) => {
        if (!selectedTime) {
            return toast.error("Please select time first");
        }
        if (!selectedSeats.includes(seatId) && selectedSeats.length >= 5) {
            return toast.error("You can only select 5 seats");
        }
        setSelectedSeats(prev => prev.includes(seatId) 
            ? prev.filter(seat => seat !== seatId) 
            : [...prev, seatId]
        );
    };

    const renderSeats = (row, count = 9) => (
        <div key={row} className='flex gap-2 mb-2 justify-center'>
            {Array.from({ length: count }, (_, i) => {
                const seatId = `${row}${i + 1}`;
                const isSelected = selectedSeats.includes(seatId);
                return (
                    <button 
                        key={seatId} 
                        onClick={() => handleSeatClick(seatId)} 
                        className={`h-7 w-7 sm:h-8 sm:w-8 rounded border text-[10px] transition-all duration-300
                        ${isSelected 
                            ? "bg-primary border-primary text-white shadow-[0_0_15px_#ff4d4d]" 
                            : "border-white/10 text-gray-500 hover:border-white/40 bg-white/5"}`}
                    >
                        {seatId}
                    </button>
                );
            })}
        </div>
    );

    useEffect(() => {
        getShow();
    }, [getShow]);

    if (!show) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
            </div>
        );
    }

    return (
        /* IMPORTANT: Added overflow-hidden and made sure background doesn't hide -z-50 elements */
        <div className='min-h-screen bg-[#0a0a0a] text-white pt-28 pb-20 px-6 md:px-16 lg:px-40 relative overflow-hidden isolate'>
            
            {/* Background Glows (These have -z-50, 'isolate' above ensures they stay visible against #0a0a0a) */}
            <BlurCircle top='15%' left='-5%' />
            <BlurCircle bottom='15%' right='-5%' />

            {/* Content Wrapper */}
            <div className='flex flex-col lg:flex-row gap-12 relative z-10'>
                
                {/* Left Side: Timings */}
                <div className='w-full lg:w-72'>
                    <div className='bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-md'>
                        <h2 className='text-xl font-semibold mb-6'>Available Timings</h2>
                        <div className='space-y-3'>
                            {show.dateTime[date]?.map((item) => (
                                <button 
                                    key={item.time} 
                                    onClick={() => setSelectedTime(item)} 
                                    className={`flex items-center gap-3 px-4 py-3 w-full rounded-xl border transition-all
                                    ${selectedTime?.time === item.time 
                                        ? "bg-primary/20 border-primary text-primary" 
                                        : "bg-transparent border-white/10 hover:bg-white/5 text-gray-400"}`}
                                >
                                    <ClockIcon className='w-4 h-4' />
                                    <span className='text-sm font-medium'>{isoTimeFormat(item.time)}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side: Seats */}
                <div className='flex-1 flex flex-col items-center'>
                    <h1 className='text-3xl font-bold mb-2'>Select your seat</h1>
                    
                    <div className='w-full max-w-2xl mt-8 mb-12 flex flex-col items-center'>
                        <img src={assets.screenImage} alt="screen" className='w-full opacity-60' />
                        <p className='text-gray-500 text-[10px] tracking-[0.4em] mt-4 uppercase'>Screen Side</p>
                    </div>

                    <div className='space-y-10'>
                        <div className='flex flex-col items-center'>
                            {groupRows[0].map(row => renderSeats(row))}
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10'>
                            {groupRows.slice(1).map((group, idx) => (
                                <div key={idx} className='flex flex-col'>
                                    {group.map(row => renderSeats(row))}
                                </div>
                            ))}
                        </div>
                    </div>

                    <button 
                        onClick={() => navigate('/my-bookings')} 
                        disabled={selectedSeats.length === 0}
                        className='mt-20 flex items-center gap-2 px-16 py-4 bg-primary hover:opacity-90 disabled:bg-gray-800 disabled:text-gray-500 transition-all rounded-full font-bold text-white uppercase tracking-widest'
                    >
                        Proceed to Checkout 
                        <ArrowRightIcon className='w-5 h-5' />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SeatLayout;