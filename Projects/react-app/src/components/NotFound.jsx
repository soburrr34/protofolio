import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white relative overflow-hidden">
      {/* Content */}
      <div className="z-10 text-center flex flex-col items-center relative">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          Page Not Found
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-md mx-auto">
          Oops! The page you are looking for doesn't exist or has been moved.
        </p>
        <Link 
          to="/" 
          className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white font-semibold transition-all hover:scale-105 backdrop-blur-sm"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
