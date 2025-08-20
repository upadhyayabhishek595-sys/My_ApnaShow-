import React from 'react';

const LoadingSpinner = () => {
  return (

    <div className="w-full h-screen bg-gradient-to-r bg-primary flex items-center justify-center">
    <div className="relative w-52 h-20">

      <div className="circle w-5 h-5 absolute bg-sky-500 rounded-full left-[15%] animate-circle"></div>
      <div className="circle w-5 h-5 absolute bg-sky-500 rounded-full left-[45%] animate-circle delay-[0.2s]"></div>
      <div className="circle w-5 h-5 absolute bg-sky-500 rounded-full right-[15%] animate-circle delay-[0.3s]"></div>
      
     
      <div className="shadow w-5 h-1 absolute bg-black/50 rounded-full top-[68px] left-[15%] blur-sm animate-shadow"></div>
      <div className="shadow w-5 h-1 absolute bg-black/50 rounded-full top-[68px] left-[45%] blur-sm animate-shadow delay-[0.2s]"></div>
      <div className="shadow w-5 h-1 absolute bg-black/50 rounded-full top-[68px] right-[15%] blur-sm animate-shadow delay-[0.3s]"></div>
      
      
      <span className="absolute top-20 left-[15%] text-white text-xl tracking-[0.75em]">
        Loading
      </span>
    </div>
  </div>

  )
};

export default LoadingSpinner;
