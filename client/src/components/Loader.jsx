import React from 'react';
import { assets } from '../assets/assets';

const Loader = () => {
  return (
    <div className="flex flex-col justify-center items-center h-[75vh] select-none">
      <img
        src={assets?.logo || '/logo.png'}
        alt="GoRido Premium Cabs"
        className="h-10 w-auto mb-6 object-contain"
      />
      <div className="w-36 h-[3px] bg-slate-100 rounded-full overflow-hidden relative">
        <div
          className="w-2/5 h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
          style={{ animation: 'grPulse 1.2s infinite ease-in-out' }}
        />
      </div>
    </div>
  );
};

export default Loader;
