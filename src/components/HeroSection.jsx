import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { Link } from "react-router";

const HeroSection = () => {
  const [SearchCards,setSeachCards] =useState("")
  return (
    <div className=" flex justify-center py-8  bg-gray-50">
      <div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Find Trusted Local Services
        </h1>

        <p className="text-sm sm:text-lg md:text-xl text-gray-600 mb-8">
          Book verified professionals in minutes
        </p>

        <div className=" relative">
          <input
            type="text"
            value={SearchCards} onChange={e=>setSeachCards(e.target.value)}
            placeholder="Search for services... (Plumber, Electrician, Painter)"
            className=" sm:text-sm w-full py-4 px-6 text-[#9d5c8d] rounded-full border-2 border-gray-200 focus:border-[#9d5c8d] focus:outline-none text-lg"
          />
          <button className="absolute right-2 top-2  bg-[#9d5c8d] hover:bg-blue-700 text-white p-3 rounded-full">
            <CiSearch className="w-6 h-6 sm:h-4 sm:w-4"  />
          </button>
        </div>

        <p className="mt-6 text-gray-600">
          New here?
          <Link
            to="/signup"
            className=" text-[#9d5c8d] font-semibold hover:underline hover:text-blue-700"
          >
            Create an account
          </Link>
          to book services instantly
        </p>
      </div>
    </div>
  );
};

export default HeroSection;
