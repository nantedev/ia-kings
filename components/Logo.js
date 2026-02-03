import React from 'react';

const Logo = () => {
  return (
    <div className="group cursor-pointer transition-all-300 hover:scale-105">
      <div className="bg-secondary-yellow rounded-lg px-6 py-3">
        <div className="flex gap-2 items-center">
          <div className="relative">
            <span className="text-2xl font-bold tracking-[0.2em] uppercase text-light-white relative z-10" style={{ fontFamily: "'Lilita One', cursive" }}>
              BURGER
            </span>
            <span 
              className="text-2xl font-bold tracking-[0.2em] uppercase text-black absolute top-0 left-0 z-0" 
              style={{ fontFamily: "'Lilita One', cursive", transform: 'translate(-4px, -4px)' }}
            >
              BURGER
            </span>
          </div>
          <div className="relative">
            <span className="text-2xl font-bold tracking-[0.2em] uppercase text-light-white relative z-10" style={{ fontFamily: "'Lilita One', cursive" }}>
              KING
            </span>
            <span 
              className="text-2xl font-bold tracking-[0.2em] uppercase text-black absolute top-0 left-0 z-0" 
              style={{ fontFamily: "'Lilita One', cursive", transform: 'translate(-4px, -4px)' }}
            >
              KING
            </span>
          </div>
          <div className="relative">
            <span className="text-2xl font-bold tracking-[0.2em] uppercase text-light-white relative z-10" style={{ fontFamily: "'Lilita One', cursive" }}>
              HOUSE
            </span>
            <span 
              className="text-2xl font-bold tracking-[0.2em] uppercase text-black absolute top-0 left-0 z-0" 
              style={{ fontFamily: "'Lilita One', cursive", transform: 'translate(-4px, -4px)' }}
            >
              HOUSE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logo;
