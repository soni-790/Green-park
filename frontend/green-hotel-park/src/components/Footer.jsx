import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";


import restaurantImage from "../assets/gallery/restaurant.jpg";
import restaurantImage1 from "../assets/gallery/restaurant1.jpg";
import restaurantImage2 from "../assets/gallery/restaurant2.jpg";


export default function Footer() {
  
  const galleryImages = [
    restaurantImage,
    restaurantImage1,
    restaurantImage,
    restaurantImage2,
    restaurantImage,
    restaurantImage1,
  ];

  return (
    <footer className="relative text-white">
    
      <div className="absolute inset-0">
        <img
          src={restaurantImage1} 
          alt="Restaurant Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-900 via-green-800/90 to-green-700/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        <div className="flex flex-col items-start gap-4">
          <img
            src={restaurantImage2}
            alt="Hotel Logo"
            className="w-20 h-20 rounded-full object-cover shadow-lg"
          />
          <h3 className="text-2xl font-serif text-green-200">Green Park Hotel</h3>
          <p className="text-sm text-green-100/80">
            Luxury eco-friendly hotel blending comfort with nature. Stay in serenity and style.
          </p>
          <div className="flex gap-3 mt-2">
            <a
              href="#"
              aria-label="Facebook"
              className="p-2 rounded-full bg-green-600/20 hover:bg-green-400 transition text-white"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="p-2 rounded-full bg-green-600/20 hover:bg-pink-500 transition text-white"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="p-2 rounded-full bg-green-600/20 hover:bg-blue-500 transition text-white"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

      
        <div>
          <h4 className="font-semibold text-lg mb-4 text-green-200">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/rooms" className="hover:text-green-400 transition">
                Rooms & Suites
              </Link>
            </li>
            <li>
              <Link to="/facilities" className="hover:text-green-400 transition">
                Facilities
              </Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-green-400 transition">
                Restaurant
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-green-400 transition">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-green-400 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

       
        <div>
          <h4 className="font-semibold text-lg mb-4 text-green-200">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-green-400" /> NIBM road, near Debuka Hospital, Lalpur, Ranchi 834001
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="text-green-400" /> +91 7991172277
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-green-400" /> reservations@greenparkhotel.example
            </li>
          </ul>
        </div>

        {/* Mini Image Gallery */}
        <div>
          <h4 className="font-semibold text-lg mb-4 text-green-200">Gallery</h4>
          <div className="grid grid-cols-3 gap-2">
            {galleryImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`hotel${idx}`}
                className="w-full h-20 object-cover rounded-lg hover:scale-105 transition"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="relative z-10 text-center py-4 text-sm bg-green-900/80">
        © 2025 Green Park Hotel • All rights reserved
      </div>
    </footer>
  );
}
