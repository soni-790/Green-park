import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { motion } from "framer-motion";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Rooms", "/rooms"],
  ["Facilities", "/facilities"],
  ["Gallery", "/gallery"],
  ["Menu", "/menu"],
  ["Booking", "/booking"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-md">

      <img
        src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80"
        alt="Hotel Decor"
        className="absolute inset-0 w-full h-full object-cover opacity-10 -z-10"
      />

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative">
        
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=500&q=80"
              alt="Green Park Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="font-serif text-xl text-green-800">Green Park Hotel</h1>
            <p className="text-xs -mt-1 text-gray-600">
              Luxury • Eco-friendly • Tranquility
            </p>
          </div>
        </Link>

       
        <div className="hidden md:flex items-center gap-6">
          {links.map(([name, to]) => (
            <NavLink
              key={name}
              to={to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-green-700 border-b-2 border-green-700 pb-1"
                    : "text-gray-700 hover:text-green-700"
                }`
              }
            >
              {name}
            </NavLink>
          ))}
          <Link
            to="/booking"
            className="btn-primary px-5 py-2 rounded-full ml-3"
          >
            Book Now
          </Link>
        </div>

      
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="p-2"
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white/95 shadow-lg"
        >
          <div className="px-6 py-4 flex flex-col gap-3">
            {links.map(([name, to]) => (
              <Link
                key={name}
                to={to}
                onClick={() => setOpen(false)}
                className="py-2 border-b border-gray-100 text-gray-800 hover:text-green-700"
              >
                {name}
              </Link>
            ))}
            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="mt-3 btn-primary text-center"
            >
              Book Now
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
