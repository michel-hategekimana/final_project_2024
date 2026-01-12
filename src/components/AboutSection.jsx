import { FiTarget } from "react-icons/fi";
import { FaEye } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { IoMdSpeedometer } from "react-icons/io";
import { CiStar } from "react-icons/ci";
import { FaHandshake } from "react-icons/fa";

const AboutSection = () => {
  return (
    <div className="bg-gray-50 py-4 ">
    <div className="flex justify-center pb-5">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">About ServiceBooking</h1>
        <p className="text-xl px-30">
          Connecting people with trusted local professionals to make everyday
          services simple, reliable, and accessible.
        </p>
      </div>
    </div>
      
      <div className=" py-3 ">
        {/* <div> */}
          <div className="w-4/5 mx-auto bg-[#f6eef4] border-[#e2cfe0] shadow-sm text-[#6b3b5f] rounded-2xl p-6 sm:p-10 md:p-14 lg:p-18 relative  ">
            <div>
              <h1 className="mb-3 text-3xl sm:text-4xl md:text-5xl font-bold">Our Story</h1>
            </div>
            <div className="text-xl ">
              <p className="mb-3">
                ExpertBooking was born from a simple frustration: finding
                reliable local service providers shouldn't be this hard. We've
                all been there spending hours calling different plumbers,
                electricians, or cleaners, unsure if they're trustworthy,
                available, or even qualified.
              </p>
              <p className="mb-3">
                In 2024, we decided to change that. We created a platform where
                homeowners and service seekers can instantly connect with
                verified professionals in their area. No more endless phone
                calls, no more uncertainty, just quality service providers ready
                to help.
              </p>
              <p>
                Today, we're proud to serve thousands of customers and support
                hundreds of skilled professionals across our community.
              </p>
            </div>
          {/* </div> */}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 w-4/5 mx-auto gap-4 my-3">
          <div className="bg-green-50 border-green-200 shadow-sm text-green-700 p-6 sm:p-8 md:p-12 rounded-xl">
            <div>
              <FiTarget size={40} color="#6b3b5f" />
            </div>
            <h1 className="text-3xl py-3">Our Mission</h1>
            <p className="text-xl">
              To simplify the way people find and book local services by
              creating a trusted marketplace that benefits both customers and
              service professionals.
            </p>
          </div>
          <div className="bg-blue-50 border-blue-200 shadow-sm text-blue-700 p-6 sm:p-8 md:p-12 rounded-xl">
            <div>
              <FaEye size={40} color="#6b3b5f" />
            </div>

            <h1 className="text-3xl py-3">Our Vision</h1>
            <p className="text-xl">
              To become the most trusted platform for local services, where
              every booking is seamless, every professional is verified, and
              every customer is satisfied.
            </p>
          </div>
        </div>
        <div className="w-4/5 mx-auto  bg-white border-gray-200 rounded-xl shadow-sm py-10 text-gray-700">
          <h1 className="text-center text-3xl mb-4">Our Values</h1>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 justify-center items-center ">
            <div className=" text-center ">
              <div className="bg-[#AEDEFC] w-16 h-16 mx-auto  flex justify-center items-center rounded-full">
                <CiHeart size={30} width={8} height={8}/>
              </div>
              <h2 className="text-4xl p-3">Trust</h2>
              <p className="text-xl px-14">
                Every professional is verified and background-checked for your
                peace of mind.
              </p>
            </div>
            <div className="text-center ">
              <div className="bg-[#AEDEFC] w-16 h-16 mx-auto  flex justify-center items-center rounded-full">
                <IoMdSpeedometer size={30}  width={8} hanging={8}/>
              </div>
              <h2 className="text-4xl p-3">Speed</h2>
              <p className="text-xl px-14">
                Book services in minutes, not days. Get help when you need it
                most.
              </p>
            </div>
            <div className="text-center ">
              <div className="bg-[#AEDEFC] w-16 h-16 mx-auto  flex justify-center items-center rounded-full">
                <CiStar size={30} width={8} hanging={8} />
              </div>
              <h2 className="text-4xl p-3">Quality</h2>
              <p className="text-xl px-14">
                We only partner with skilled professionals who deliver excellent
                service.
              </p>
            </div>
            <div className="text-center ">
              <div className="bg-[#AEDEFC] w-16 h-16 mx-auto  flex justify-center items-center rounded-full">
                <FaHandshake size={30} width={8} hanging={8} />
              </div>
              <h2 className="text-4xl p-3">Community</h2>
              <p className="text-xl px-14">
                Supporting local professionals and strengthening our community
                together.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border-green-200 shadow-sm text-center rounded-xl py-8 w-4/5 mx-auto ">
        <h1 className="text-3xl ">Ready to Get Started?</h1>
        <p className="text-xl py-6 px-6">
          Join thousands of satisfied customers who trust ExpertBooking for
          their service needs.
        </p>
        <button className="bg-[#9d5c8d] hover:text-blue-700 py-2 px-4 rounded-md text-white text-2xl">
          Book a Service Now
        </button>
      </div>
    </div>
  );
};

export default AboutSection;
