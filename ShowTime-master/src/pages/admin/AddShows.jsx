/*import { useEffect } from 'react';
import React, { useState } from "react";
import { dummyShowsData } from "../../assets/assets";
import Title from '../../components/admin/Title';
import { StarIcon } from 'lucide-react';
import { kConverter } from '../../lib/kConverter';

const AddShows = () => {
  const currency = import.meta.env.VITE_CURRENCY 

  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [dateTimeSelection, setDateTimeSelection] = useState({});
  const [dateTimeInput, setDateTimeInput] = useState("");
  const [showPrice, setShowPrice] = useState("");

  const fetchNowPlayingMovies = async () => {
    setNowPlayingMovies(dummyShowsData);
  };
  useEffect(() => {
    fetchNowPlayingMovies();
  }, []);



  return nowPlayingMovies.length > 0 ? (
  <>
  <Title text1="Add" text2="Shows" />
  <p className='mt-10 text-lg font-medium'>
    Now Playing Movies</p>
    <div className='overflow-x-auto pb-4'>
      <div className='group flex flex-wrap gap-4 mt-4 w-max'>
        {nowPlayingMovies.map((movie) => (
          <div
            key={movie.id}
            className={`relative max-w-40 cursor-pointer
              group-hover:not-hover:opacity-40 hover:-translate-1 transition
              duration-300`}
          >
            <div className='relative rounded-lg overflow-hidden'>
              <img src={movie.poster_path} alt="" className='w-full
              object-cover brightness-90' />
              <div className='text-sm flex items-center justify-between
              p-2 bg-black/70 w-full absolute bottom-0 left-0'>
                <p className='flex items-center gap-1
                text-gray-400'>
                  <StarIcon className='w-4 h-4 text-primary
                  fill-primary' />
                  {movie.vote_averag.toFixed(1)}
                </p>
                <p className='text-gray-300'>{kConverter(movie.vote_count)}
                  Votes
                </p>

              </div>
            </div>

          </div>
        ))}

      </div>

    </div>
    
  </>
  ) : <Loading />
};
export default AddShows;
*/

import { useEffect, useState } from 'react';
import React from "react";
// Import API methods
import { getMovies } from "../../lib/api";
import Title from '../../components/admin/Title';
import { StarIcon } from 'lucide-react';
import { kConverter } from '../../lib/kConverter';

const AddShows = () => {
  const currency = import.meta.env.VITE_CURRENCY || "$";

  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchNowPlayingMovies = async () => {
    try {
      const data = await getMovies();
      setNowPlayingMovies(data);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNowPlayingMovies();
  }, []);

  // Use a standard div if your Loading component isn't ready
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <Title text1="Add" text2="Shows" />
      
      <p className='mt-10 text-lg font-medium text-white'>
        Now Playing Movies
      </p>

      <div className='overflow-x-auto pb-4 custom-scrollbar'>
        <div className='flex flex-wrap gap-4 mt-4'>
          {nowPlayingMovies.map((movie) => (
            <div
              key={movie.id}
              onClick={() => setSelectedMovie(movie)}
              className={`relative w-40 cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                selectedMovie?.id === movie.id ? 'border-primary' : 'border-transparent'
              } hover:-translate-y-1`}
            >
              <div className='relative'>
                <img 
                  src={movie.poster_path} 
                  alt={movie.title} 
                  className='w-full h-60 object-cover brightness-90' 
                />
                
                <div className='text-[10px] flex items-center justify-between p-2 bg-black/80 w-full absolute bottom-0 left-0'>
                  <p className='flex items-center gap-1 text-gray-300 font-medium'>
                    <StarIcon className='w-3 h-3 text-primary fill-primary' />
                    {/* FIXED: vote_average spelling */}
                    {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
                  </p>
                  <p className='text-gray-400 font-medium'>
                    {kConverter(movie.vote_count)} Votes
                  </p>
                </div>
              </div>
              
              {/* Selection Checkmark Overlay */}
              {selectedMovie?.id === movie.id && (
                <div className='absolute inset-0 bg-primary/20 flex items-center justify-center'>
                  <div className='bg-primary text-white rounded-full p-1'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Placeholder for the Add Show Form (DateTime and Price) */}
      {selectedMovie && (
        <div className='mt-10 p-6 bg-primary/5 border border-primary/20 rounded-xl animate-in fade-in slide-in-from-bottom-4'>
          <h3 className='text-white font-medium mb-4'>Set Show Details for {selectedMovie.title}</h3>
          <div className='flex flex-wrap gap-6'>
            <div className='flex flex-col gap-2'>
              <label className='text-sm text-gray-400'>Show Price ({currency})</label>
              <input 
                type="number" 
                placeholder="00"
                className='bg-black border border-white/10 rounded-md px-4 py-2 text-white focus:border-primary outline-none transition-colors'
              />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='text-sm text-gray-400'>Date & Time</label>
              <input 
                type="datetime-local" 
                className='bg-black border border-white/10 rounded-md px-4 py-2 text-white focus:border-primary outline-none transition-colors'
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddShows;



