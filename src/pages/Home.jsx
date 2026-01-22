import AboutSection from "../components/AboutSection";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import { useState } from "react";

const Home = () => {
   const [searchQuery, setSearchQuery] = useState("");
  return (
    <div>
    <HeroSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <ServicesSection searchQuery={searchQuery} />
      <AboutSection />
    </div>
  );
};

export default Home;
