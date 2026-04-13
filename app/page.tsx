import Hero from "../src/sections/Hero";
import Brands from "../src/sections/Brands";
import Services from "../src/sections/Services";
import Work from "../src/sections/Work";

export default function Home() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Hero />
      {/* <Brands />
      <Services /> */}
      <Work />
    </div>
  );
}
