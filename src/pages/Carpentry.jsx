import { FaHammer } from "react-icons/fa";


const Carpentry = () => {
  return (
    <div className="bg-gray-50 p-26">
        <div className="bg-white w-5/12 mx-auto border-gray-200 shadow-md px-8 py-5 rounded-md">
                  <div className="w-10 h-10 bg-sky-200 flex flex-col justify-center items-center rounded-sm">
                    <FaHammer color="gray" size={30} />
                  </div>
                  <h1 className="text-3xl p-2"> Carpentry Services</h1>
                  <p className="text-[20px]">
                    We craft and repair with precision using skilled professionals.
                    Quality workmanship you can trust for homes and businesses.
                  </p>
                  <button className="text-white bg-[#9d5c8d] my-3 text-2xl px-4 py-2 rounded-md">
                    Book Now
                  </button>
                </div>
    </div>
  )
}

export default Carpentry