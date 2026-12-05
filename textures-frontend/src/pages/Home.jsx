import React from "react";
import Hero from "../components/Hero";
import LatestCollection from "../components/LatestCollection";
import Bestseller from "../components/Bestseller";
import Policy from "../components/Policy";
import NewsLetterBox from "../components/NewsLetterBox";
import ScrollToTopButton from "../components/ScrollToTopButton";

function Home() {
  return (
    <div className="flex flex-col gap-10 sm:gap-14 pb-10">
      <Hero />
      <LatestCollection />
      <Bestseller />
      <Policy />
      <NewsLetterBox />
      <ScrollToTopButton />
    </div>
  );
}

export default Home;
