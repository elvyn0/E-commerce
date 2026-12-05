import React, { useContext, useEffect, useRef } from "react";
import assets from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import { useLocation } from "react-router-dom";

function SearchBar() {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const location = useLocation();
  const inputRef = useRef(null);

  const visible = location.pathname.includes("collection");
  const isOpen = showSearch && visible;

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="border-b border-gray-200 bg-[#faf9f7] py-4 px-4">
      <div className="max-w-2xl mx-auto flex items-center gap-3">
        <div className="flex-1 flex items-center gap-3 rounded-full border border-gray-300 bg-white px-4 py-2.5 focus-within:border-black focus-within:shadow-sm transition-all">
          <img className="w-4 opacity-60" src={assets.search_icon} alt="" />
          <input
            ref={inputRef}
            className="flex-1 outline-none bg-transparent text-sm text-gray-800 placeholder:text-gray-400"
            type="text"
            placeholder="Search products by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setShowSearch(false);
              }
            }}
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search query"
              onClick={() => {
                setSearch("");
                inputRef.current?.focus();
              }}
              className="text-xs text-gray-400 hover:text-black px-1.5 py-0.5 rounded transition-colors cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        <button
          type="button"
          aria-label="Close search bar"
          onClick={() => setShowSearch(false)}
          className="p-2 rounded-full hover:bg-gray-200/70 transition-colors cursor-pointer"
        >
          <img className="w-3" src={assets.cross_icon} alt="" />
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
