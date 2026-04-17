import { useNavigate } from 'react-router-dom';
/*import { useState , useEffect} from 'react';
import { useParams } from "react-router-dom";
import { dummyDateTimeData, dummyShowsData } from '../assets/assets';
import BlurCircle from '../components/BlurCircle';
import { Heart, PlayCircleIcon, StarIcon } from "lucide-react";
import { timeFormat } from "../lib/timeFormat";


const MovieDetails = () => {
    const {id}=useParams();
    const [show, setShow ] = useState(null);
    
    const getShow = async () =>{
        const show = dummyShowsData.find(show => show._id ===id)
        setShow({
            movie: show,
            dateTime: dummyDateTimeData
        })
    }
    useEffect(()=>{
        getShow();
    },[id])
 
    return show ? (
        <div className='px-6 md:px-16 lg:px-40 pt-30 md:pt-50'>
            <div className='flex flex-col md:flex-row gap-8 max-w-6xl mx-auto'>
                <img src={show.movie.poster_path} alt="" className='max-md:mx-auto
                rounded-xl h-104 max-w-70 object-cover'/>
                <div className='relative flex flex-col gap-3'>
                    <BlurCircle top="-100px" left="-100px" />
                    <p className='text-primary'>ENGLISH</p>
                    <h1 className='text-4xl font-semibold max-w-96 text-balance'>{show.movie.title}</h1>
                    <div className='flex items-center gap-2 text-gray-300'>
                        <StarIcon className="w-5 h-5 text-primary fill-primary" />
                        {show.movie.vote_average.toFixed(1)} User Rating

                    </div>
                    <p className='text-gray-400 mt-2 text-sm leading-tight max-w-xl'>{show.movie.overview}</p>
                    <p>
                        {timeFormat(show.movie.runtime)} • {show.movie.genres.map((genre)=>
                            genre.name).join(", ")} • {show.movie.release_date.split("-")[0]}
                    </p>
                    <div className='flex items-center flex-wrap gap-4 mt-4'>
                        <button className='flex items-center gap-2 px-7 py-3 text-sm
                        bg-gray-800 hover:bg-gray-900 transition rounded-md font-medium
                        cursor-pointer active:scale-95'>
                            <PlayCircleIcon  className='w-5 h-5'/>
                            Watch Trailor
                        </button>
                        <a href="#dateSelect" className='px-10 py-3 text-sm bg-primary
                        hover:bg-primary-dull transition rounded-md font-medium cursor-pointer
                        active:scale-95'>Buy Tickets</a>
                        <button className='bg-gray-700 p-2.5 rounded-full transition
                        cursor-pointer active:scale-95'>
                            <Heart className={`w-5 h-5`} />
                        </button>
                    </div>
                </div>
            </div>

            <p className='text-lg font-medium mt-20'>Your Favorite Cast</p>
            <div className='overflow-x-auto no-scrollbar mt-8 pb-4'>
                <div className='flex items-center gap-4 w-max px-4'>
                    {show.movie.casts.slice(0,12).map((cast,index)=>(
                        <div key={index} className='flex flex-col items-center text-center'>
                            <img src={cast.profile_path} alt="" className='rounded-full h-20
                            md:h-20 aspect-square object-cover' />
                            <p>{cast.name}</p>

                            </div>

                    ))}

                </div>

            </div>


        </div>
    ) : <div>
        Loading...
    </div>
}
export default MovieDetails;
*/

import { useState, useEffect } from 'react';
import { useParams} from "react-router-dom";
import { dummyDateTimeData, dummyShowsData } from '../assets/assets';
import BlurCircle from '../components/BlurCircle';
import { Heart, PlayCircleIcon, StarIcon } from "lucide-react";

// FIXED: Removed { } because your error suggests timeFormat is a default export
import timeFormat from "../lib/timeFormat"; 
import DateSelect from '../components/DateSelect';
import MovieCard from '../components/MovieCard';


const MovieDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [show, setShow] = useState(null);
    
    useEffect(() => {
        const getShow = () => {
            // Logic: ensuring the ID match works even if types differ (string vs number)
            const foundShow = dummyShowsData.find(item => String(item._id) === String(id));
            if (foundShow) {
                setShow({
                    movie: foundShow,
                    dateTime: dummyDateTimeData
                });
            }
        };
        getShow();
    }, [id]);

    // Safety return: Prevents the white page crash while data is loading
    if (!show) {
        return <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center text-white">Loading...</div>;
    }

    return (
        <div className='bg-[#0F0F0F] min-h-screen text-white px-6 md:px-16 lg:px-40 pt-24 pb-12'>
            {/* Top Section: Poster & Info */}
            <div className='flex flex-col md:flex-row gap-12 max-w-6xl mx-auto items-start'>
                <img 
                    src={show.movie.poster_path} 
                    alt={show.movie.title} 
                    className='rounded-2xl w-full md:w-80 lg:w-96 object-cover shadow-2xl'
                />
                
                <div className='relative flex flex-col gap-5 flex-1'>
                    <BlurCircle top="-60px" left="-60px" />
                    
                    <h1 className='text-5xl font-bold leading-tight text-white'>
                        {show.movie.title}
                    </h1>
                    
                    <div className='flex items-center gap-2 text-gray-300'>
                        <StarIcon className="w-5 h-5 text-red-500 fill-red-500" />
                        <span className='font-medium text-lg'>{show.movie.vote_average.toFixed(1)} IMDb Rating</span>
                    </div>

                    <p className='text-gray-400 text-sm leading-relaxed max-w-2xl'>
                        {show.movie.overview}
                    </p>

                    <p className='text-gray-300 font-medium'>
                        {timeFormat(show.movie.runtime)} • {show.movie.genres.map(g => g.name).join(" | ")} • {show.movie.release_date.split("-")[0]}
                    </p>

                    <div className='flex items-center gap-4 mt-4'>
                        {/* Trailer Button */}
                        <button className='flex items-center gap-2 px-6 py-3 bg-[#1A1A1A] border border-gray-800 hover:bg-[#252525] transition rounded-lg font-medium cursor-pointer'>
                            <PlayCircleIcon className='w-5 h-5'/>
                            Watch Trailer
                        </button>
                        
                        {/* Buy Tickets Button - Same Red as Figma */}
                        <a href="#dateSelect" className='px-10 py-3 bg-[#E14658] hover:bg-[#c93d4e] transition rounded-lg font-medium cursor-pointer text-center'>
                            Buy Tickets
                        </a>

                        {/* Heart Button */}
                        <button className='bg-[#1A1A1A] border border-gray-800 p-3 rounded-lg hover:bg-[#252525] transition cursor-pointer'>
                            <Heart className='w-5 h-5' />
                        </button>
                    </div>
                </div>
            </div>

            {/* Cast Section */}
            <div className='max-w-6xl mx-auto mt-20'>
                <p className='text-xl font-semibold mb-8 border-b border-gray-800 pb-4'>Your Favorite Cast</p>
                <div className='flex items-start gap-10 overflow-x-auto no-scrollbar pb-6'>
                    {show.movie.casts.slice(0, 12).map((cast, index) => (
                        <div key={index} className='flex flex-col items-center min-w-[110px]'>
                            <img 
                                src={cast.profile_path} 
                                alt={cast.name} 
                                className='rounded-full w-24 h-24 object-cover border-2 border-[#1A1A1A] hover:border-red-500 transition duration-300' 
                            />
                            <p className='text-sm mt-4 font-bold text-white text-center line-clamp-1 w-full'>
                                {cast.name}
                            </p>
                            <p className='text-xs text-gray-500 text-center line-clamp-1 w-full'>
                                {cast.character || "Actor"}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <DateSelect dateTime={show.dateTime} id={id}/>

            <p className='text-lg font-medium mt-20 mb-8'>You May Also Like</p>
            <div className='flex flex-wrap max-sm:justify-center gap-8'>
                {dummyShowsData.slice(0,4).map((movie,index)=>(
                    <MovieCard key={index} movie={movie} />
                ))}

            </div>
            <div className='flex justify-center mt-20'>
                <button onClick={()=> {navigate('/movies');scrollTo(0,0)}} className='px-10 py-3 text-sm bg-primary hover:bg-primary-dull
                transition rounded-md font-medium cursor-pointer'>Show more</button>

            </div>
        </div>
    
    );
}

export default MovieDetails;

