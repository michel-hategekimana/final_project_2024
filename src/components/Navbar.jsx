import { FaCheckCircle } from "react-icons/fa";
import { IoCalendarNumberSharp } from "react-icons/io5";
import { Link } from "react-router";
import { MdClose } from "react-icons/md";
import { IoIosMenu } from "react-icons/io";
import { useState } from "react";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="bg-[#9d5c8d]   py-2. px-20 relative">
      <div className=" w-full flex  justify-between items-center p-3">
        <Link to="/" className="flex items-center">
          <div className="relative w-10 h-10">
            <IoCalendarNumberSharp size={40} color="white" />

            <FaCheckCircle
              size={16}
              color="green"
              className="absolute bottom-0 right-0 bg-white rounded-full "
            />
          </div>
          <h1 className="text-3xl text-blue-700">ExpertBooking</h1>
        </Link>
        <ul className=" hidden lg:flex gap-3 text-xl text-white ">
          <li className="hover:text-blue-700">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-blue-700">
            <Link to="/services">Services</Link>
          </li>
          <li className="hover:text-blue-700">
            <Link to="/about">About</Link>
          </li>
          <li className="border border-blue-500 text-blue-700 hover:bg-blue-500 hover:text-white  py-0.5 px-3 rounded-xl  ">
            <Link to="/login">Login</Link>
          </li>
          <li className="bg-blue-500 text-white  py-1 px-3 rounded-xl">
            <Link to="/signup">Sign Up</Link>
          </li>
        </ul>
        <button
          className="text-white flex lg:hidden"
          onClick={() => setShowMenu(!showMenu)}
        >
          {showMenu ? <MdClose size={40} /> : <IoIosMenu size={40} />}
        </button>
        {showMenu && (
          <ul className="lg:hidden absolute right-4 top-full mt-3 w-64 bg-white text-gray-800 rounded-2xl shadow-2xl p-5 space-y-5 z-50">
            <li className="hover:text-blue-700">
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-blue-700">
              <Link to="/services">Services</Link>
            </li>
            <li className="hover:text-blue-700">
              <Link to="/about">About</Link>
            </li>
            <li className="border border-[#9d5c8d] text-[#9d5c8d] hover:bg-blue-700 hover:text-white  py-1 px-3 rounded-xl  ">
              <Link to="/login">Login</Link>
            </li>
            <li className="bg-[#9d5c8d] text-white  py-1 px-3 rounded-xl">
              <Link to="/signup">Sign Up</Link>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default Navbar;
