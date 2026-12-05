import React from "react";
import Title from "../components/Title";
import assets from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";
import OptimizedImage from "../components/OptimizedImage";
import RevealCard from "../components/RevealCard";
import ScrollToTopButton from "../components/ScrollToTopButton";

const WHY_CHOOSE_ITEMS = [
  {
    title: "Quality Assurance",
    description:
      "We meticulously select and vet each product to ensure it meets our stringent quality standards.",
  },
  {
    title: "Convenience",
    description:
      "With our user-friendly interface and hassle-free ordering process, shopping has never been easier.",
  },
  {
    title: "Exceptional Customer Service",
    description:
      "Our team of dedicated professionals is here to assist you along the way, ensuring your satisfaction is our top priority.",
  },
];

function About() {
  return (
    <div className="border-t border-gray-200 pt-8 pb-12">
      <div className="text-center">
        <div className="text-2xl sm:text-3xl">
          <Title text1={"ABOUT"} text2={"US"} />
        </div>
        <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto">
          Crafting timeless, tactile essentials built for everyday comfort and lasting wear.
        </p>
      </div>

      {/* Brand Story */}
      <section className="my-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
        <OptimizedImage
          src={assets.about_img}
          alt="Textures curated apparel collection"
          width={900}
          srcSetWidths={[480, 800, 1100]}
          sizes="(min-width: 768px) 45vw, 100vw"
          priority
          containerClassName="w-full aspect-[4/3] md:aspect-[4/4] rounded-2xl shadow-sm"
          className="w-full h-full object-cover hover:scale-[1.02] duration-700"
        />

        <div className="flex flex-col justify-center gap-5 text-sm sm:text-base text-gray-600 leading-relaxed">
          <p>
            Textures was born out of a passion for thoughtful design and a desire to elevate how
            people discover wardrobe staples online. Our journey began with a simple idea: create
            a space where customers can effortlessly explore refined, dependable pieces from home.
          </p>
          <p>
            Since our inception, we&apos;ve worked tirelessly to curate a versatile collection that
            balances modern silhouettes with everyday practicality—sourced from trusted makers and
            quality-focused mills.
          </p>

          <div className="mt-2 rounded-xl border border-gray-200 bg-[#faf9f7] p-5 border-l-4 border-l-black">
            <h2 className="text-sm font-semibold tracking-wider text-gray-900 uppercase">
              Our Mission
            </h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              Our mission at Textures is to empower customers with choice, convenience, and
              confidence—delivering a seamless experience from discovery and ordering to doorstep
              delivery and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-6 mb-14">
        <div className="text-xl sm:text-2xl pb-4">
          <Title text1={"WHY"} text2={"CHOOSE US"} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
          {WHY_CHOOSE_ITEMS.map((item, index) => (
            <RevealCard key={item.title} delayMs={index * 70}>
              <div className="h-full rounded-xl border border-gray-200 bg-gray-50/60 p-7 sm:p-8 flex flex-col gap-3 hover:border-gray-300 hover:bg-white hover:shadow-sm transition-all duration-300">
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </RevealCard>
          ))}
        </div>
      </section>

      <NewsLetterBox />
      <ScrollToTopButton />
    </div>
  );
}

export default About;
