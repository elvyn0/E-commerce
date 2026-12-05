import React, { useState } from "react";
import { toast } from "react-toastify";
import RevealCard from "./RevealCard";

function NewsLetterBox() {
  const [email, setEmail] = useState("");

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed! Check your inbox for your 20% off code.");
    setEmail("");
  };

  return (
    <RevealCard>
      <section className="rounded-2xl border border-gray-200 bg-[#faf9f7] px-6 py-12 text-center">
        <p className="text-2xl sm:text-3xl font-medium text-gray-900">
          Subscribe now & get 20% off
        </p>
        <p className="mt-2.5 text-sm text-gray-500 max-w-md mx-auto">
          Be the first to know about new drops, restocks, and exclusive member offers.
        </p>
        <form
          onSubmit={onSubmitHandler}
          className="w-full sm:w-3/4 md:w-1/2 flex items-center mx-auto mt-6 rounded-md border border-gray-300 bg-white overflow-hidden focus-within:border-black transition-colors"
        >
          <input
            className="w-full flex-1 px-4 py-3.5 text-sm outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-black text-white text-xs font-medium tracking-widest px-6 sm:px-8 py-4 hover:bg-gray-800 transition-colors cursor-pointer"
          >
            SUBSCRIBE
          </button>
        </form>
      </section>
    </RevealCard>
  );
}

export default NewsLetterBox;
