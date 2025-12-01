import React from "react";
import { motion } from "framer-motion";
import {
  FaSwimmingPool,
  FaDumbbell,
  FaUtensils,
  FaParking,
  FaWifi,
  FaRegCalendarAlt,
  FaSpa,
  FaGlassCheers,
  FaChild,
  FaTree,
  FaConciergeBell,
  FaShuttleVan,
  FaClock,
  FaTshirt,
  FaDog,
  FaBriefcase,
  FaWineGlassAlt,
  FaHeart,
  FaHiking,
  FaUmbrellaBeach,
  FaHandsHelping,
  FaUserMd,
  FaCarAlt,
} from "react-icons/fa";

const facilities = [
  { title: "Swimming Pool", icon: <FaSwimmingPool />, img: "https://media.istockphoto.com/id/1311070041/photo/woman-drinking-cocktail-at-sunset-in-an-infinity-pool.jpg?s=612x612&w=0&k=20&c=97otsYdsh29Lge-8JUueGjuWF5WAjv64gBE0Fdlo6Q8=" },
  { title: "Gym & Fitness Center", icon: <FaDumbbell />, img: "https://media.istockphoto.com/id/674909778/photo/happy-backpacker-traveller-stay-in-high-quality-hotel.jpg?s=612x612&w=0&k=20&c=Kg2nCRRLhKzH6gIVfhr3ZsSwxURttU3uXZEAEiV_AkA=" },
  { title: "Restaurant & Dining", icon: <FaUtensils />, img: "https://media.istockphoto.com/id/532224533/photo/indian-woman-eating-with-hands-in-restaurant.jpg?s=612x612&w=0&k=20&c=lD8Bxyup-oE7TGPB-Ub2VZHt2joc0bECn1yZBWhUjGA=" },
  { title: "Conference Hall", icon: <FaRegCalendarAlt />, img: "https://media.istockphoto.com/id/2151496953/photo/unrecognizable-person-reviewing-hotels-online-using-smartphone.jpg?s=612x612&w=0&k=20&c=6h8b3Zzj-9-0phEMsUTpOIGQDkig4XPjHpH6nExYanA=" },
  { title: "Free Parking", icon: <FaParking />, img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1000&q=80" },
  { title: "High-Speed WiFi", icon: <FaWifi />, img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80" },
  { title: "Luxury Spa Lounge", icon: <FaSpa />, img: "https://media.istockphoto.com/id/488120139/photo/modern-real-estate.jpg?s=612x612&w=0&k=20&c=88jk1VLSoYboMmLUx173sHs_XrZ9pH21as8lC7WINQs=" },
  { title: "Bar & Lounge", icon: <FaGlassCheers />, img: "https://media.istockphoto.com/id/1325079264/photo/hanging-wine-glasses-in-a-cafeteria.jpg?s=612x612&w=0&k=20&c=h5UaRbfK0qB6_Vx9CeRW3fZV3fgJAwq1pJ1ZDosWs-8=" },
  { title: "Kids Play Zone", icon: <FaChild />, img: "https://images.unsplash.com/photo-1622659097972-68f1d8c1829f?w=600&auto=format&fit=crop&q=60" },
  { title: "Garden Area", icon: <FaTree />, img: "https://images.unsplash.com/photo-1572085313466-6710de8d7ba3?w=600&auto=format&fit=crop&q=60" },
];

const specialExperiences = [
  { title: "Candlelight Dinner", icon: <FaHeart />, img: "https://images.unsplash.com/photo-1516685018646-549198525c1b?w=600&auto=format&fit=crop&q=60" },
  { title: "Nature Walks", icon: <FaHiking />, img: "https://images.unsplash.com/photo-1616430284384-62ba9ce6c11d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG5hdHVyZSUyMHdhbGt8ZW58MHx8MHx8fDA%3D" },
  { title: "Beach Relaxation", icon: <FaUmbrellaBeach />, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=60" },
  { title: "Couple Spa Retreat", icon: <FaSpa />, img: "https://media.istockphoto.com/id/1484276204/photo/couple-watching-sunset-in-infinity-pool-on-a-luxury-vacation-in-thailand.jpg?s=612x612&w=0&k=20&c=Cp0u9_TTtgqbCjSxpiG6wme0MYOVVFsc8vYVRsNItfM=" },
];

const guestConvenience = [
  { title: "Valet Parking", icon: <FaCarAlt />, img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=60" },
  { title: "Doctor On Call", icon: <FaUserMd />, img: "https://media.istockphoto.com/id/1248327223/photo/asian-senior-video-call-with-doctor-telemedicine-telehealth-concept.jpg?s=612x612&w=0&k=20&c=mIaeWmsfywOkq7B2bTD46Uv3doLW8u7hxcbAa9JpQ_Q=" },
  { title: "Travel Assistance", icon: <FaHandsHelping />, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=60" },
];

const Facilities = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 bg-gray-50 text-gray-900 space-y-24">
      {/* Main Facilities Section */}
      <motion.h2
        className="font-serif text-4xl mb-10 text-center text-green-700"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Hotel Facilities
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {facilities.map((f, idx) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
          >
            <img src={f.img} alt={f.title} className="h-44 w-full object-cover" />
            <div className="p-5 text-center">
              <div className="text-green-700 text-4xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-lg">{f.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ✨ Section 2: Special Experiences */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-serif text-3xl mb-10 text-center text-green-700">
          Special Experiences
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {specialExperiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img src={exp.img} alt={exp.title} className="h-44 w-full object-cover" />
              <div className="p-5 text-center">
                <div className="text-green-700 text-3xl mb-2">{exp.icon}</div>
                <h3 className="font-semibold text-lg">{exp.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 🌿 Section 3: Guest Convenience */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-serif text-3xl mb-10 text-center text-green-700">
          Guest Convenience
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {guestConvenience.map((service, i) => (
            <motion.div
              key={service.title}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img src={service.img} alt={service.title} className="h-44 w-full object-cover" />
              <div className="p-5 text-center">
                <div className="text-green-700 text-3xl mb-2">{service.icon}</div>
                <h3 className="font-semibold text-lg">{service.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Facilities;
