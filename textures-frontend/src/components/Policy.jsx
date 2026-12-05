import React from "react";
import assets from "../assets/assets";
import RevealCard from "./RevealCard";

const POLICY_ITEMS = [
  {
    icon: assets.exchange_icon,
    title: "Easy Exchange Policy",
    description: "We offer a hassle-free exchange policy",
    alt: "Easy exchange icon",
  },
  {
    icon: assets.quality_icon,
    title: "7 Days Return Policy",
    description: "We provide a 7-day free return policy",
    alt: "Quality return icon",
  },
  {
    icon: assets.support_img,
    title: "Best Customer Support",
    description: "We provide 24/7 customer support",
    alt: "Customer support icon",
  },
];

function Policy() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-6 text-center text-xs sm:text-sm text-gray-700">
      {POLICY_ITEMS.map((item, index) => (
        <RevealCard key={item.title} delayMs={index * 70}>
          <div className="h-full rounded-xl border border-gray-200 bg-gray-50/60 px-6 py-8 hover:border-gray-300 hover:bg-white hover:shadow-sm transition-all duration-300">
            <img
              className="w-11 m-auto mb-4"
              src={item.icon}
              alt={item.alt}
              loading="lazy"
              decoding="async"
            />
            <p className="font-semibold text-gray-900">{item.title}</p>
            <p className="mt-1 text-gray-500">{item.description}</p>
          </div>
        </RevealCard>
      ))}
    </section>
  );
}

export default Policy;
