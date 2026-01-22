

import { HiOutlineWrenchScrewdriver } from "react-icons/hi2";
import { MdElectricBolt, MdContentCut } from "react-icons/md";
import { FaHammer, FaCamera } from "react-icons/fa";
import { GiLargePaintBrush } from "react-icons/gi";
import { Link } from "react-router";


const ServicesSection = ({ searchQuery }) => {
  const allServices = [
    {
      id: 1,
      name: "Plumbing Services",
      icon: HiOutlineWrenchScrewdriver,
      bgColor: "bg-purple-100",
      link: "/plumbing",
      description: "We deliver reliable, high-quality plumbing solutions with a team of qualified professionals. Fast, clean, and trusted service for your home or business.",
      keywords: ["plumbing", "plumber", "plumb", "pipes", "leak", "water", "drain", "toilet", "sink"] // ✅ ADDED
    },
    {
      id: 2,
      name: "Electrical Services",
      icon: MdElectricBolt,
      bgColor: "bg-purple-100",
      link: "/electrical",
      description: "We provide safe and reliable electrical solutions delivered by qualified professionals. Quality work you can trust for homes and businesses.",
      keywords: ["electrical", "electrician", "electric", "wiring", "power", "lights", "outlet", "circuit"] // ✅ ADDED
    },
    {
      id: 3,
      name: "Carpentry Services",
      icon: FaHammer,
      bgColor: "bg-purple-100",
      link: "/carpentry",
      description: "We craft and repair with precision using skilled professionals. Quality workmanship you can trust for homes and businesses.",
      keywords: ["carpentry", "carpenter", "wood", "furniture", "build", "cabinet", "repair"] // ✅ ADDED
    },
    {
      id: 4,
      name: "Painting Services",
      icon: GiLargePaintBrush,
      bgColor: "bg-purple-100",
      link: "/painting",
      description: "We deliver clean, high-quality painting with skilled professionals. Bringing beauty and lasting finish to your home or business.",
      keywords: ["painting", "painter", "paint", "color", "wall", "interior", "exterior"] // ✅ ADDED
    },
    {
      id: 5,
      name: "Hair Styling Services",
      icon: MdContentCut,
      bgColor: "bg-purple-100",
      link: "/hairstyle",
      description: "We offer stylish, modern hair solutions by skilled professionals. Enhancing your look with care and creativity.",
      keywords: ["hair", "hairstyle", "haircut", "salon", "barber", "styling", "beauty", "grooming"] // ✅ ADDED
    },
    {
      id: 6,
      name: "Photography Services",
      icon: FaCamera,
      bgColor: "bg-purple-100",
      link: "/photography",
      description: "We capture moments with creativity and precision. High-quality photography that tells your story beautifully.",
      keywords: ["photography", "photographer", "photo", "camera", "picture", "portrait", "event"] // ✅ ADDED
    }
  ];

  const filteredServices = allServices.filter((service) => {
 
    if (!searchQuery || !searchQuery.trim()) {
      return true;
    }

    const query = searchQuery.toLowerCase().trim();

    
    return (
      service.name.toLowerCase().includes(query) ||
      service.description.toLowerCase().includes(query) ||
      service.keywords.some((keyword) => keyword.includes(query))
    );
  });

  return (
    <section className="bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            These are our popular Services
          </h1>
          <p className="text-gray-600">
            We offer a range of trusted services delivered by skilled
            professionals. Each service is designed to meet everyday needs with
            quality, reliability, and customer satisfaction in mind.
          </p>
        </div>

        {searchQuery && searchQuery.trim() && (
          <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <p className="text-gray-700">
              {filteredServices.length > 0 ? (
                <>
                  Found <span className="font-bold text-purple-600">{filteredServices.length}</span>{" "}
                  service{filteredServices.length !== 1 ? "s" : ""} matching{" "}
                  <span className="font-semibold">"{searchQuery}"</span>
                </>
              ) : (
                <>No services found for "{searchQuery}"</>
              )}
            </p>
          </div>
        )}

        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
                >
                  <div className={`w-12 h-12 ${service.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                    <IconComponent className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <Link to={service.link}>
                    <button className="w-full bg-[#9d5c8d]  text-white py-2 rounded-lg hover:bg-purple-700 transition">
                      Book Now
                    </button>
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
        
          <div className="text-center py-20 bg-white rounded-xl shadow-md">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold mb-2">No services found</h3>
            <p className="text-gray-600 mb-6">
              Try searching for plumbing, electrical, painting, or other services.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
