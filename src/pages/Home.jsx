// frontend/src/pages/Home.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/hero-image.svg';

const Home = () => {
  const token = localStorage.getItem('token');
  const buttonLink = token ? '/dashboard' : '/login';
  const buttonText = token ? 'Go to Dashboard' : 'Get Started';

  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between min-h-[70vh] py-12">
        
        {/* Column 1: Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          {/* CHANGE: Text color is now white (default from App.jsx, but explicitly set here for clarity) */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-white animate-fade-in-down">
            Welcome to my mini CMS 📝
          </h1>

          {/* CHANGE: Text color is white/80 for a slight subtle effect */}
          <p className="mt-6 text-xl text-white/80 max-w-xl">
            Discover amazing stories and insights from our community. This is your
            new creative space, built from the ground up.
          </p>

          {/* CHANGE: Specific blue color for this line, matching the image */}
          <p className="mt-8 text-2xl text-blue-300 font-semibold">
            Your creative journey starts here.
          </p>

          <Link
            to={buttonLink}
            className="mt-12 inline-block bg-blue-600 text-white font-bold px-8 py-3 rounded-lg text-lg shadow-xl hover:bg-blue-700 transition duration-300 transform hover:scale-105"
          >
            {buttonText} 🚀
          </Link>
        </div>

        {/* Column 2: Image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src={heroImage}
            alt="CMS Illustration"
            className="w-full max-w-md"
          />
        </div>
      </div>

      <div className="text-center pb-12">
        {/* CHANGE: Text color is white/70 for a slight subtle effect */}
        <p className="text-white/70 italic">
          No posts yet. Be the first to create one!
        </p>
      </div>
    </div>
  );
};

export default Home;