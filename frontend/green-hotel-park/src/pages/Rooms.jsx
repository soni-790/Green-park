import React from "react";
import { motion } from "framer-motion";
import { FaUtensils, FaSpa, FaSwimmingPool, FaStar } from "react-icons/fa";

const rooms = [
  {
    title: "Deluxe Room",
    price: 8500,
    features: ["AC", "WiFi", "TV", "Balcony"],
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Suite",
    price: 15000,
    features: ["AC", "WiFi", "King Bed", "Jacuzzi"],
    img: "https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Family Room",
    price: 12000,
    features: ["AC", "WiFi", "Two Beds", "Play Area"],
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Executive",
    price: 20000,
    features: ["AC", "WiFi", "Workspace", "City View"],
    img: "https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62?auto=format&fit=crop&w=600&q=80",
  },
];

const facilities = [
  { icon: <FaUtensils />, title: "Fine Dining" },
  { icon: <FaSpa />, title: "Luxury Spa" },
  { icon: <FaSwimmingPool />, title: "Infinity Pool" },
];

const reviews = [
  {
    name: "Alice Johnson",
    rating: 5,
    text: "Amazing stay! The rooms were clean, and the staff was very helpful.",
  },
  {
    name: "Michael Lee",
    rating: 4,
    text: "Loved the eco-friendly vibe and the delicious food at the restaurant.",
  },
  {
    name: "Sara Williams",
    rating: 5,
    text: "A perfect mix of comfort, luxury, and nature. Highly recommended!",
  },
];

const Rooms = () => {
  return (
    <div>
      {/* --- Rooms Section --- */}
      <section className="max-w-7xl mx-auto px-6 py-20 bg-white text-gray-900">
        <motion.h2
          className="font-serif text-4xl mb-10 text-center text-green-700"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Rooms & Suites
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map((room, idx) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-transform hover:-translate-y-1"
            >
              <img
                src={room.img}
                alt={room.title}
                className="w-full h-44 object-cover"
              />
              <div className="p-5">
                <h3 className="font-semibold text-xl mb-1">{room.title}</h3>
                <p className="text-green-700 font-bold">₹{room.price}/night</p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {room.features.map((f) => (
                    <span
                      key={f}
                      className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <button className="mt-5 w-full bg-green-700 text-white py-2 rounded-lg font-medium hover:bg-green-800 transition-colors">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- Facilities Section --- */}
      <section className="py-20 px-6 bg-green-50 text-gray-900">
        <motion.h2
          className="font-serif text-4xl mb-10 text-center text-green-700"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Dining & Wellness
        </motion.h2>

        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center text-center hover:shadow-xl transition-transform hover:-translate-y-1"
            >
              <div className="text-green-700 text-4xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- Reviews Section --- */}
      <section className="py-20 px-6 bg-white text-gray-900">
        <motion.h2
          className="font-serif text-4xl mb-10 text-center text-green-700"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Customer Reviews
        </motion.h2>

        <div className="max-w-5xl mx-auto grid sm:grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-green-50 p-6 rounded-2xl shadow-md flex flex-col items-center text-center hover:shadow-xl transition-transform hover:-translate-y-1"
            >
              <div className="text-yellow-400 text-xl mb-2">
                {"★".repeat(review.rating)}
              </div>
              <p className="text-gray-800 mb-4">"{review.text}"</p>
              <h4 className="font-semibold text-green-700">{review.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Rooms;
