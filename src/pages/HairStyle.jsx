import { MdContentCut } from "react-icons/md";


const HairStyle = () => {
  return (
    <div className="bg-gray-50 p-26">
         <div className="bg-white w-5/12 mx-auto  border-gray-200 shadow-md px-8 py-5 rounded-md">
                  <div className="w-10 h-10 bg-sky-200 flex flex-col justify-center items-center rounded-sm">
                    <MdContentCut size={30} />
                  </div>
                  <h1 className="text-3xl p-2"> Hair Styling Services</h1>
                  <p className="text-[20px]">
                    We offer stylish, modern hair solutions by skilled professionals.
                    Enhancing your look with care and creativity.
                  </p>
                  <button className="text-white bg-[#9d5c8d] my-3 text-2xl px-4 py-2 rounded-md">
                    Book Now
                  </button>
                </div>
    </div>
  )
}

export default HairStyle