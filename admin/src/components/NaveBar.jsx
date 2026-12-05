import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const NaveBar = ({ setToken }) => {
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 sm:px-8 py-3 flex items-center justify-between">
      <Link to="/list" className="flex items-center gap-3">
        <img
          className="w-28 sm:w-32"
          src={assets.logo}
          alt="Textures Admin"
        />
        <span className="hidden sm:inline-block rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest uppercase text-gray-500">
          Admin
        </span>
      </Link>

      <button
        type="button"
        onClick={logout}
        className="rounded-md bg-black text-white px-4 py-2 sm:px-5 text-xs font-medium tracking-wider uppercase hover:bg-gray-800 transition-colors cursor-pointer"
      >
        Logout
      </button>
    </header>
  );
};

export default NaveBar;
