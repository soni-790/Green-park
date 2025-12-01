import React from "react";
import { motion } from "framer-motion";

const mainGallery = [
  "https://plus.unsplash.com/premium_photo-1661962404533-33400e6bc094?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2FsbGVyeSUyMG9mJTIwZ3JlZW4lMjBwYXJrJTIwaG90ZWx8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1638765483926-4ee377419b52?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FsbGVyeSUyMG9mJTIwZ3JlZW4lMjBwYXJrJTIwaG90ZWx8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1647649644437-0383bcfdd6e1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGdhbGxlcnklMjBvZiUyMGdyZWVuJTIwcGFyayUyMGhvdGVsfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1698854576745-80704cc1be68?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGdhbGxlcnklMjBvZiUyMGdyZWVuJTIwcGFyayUyMGhvdGVsfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1663067490016-2667ca5969c0?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdhbGxlcnklMjBvZiUyMGdyZWVuJTIwcGFyayUyMGhvdGVsfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1616338944651-d0d38b55f863?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z2FsbGVyeSUyMG9mJTIwZ3JlZW4lMjBwYXJrJTIwaG90ZWx8ZW58MHx8MHx8fDA%3D",
];

const luxuryRooms = [
  "https://media.istockphoto.com/id/1334117334/photo/digital-render-of-large-hotel-suite-bedroom.webp?a=1&b=1&s=612x612&w=0&k=20&c=NIY5aehrsZ3hg5ZMg1YO3GNSk0G7IbtxJ5W2Elu3TJA=",
  "https://plus.unsplash.com/premium_photo-1661962688308-2b00b88b9765?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fEx1eHVyeSUyMFJvb21zJTIwJTI2JTIwU3VpdGVzfGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1661962340349-6ea59fff7e7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8THV4dXJ5JTIwUm9vbXMlMjAlMjYlMjBTdWl0ZXN8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1632385396727-4e377de9836e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8THV4dXJ5JTIwUm9vbXMlMjAlMjYlMjBTdWl0ZXN8ZW58MHx8MHx8fDA%3D",
];

const diningViews = [
  "https://media.istockphoto.com/id/2150922181/photo/view-of-set-up-on-patio-of-restaurant-overlooking-lake-bled-slovenia.webp?a=1&b=1&s=612x612&w=0&k=20&c=37Ly4D-HWlv2yNL_6K0wMfQi7wOccJu5PvP_fB5e-Q8=",
  "https://media.istockphoto.com/id/2171064350/photo/luxury-dinner-table-in-the-garden.webp?a=1&b=1&s=612x612&w=0&k=20&c=aDF7t6hroFdTduMQCn2tUlnJMhk5bHCI39FXHNSu3SA=",
  "https://images.unsplash.com/photo-1726452842811-d15197a4a415?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8RGluaW5nJTIwJTI2JTIwT3V0ZG9vciUyMFZpZXdzfGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1661409505252-3163bdedde2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8RGluaW5nJTIwJTI2JTIwT3V0ZG9vciUyMFZpZXdzfGVufDB8fDB8fHww",
];

const GallerySection = ({ title, description, images }) => (
  <section className="max-w-7xl mx-auto px-6 py-16">
    <motion.h2
      className="font-serif text-3xl mb-4 text-green-700 text-center"
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {title}
    </motion.h2>
    <p className="text-gray-600 mb-8 text-center">{description}</p>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {images.map((src, idx) => (
        <motion.img
          key={idx}
          src={src}
          alt={`${title}-${idx}`}
          whileHover={{ scale: 1.05 }}
          className="w-full h-64 object-cover rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
        />
      ))}
    </div>
  </section>
);

const Gallery = () => {
  return (
    <>
      {/* 🌟 Main Gallery */}
      <GallerySection
        title="Green Park Hotel Gallery"
        description="A visual journey through our luxurious spaces and serene ambiance."
        images={mainGallery}
      />

      {/* 🏨 Luxury Rooms Section */}
      <GallerySection
        title="Luxury Rooms & Suites"
        description="Experience unmatched comfort in our premium rooms designed for relaxation and elegance."
        images={luxuryRooms}
      />

      {/* 🍽️ Dining & Outdoor Area */}
      <GallerySection
        title="Dining & Outdoor Views"
        description="Delight your senses with fine dining experiences and breathtaking outdoor views."
        images={diningViews}
      />
    </>
  );
};

export default Gallery;
