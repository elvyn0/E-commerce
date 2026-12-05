import React from "react";
import { Link } from "react-router-dom";
import assets from "../assets/assets";
import { getCloudinarySrcSet, optimizeCloudinaryUrl } from "../utils/cloudinary";

function Hero() {
  return (
    <section className="flex flex-col sm:flex-row rounded-2xl overflow-hidden border border-gray-200 bg-[#faf9f7] mt-4">
      {/* Hero Left Side */}
      <div className="w-full sm:w-1/2 flex items-center justify-center px-8 py-12 sm:px-12 sm:py-16">
        <div className="text-[#414141] max-w-md">
          <div className="flex items-center gap-2.5">
            <span className="w-8 md:w-11 h-[2px] bg-[#414141]" />
            <p className="font-medium text-xs md:text-sm tracking-[0.18em] uppercase text-gray-600">
              Our Bestsellers
            </p>
          </div>

          <h1 className="prata-regular text-3xl sm:text-4xl lg:text-5xl leading-tight mt-3 text-gray-900">
            Latest Arrivals
          </h1>

          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            Refined everyday silhouettes crafted from breathable fabrics for effortless comfort.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to="/collection"
              className="group inline-flex items-center gap-2.5 rounded-md bg-black px-6 py-3 text-xs font-medium tracking-widest text-white uppercase hover:bg-gray-800 transition-colors"
            >
              <span>Shop Now</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            <a
              href="#latest-collection"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gray-700 uppercase hover:text-black transition-colors"
            >
              <span>Explore</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>

      {/* Hero Right Side */}
      <div className="w-full sm:w-1/2 bg-gray-100 overflow-hidden">
        <img
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
          src={optimizeCloudinaryUrl(assets.hero_img, { width: 1200 })}
          srcSet={getCloudinarySrcSet(assets.hero_img, [640, 1024, 1440])}
          sizes="(min-width: 640px) 50vw, 100vw"
          alt="Latest arrivals"
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}

export default Hero;
