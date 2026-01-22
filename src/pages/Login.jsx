import { useState } from "react";
import { FiEyeOff } from "react-icons/fi";
import { FiEye } from "react-icons/fi";
import { MdLockOutline } from "react-icons/md";
import { Link } from "react-router";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-gray-100 py-12">
      <form className="w-3/6 mx-auto bg-white p-12 rounded-xl">
        <h1 className="mx-12 mb-6 text-[#9d5c8d] text-4xl font-bold">Login</h1>
        <div className="mx-12 my-4">
          <label className="block text-gray-700 mb-2">Email</label>
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none  focus:border-[#9d5c8d]"
          />
        </div>
        <div className="mx-12 my-4 relative">
          <MdLockOutline className="absolute left-4 top-3/5" size={20} />
          <label className="block text-gray-700 mb-2">Password</label>

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Your Email"
            className="w-full px-10 py-3 border border-gray-200 rounded-xl outline-none  focus:border-[#9d5c8d]"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-3/5 right-4 text-gray-700 "
          >
            {showPassword ?<FiEye size={20} /> : <FiEyeOff size={20} /> }
          </button>
        </div>
        <div className="mx-12 mt-4">
          <button className=" bg-[#9d5c8d] px-4 py-3 w-full rounded-xl text-2xl text-white hover:text-blue-700 ">
            Login
          </button>
        </div>
        <p className="mx-12 mt-6 text-xl">Don't have an account? <Link to="/signup" className="text-[#9d5c8d]">Sign up</Link></p>
      </form>
    </div>
  );
};

export default Login;
