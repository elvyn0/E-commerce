import React from "react";
import assets from "../assets/assets";
import { getCloudinarySrcSet, optimizeCloudinaryUrl } from "../utils/cloudinary";

function Hero() {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-400 mt-5">
      {/*Hero Left Side */}
      <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0">
        <div className="text-[#414141]">
          <div className="flex items-center gap-2">
            <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
            <p className="font-medium text-sm md:text-base">OUR BESTSELLERS</p>
          </div>
          <h1 className="prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed">LATEST ARRIVALS</h1>
          <div className="flex items-center gap-2">
            <p className="font-semibold text-sm md:text-base">SHOP NOW</p>
            <p className="w-8 md:w-11 h-[1px] bg-[#414141]"></p>
          </div>
        </div>
      </div>
      {/*Hero Right Side */}
      <img
        className="w-full sm:w-1/2"
        src={optimizeCloudinaryUrl(assets.hero_img, { width: 1200 })}
        srcSet={getCloudinarySrcSet(assets.hero_img, [640, 1024, 1440])}
        sizes="(min-width: 640px) 50vw, 100vw"
        alt="Latest arrivals"
        decoding="async"
        fetchPriority="high"
      />
    </div>
  );
}

export default Hero;
