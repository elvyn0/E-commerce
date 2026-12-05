import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const SIDEBAR_LINKS = [
  { to: "/add", label: "Add Items", icon: assets.add_icon },
  { to: "/list", label: "List Items", icon: assets.order_icon },
  { to: "/orders", label: "Orders", icon: assets.order_icon },
];

const SideBar = () => {
  return (
    <aside className="w-16 sm:w-56 shrink-0 border-r border-gray-200 bg-white min-h-[calc(100vh-57px)] sm:sticky sm:top-[57px] sm:self-start">
      <nav aria-label="Admin navigation" className="flex flex-col gap-2 p-2.5 sm:p-4 pt-5">
        {SIDEBAR_LINKS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            title={item.label}
            className={({ isActive }) =>
              `flex items-center justify-center sm:justify-start gap-3 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? "!bg-black !text-white !border-black shadow-sm"
                  : "border-transparent text-gray-600 hover:bg-gray-100 hover:text-black"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <img
                  className={`w-5 h-5 shrink-0 ${
                    isActive ? "brightness-0 invert" : "opacity-80"
                  }`}
                  src={item.icon}
                  alt=""
                />
                <span className="hidden sm:inline">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default SideBar;
