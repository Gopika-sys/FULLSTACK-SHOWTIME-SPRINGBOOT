/*import React from "react";
import BlurCircle from "./BlurCircle";
import { ChevronRightIcon, ChevronsLeftIcon } from "lucide-react";

const DateSelect = ({dateTime, id})=>{
    return (
        <div id='dateSelect' className="pt-30">
            <div className="flex flex-col md:flex-row items-center justify-between gap-10
            relative p-8 bg-primary/10 border border-primary/20 rounded-lg">
                <BlurCircle top="-100px" left="-100px" />
                <BlurCircle top="100px" right="0px"/>

                <div>
                    <p className="text-lg font-semibold">
                        Choose Date
                    </p>
                    <div className="flex items-center gap-6 text-sm mt-5">
                        <ChevronsLeftIcon width={28}/>
                        <span className="grid grid-cols-3 md:flex flex-wrap md:max-w-lg 
                        gap-4">
                            {Object.keys(dateTime).map((date)=>(
                                <button key={date} className="flex flex-col items-center
                                justify-center h-14 w-14 aspect-square rounded
                                cursor-pointer">
                                    <span>{new Date(date).getDate()}</span>
                                    <span>{new Date(date).toLocaleDateString("en-US",
                                        {month: "short"})}</span>

                                </button>
                            ))} </span>
                            <ChevronRightIcon width={28}/>

                    </div>
                </div>
                <button className="bg-primary text-white px-8 py-2 mt-6 rounded
                hover:bg-primary/90 transition-all cursor-pointer">Book Now</button>

            </div>

        </div>
    )

}
export default DateSelect;
*/

import React, { useState } from "react";
import BlurCircle from "./BlurCircle";
import { ChevronRightIcon, ChevronsLeftIcon } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const DateSelect = ({ dateTime, id }) => {

    const navigate=useNavigate();
    // State to handle which date is currently selected
    const [selectedDate, setSelectedDate] = useState(Object.keys(dateTime)[0]);

    const onBookHandler=()=>{
        if(!selectedDate){
             return toast('Please select a date');
        }
        navigate(`/movies/${id}/${selectedDate}`);
        scrollTo(0,0)

    }

    return (
        <div id='dateSelect' className="py-20 relative px-4 md:px-10">
            {/* Main Container: overflow-visible allows the BlurCircles to "glow" outside the borders */}
            <div className="max-w-7xl mx-auto relative p-8 bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-2xl overflow-visible">
                
                {/* Background Glows: Positioned slightly outside the container */}
                <BlurCircle top="-60px" left="-60px" />
                <BlurCircle bottom="-60px" right="10%" />

                {/* Content Wrapper: Higher z-index to stay above the blur */}
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    
                    <div className="w-full">
                        <p className="text-xl font-bold text-white mb-6">
                            Choose Date
                        </p>
                        
                        <div className="flex items-center gap-4">
                            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <ChevronsLeftIcon className="text-gray-400" size={28}/>
                            </button>

                            <div className="flex flex-wrap gap-4">
                                {Object.keys(dateTime).map((date) => {
                                    const isSelected = selectedDate === date;
                                    const dateObj = new Date(date);
                                    
                                    return (
                                        <button 
                                            key={date} 
                                            onClick={() => setSelectedDate(date)}
                                            className={`flex flex-col items-center justify-center h-16 w-16 rounded-xl transition-all duration-300 border ${
                                                isSelected 
                                                ? "bg-primary border-primary text-white shadow-[0_0_20px_rgba(225,29,72,0.4)] scale-110" 
                                                : "bg-white/5 border-white/10 text-gray-400 hover:border-primary/50"
                                            }`}
                                        >
                                            <span className="text-lg font-bold">
                                                {dateObj.getDate()}
                                            </span>
                                            <span className="text-[10px] uppercase tracking-wider">
                                                {dateObj.toLocaleDateString("en-US", { month: "short" })}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <ChevronRightIcon className="text-gray-400" size={28}/>
                            </button>
                        </div>
                    </div>

                    {/* Booking Button */}
                    <div className="shrink-0">
                        <button onClick={onBookHandler} className="bg-primary text-white px-10 py-4 rounded-xl font-bold hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DateSelect;


