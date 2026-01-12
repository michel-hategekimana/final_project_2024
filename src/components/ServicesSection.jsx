import { HiOutlineWrenchScrewdriver } from "react-icons/hi2";
import { MdElectricBolt } from "react-icons/md";
import { FaHammer } from "react-icons/fa";
import { MdContentCut } from "react-icons/md";
import { GiLargePaintBrush } from "react-icons/gi";
import { FaCamera } from "react-icons/fa";


const ServicesSection = () => {
  return (
    <section className=" bg-gray-50">
    <div className="w-4/5 mx-auto  py-3">
      <div className="py-3">
        <h1 className="text-2xl sm:text-3xl">These are our popular Services</h1>
        <p className="text-base ">
          We offer a range of trusted services delivered by skilled
          professionals. Each service is designed to meet everyday needs with
          quality, reliability, and customer satisfaction in mind.
        </p>
      </div>
      <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-4 ">
        <div className="bg-white border-gray-200 shadow-md px-8 py-5 rounded-md">
          <div className="w-10 h-10 bg-[#EEEEEE] flex flex-col justify-center items-center rounded-sm">
            <HiOutlineWrenchScrewdriver size={30} />
          </div>
          <h1 className="text-3xl p-2"> Plumbing Services</h1>
          <p className="text-[20px]">
            We deliver reliable, high-quality plumbing solutions with a team of
            qualified professionals. Fast, clean, and trusted service for your
            home or business.
          </p>
          <button className="text-white bg-[#9d5c8d] my-3 text-2xl px-4 py-2 rounded-md  hover:text-blue-700">
            Book Now
          </button>
        </div>
        <div className="bg-white border-gray-200 shadow-md px-8 py-5 rounded-md">
          <div className="w-10 h-10 bg-[#F6F1E9] flex flex-col justify-center items-center rounded-sm">
            <MdElectricBolt size={30} />
          </div>
          <h1 className="text-3xl p-2"> Electrical Services</h1>
          <p className="text-[20px]">
            We provide safe and reliable electrical solutions delivered by
            qualified professionals. Quality work you can trust for homes and
            businesses.
          </p>
          <button className="text-white bg-[#9d5c8d] my-3 text-3xl px-4 py-2 rounded-md hover:text-blue-700">
            Book Now
          </button>
        </div>

        <div className="bg-white border-gray-200 shadow-md px-8 py-5 rounded-md">
          <div className="w-10 h-10 bg-sky-200 flex flex-col justify-center items-center rounded-sm">
            <FaHammer color="gray" size={30} />
          </div>
          <h1 className="text-3xl p-2"> Carpentry Services</h1>
          <p className="text-[20px]">
            We craft and repair with precision using skilled professionals.
            Quality workmanship you can trust for homes and businesses.
          </p>
          <button className="text-white bg-[#9d5c8d] my-3 text-2xl px-4 py-2 rounded-md hover:text-blue-700">
            Book Now
          </button>
        </div>
        <div className="bg-white border-gray-200 shadow-md px-8 py-5 rounded-md">
          <div className="w-10 h-10 bg-[#9d5c8d] flex flex-col justify-center items-center rounded-sm">
            <GiLargePaintBrush size={30} />
          </div>
          <h1 className="text-3xl p-2"> Painting Services</h1>
          <p className="text-[20px]">
            We deliver clean, high-quality painting with skilled professionals.
            Bringing beauty and lasting finish to your home or business.
          </p>
          <button className="text-white bg-[#9d5c8d] my-3 text-2xl px-4 py-2 rounded-md hover:text-blue-700">
            Book Now
          </button>
        </div>
        <div className="bg-white border-gray-200 shadow-md px-8 py-5 rounded-md">
          <div className="w-10 h-10 bg-sky-200 flex flex-col justify-center items-center rounded-sm">
            <MdContentCut size={30} />
          </div>
          <h1 className="text-3xl p-2"> Hair Styling Services</h1>
          <p className="text-[20px]">
            We offer stylish, modern hair solutions by skilled professionals.
            Enhancing your look with care and creativity.
          </p>
          <button className="text-white bg-[#9d5c8d] my-3 text-2xl px-4 py-2 rounded-md hover:text-blue-700">
            Book Now
          </button>
        </div>
        <div className="bg-white border-gray-200 shadow-md px-8 py-5 rounded-md">
          <div className="w-10 h-10 bg-sky-200 flex flex-col justify-center items-center rounded-sm">
           <FaCamera size={30} />
          </div>
          <h1 className="text-3xl p-2"> Photography Services</h1>
          <p className="text-[20px]">
            We capture moments with creativity and precision. High-quality
            photography that tells your story beautifully.
          </p>
          <button className="text-white bg-[#9d5c8d] my-3 text-2xl px-4 py-2 rounded-md hover:text-blue-700">
            Book Now
          </button>
        </div>
      </div>
    </div>
      
    </section>
  );
};

export default ServicesSection;
