import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import restaurantImg from "../assets/gallery/restaurant.jpg";

export default function Hero({ title, subtitle, imgUrl = restaurantImg }) {
  
  const decorations = [
    {
      src: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=300&q=80",
      className: "absolute top-10 left-10 w-32 h-32 rounded-lg shadow-lg object-cover animate-bounce",
    },
    {
      src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=300&q=80",
      className: "absolute top-20 right-20 w-28 h-28 rounded-lg shadow-md object-cover animate-pulse",
    },
    {
      src: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=300&q=80",
      className: "absolute bottom-10 left-20 w-36 h-36 rounded-lg shadow-xl object-cover animate-bounce",
    },
    {
      src: "https://images.unsplash.com/photo-1506619216599-9d16b4bb7ed2?auto=format&fit=crop&w=300&q=80",
      className: "absolute bottom-20 right-10 w-40 h-40 rounded-lg shadow-xl object-cover animate-pulse",
    },
  ];

  return (
    <section className="h-[72vh] md:h-[80vh] relative flex items-center overflow-hidden rounded-b-3xl">
      {/* Main Hero Background */}
      <img
        src={imgUrl}
        alt="hero"
        className="absolute inset-0 w-full h-full object-cover rounded-b-3xl"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 rounded-b-3xl"></div>

      {/* Decorative Floating Images */}
      {decorations.map((img, index) => (
        <img key={index} src={img.src} alt={`decoration-${index}`} className={img.className} />
      ))}

      {/* Hero Text */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-serif text-4xl md:text-6xl leading-tight">{title}</h1>
          <p className="mt-4 max-w-xl text-lg md:text-xl text-white/90">{subtitle}</p>
          <div className="mt-6 flex gap-4">
            <Link to="/booking" className="btn-primary rounded-full">
              Book Now
            </Link>
            <Link
              to="/rooms"
              className="btn-primary bg-white/10 border border-white/20 text-white"
            >
              View Rooms
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
