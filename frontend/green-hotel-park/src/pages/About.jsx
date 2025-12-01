import React from "react";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaGlobe,
  FaSpa,
  FaSwimmingPool,
  FaUtensils,
  FaStar,
} from "react-icons/fa";

const About = () => {
 
  const decorativeImages = [
    "https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80",
  ];

  return (
    <section className="text-gray-900 py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* --- Section 1: About Hotel --- */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=500&q=80"
              alt="Hotel View"
              className="rounded-2xl shadow-lg"
            />
            <div className="flex gap-3 mt-4">
              {decorativeImages.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Decor-${i}`}
                  className="w-28 h-28 rounded-xl object-cover shadow-md"
                />
              ))}
            </div>
          </motion.div>

          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-serif mb-4 text-green-700">
              About Green Park Hotel
            </h2>
            <p className="text-gray-700 mb-6">
              Green Park Hotel offers a peaceful and eco-friendly stay where
              luxury meets nature. We care for the planet while providing
              comfort and relaxation to our guests.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-green-50 p-5 rounded-xl shadow">
                <FaLeaf className="text-green-700 text-3xl mb-2" />
                <h3 className="font-semibold text-lg">Our Mission</h3>
                <p>To offer sustainable luxury and promote eco-living.</p>
              </div>

              <div className="bg-green-50 p-5 rounded-xl shadow">
                <FaGlobe className="text-green-700 text-3xl mb-2" />
                <h3 className="font-semibold text-lg">Our Vision</h3>
                <p>To make travel more responsible and nature-friendly.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* --- Section 2: Facilities --- */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-serif mb-6 text-green-700">
            Our Facilities
          </h2>
          <p className="text-gray-600 mb-10">
            Enjoy modern facilities designed for your comfort and wellness.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <FaSpa />, title: "Luxury Spa" },
              { icon: <FaSwimmingPool />, title: "Infinity Pool" },
              { icon: <FaUtensils />, title: "Organic Dining" },
              { icon: <FaLeaf />, title: "Eco Garden" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-green-50 p-6 rounded-xl shadow flex flex-col items-center hover:scale-105 transition-transform"
              >
                <div className="text-green-700 text-4xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
              </div>
            ))}
          </div>
        </motion.div>

        {/* --- Section 3: Why Choose Us --- */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-serif mb-6 text-green-700">
            Why Choose Us
          </h2>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            We provide a perfect mix of luxury, comfort, and sustainability for
            every traveler.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <FaStar />,
                title: "5-Star Comfort",
                desc: "Elegant rooms and excellent service.",
              },
              {
                icon: <FaGlobe />,
                title: "Eco-Friendly Stay",
                desc: "We use green energy and zero plastic.",
              },
              {
                icon: <FaLeaf />,
                title: "Natural Ambience",
                desc: "Surrounded by nature for peaceful relaxation.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-green-50 p-6 rounded-xl shadow flex flex-col items-center hover:scale-105 transition-transform"
              >
                <div className="text-green-700 text-4xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
