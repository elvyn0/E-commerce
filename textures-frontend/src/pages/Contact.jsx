import React, { useState } from "react";
import { toast } from "react-toastify";
import Title from "../components/Title";
import assets from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";
import OptimizedImage from "../components/OptimizedImage";
import RevealCard from "../components/RevealCard";
import ScrollToTopButton from "../components/ScrollToTopButton";

function Contact() {
  const [showOpenings, setShowOpenings] = useState(false);

  const handleExploreJobs = () => {
    setShowOpenings((prev) => !prev);
    if (!showOpenings) {
      toast.info("Send your portfolio or resume to careers@texture.com");
    }
  };

  return (
    <div className="border-t border-gray-200 pt-8 pb-12">
      <div className="text-center">
        <div className="text-2xl sm:text-3xl">
          <Title text1={"CONTACT"} text2={"US"} />
        </div>
        <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto">
          Questions about sizing, orders, or collaborations? Our team is happy to help.
        </p>
      </div>

      <section className="my-12 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-center mb-20">
        <OptimizedImage
          src={assets.contact_img}
          alt="Textures studio and customer support desk"
          priority
          containerClassName="w-full aspect-[4/3] rounded-2xl shadow-sm"
          className="w-full h-full object-cover hover:scale-[1.02] duration-700"
        />

        <div className="flex flex-col gap-5">
          <RevealCard immediate>
            <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-6 hover:border-gray-300 hover:bg-white transition-all duration-300">
              <p className="text-xs font-semibold tracking-wider text-gray-900 uppercase">
                Our Store
              </p>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                54709 Willms Station
                <br />
                Suite 350, Washington, USA
              </p>
              <div className="mt-4 flex flex-col gap-1.5 text-sm text-gray-600">
                <a
                  href="tel:+14155550132"
                  className="hover:text-black transition-colors w-fit"
                >
                  Tel: <span className="underline underline-offset-4">(415) 555-0132</span>
                </a>
                <a
                  href="mailto:admin@texture.com"
                  className="hover:text-black transition-colors w-fit"
                >
                  Email: <span className="underline underline-offset-4">admin@texture.com</span>
                </a>
              </div>
            </div>
          </RevealCard>

          <RevealCard immediate delayMs={80}>
            <div className="rounded-xl border border-gray-200 bg-[#faf9f7] p-6">
              <p className="text-xs font-semibold tracking-wider text-gray-900 uppercase">
                Careers at Textures
              </p>
              <p className="mt-2.5 text-sm text-gray-600 leading-relaxed">
                Learn more about our creative, merchandising, and engineering teams and open roles.
              </p>

              <button
                type="button"
                onClick={handleExploreJobs}
                className="mt-5 rounded-md border border-black px-6 py-3 text-xs font-medium tracking-widest uppercase text-black hover:bg-black hover:text-white transition-all duration-300 cursor-pointer"
              >
                {showOpenings ? "Hide Openings" : "Explore Jobs"}
              </button>

              {showOpenings && (
                <div className="mt-4 rounded-lg border border-gray-200 bg-white p-4 text-xs text-gray-600 leading-relaxed">
                  Currently accepting applications for <strong className="text-gray-900">Visual Merchandising</strong> and{" "}
                  <strong className="text-gray-900">Frontend Engineering</strong>. Reach out at{" "}
                  <a
                    href="mailto:careers@texture.com"
                    className="font-medium text-black underline underline-offset-4"
                  >
                    careers@texture.com
                  </a>
                  .
                </div>
              )}
            </div>
          </RevealCard>
        </div>
      </section>

      <NewsLetterBox />
      <ScrollToTopButton />
    </div>
  );
}

export default Contact;
