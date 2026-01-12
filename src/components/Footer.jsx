import React from "react";
import { Link } from "react-router";
import { FaCheckCircle } from "react-icons/fa";
import { IoCalendarNumberSharp } from "react-icons/io5";

const Footer = () => {
  return (
    <div className="bg-gray-800 text-white py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-between w-4/5 mx-auto">
        <div>
          <Link to="/" className="flex items-center">
            <div className="relative w-10 h-10">
              <IoCalendarNumberSharp size={40} color="#0699f4" />

              <FaCheckCircle
                size={16}
                color="green"
                className="absolute bottom-0 right-0 bg-white rounded-full "
              />
            </div>
            <h1 className="text-3xl text-white">ExpertBooking</h1>
          </Link>
          <p>Your trusted platform for booking local service professionals.</p>
        </div>
        <div>
          <h1 className="text-3xl">Quick Links</h1>
          <ul>
            <li className="hover:text-[#9d5c8d]">
              <Link to="/">Home</Link>
            </li>
          </ul>
          <ul>
            <li className="hover:text-[#9d5c8d]">
              <Link to="/services">Services</Link>
            </li>
          </ul>
          <ul>
            <li className="hover:text-[#9d5c8d]">
              <Link to="/about">About</Link>
            </li>
          </ul>
        </div>
        <div>
          <h1 className="text-3xl">Popular Services</h1>
          <div className="flex flex-col">
            <Link to="/plumbing" className="hover:text-[#9d5c8d]">
              Plumbing
            </Link>

            <Link to="/painting" className="hover:text-[#9d5c8d]">
              Painting
            </Link>

            <Link to="/photography" className="hover:text-[#9d5c8d]">
              Photography
            </Link>

            <Link to="/electrical" className="hover:text-[#9d5c8d]">
              Electrical
            </Link>

            <Link to="/carpentry" className="hover:text-[#9d5c8d]">
              Carpentry
            </Link>

            <Link to="/hairstyle" className="hover:text-[#9d5c8d]">
              HairStyle
            </Link>
          </div>
        </div>
      </div>
      <hr className="bg-gray-300 w-4/5 mx-auto m-4"></hr>
      <div className="text-center p-3">
        &copy;2024 ExpertBooking. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
