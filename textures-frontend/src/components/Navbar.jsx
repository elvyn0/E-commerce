import React, { useContext, useEffect, useRef, useState } from "react";
import assets from "../assets/assets";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const NAV_LINKS = [
  { to: "/", label: "HOME" },
  { to: "/collection", label: "COLLECTION" },
  { to: "/about", label: "ABOUT" },
  { to: "/contact", label: "CONTACT" },
];

function Navbar() {
  const { setShowSearch, getCartCount, setToken, navigate, token, setCartItems } =
    useContext(ShopContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const location = useLocation();

  const cartCount = getCartCount();

  const logout = () => {
    setProfileOpen(false);
    setMobileOpen(false);
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    navigate("/login");
  };

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!profileOpen) return;
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [profileOpen]);

  return (
    <header className="sticky top-0 z-40 -mx-4 sm:-mx-[5vw] md:-mx-[7vw] lg:-mx-[9vw] px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="flex items-center justify-between py-4 font-medium">
        <Link to="/" className="shrink-0">
          <img
            src={assets.logo}
            alt="Textures"
            className="w-32 sm:w-36 cursor-pointer"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden sm:flex items-center gap-7 text-xs tracking-wider text-gray-600">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `group flex flex-col items-center gap-1 transition-colors hover:text-black ${
                  isActive ? "text-black font-semibold" : ""
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`h-[1.5px] bg-black transition-all duration-300 ${
                      isActive ? "w-3/4" : "w-0 group-hover:w-1/2"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </ul>

        {/* Action Icons */}
        <div className="flex items-center gap-5 sm:gap-6">
          <Link
            to="/collection"
            aria-label="Search collection"
            onClick={() => setShowSearch(true)}
            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <img src={assets.search_icon} alt="" className="w-5" />
          </Link>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              aria-label={token ? "Account menu" : "Sign in"}
              aria-expanded={token ? profileOpen : undefined}
              onClick={() =>
                token ? setProfileOpen((prev) => !prev) : navigate("/login")
              }
              className="p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer flex items-center"
            >
              <img src={assets.profile_icon} alt="" className="w-5" />
            </button>

            {token && profileOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl border border-gray-200 bg-white py-2 shadow-lg z-50 text-sm text-gray-600">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/orders");
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 hover:text-black transition-colors cursor-pointer"
                >
                  Orders
                </button>
                <div className="my-1 border-t border-gray-100" />
                <button
                  type="button"
                  onClick={logout}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          <Link
            to="/cart"
            aria-label={`Cart (${cartCount} items)`}
            className="relative p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <img src={assets.cart_icon} alt="" className="w-5 min-w-5" />
            <span className="absolute -right-0.5 -bottom-0.5 min-w-4 h-4 px-1 flex items-center justify-center bg-black text-white rounded-full text-[9px] font-medium leading-none">
              {cartCount}
            </span>
          </Link>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="p-1 rounded-md hover:bg-gray-100 transition-colors sm:hidden cursor-pointer"
          >
            <img className="w-5" src={assets.menu_icon} alt="" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 sm:hidden transition-all duration-300 ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"
        />
        <nav
          aria-label="Mobile navigation"
          className={`absolute top-0 right-0 bottom-0 w-72 max-w-[82vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
            <span className="text-xs font-semibold tracking-widest uppercase text-gray-500">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-black cursor-pointer"
            >
              <img src={assets.dropdown_icon} alt="" className="h-3.5 rotate-180" />
              <span>Close</span>
            </button>
          </div>

          <div className="flex flex-col py-2 text-sm text-gray-700">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-3.5 px-6 border-b border-gray-100 tracking-wider transition-colors ${
                    isActive
                      ? "bg-black text-white font-medium"
                      : "hover:bg-gray-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
