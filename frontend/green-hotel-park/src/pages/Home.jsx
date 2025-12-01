import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  const highlights = [
    { 
      title: "Elegant Rooms", 
      desc: "Natural materials, modern comfort.",
      img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=200&q=80"
    },
    { 
      title: "Fine Dining", 
      desc: "Locally-sourced cuisine.",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
    },
   { 
      title: "Rooftop Lounge", 
      desc: "Sip cocktails with panoramic views.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
    },
     { 
      title: "Eco Garden", 
      desc: "Serene spaces with greenery all around.",
      img: "https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62?auto=format&fit=crop&w=600&q=80"
    },
    { 
      title: "Elegant Rooms", 
      desc: "Natural materials, modern comfort.",
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80"
    },
    { 
      title: "Fine Dining", 
      desc: "Locally-sourced cuisine.",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
    },
   { 
      title: "Rooftop Lounge", 
      desc: "Sip cocktails with panoramic views.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
    },
    { 
      title: "Eco Garden", 
      desc: "Serene spaces with greenery all around.",
      img: "https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62?auto=format&fit=crop&w=600&q=80"
    },
    { 
      title: "Elegant Rooms", 
      desc: "Natural materials, modern comfort.",
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80"
    },
  ];

  const testimonials = [
    {
      name: "Emily R.",
      feedback: "The stay was absolutely perfect. Eco-friendly yet luxurious!"
    },
    {
      name: "James T.",
      feedback: "Amazing rooms and the rooftop lounge views are breathtaking."
    },
    {
      name: "Sophia L.",
      feedback: "Wellness & Spa made my vacation so relaxing."
    }
  ];

  return (
    <div>
     
      <section className="relative h-screen">
        <img
          src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80"
          alt="Hotel"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-6">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif mb-4"
          >
            Sustainable Luxury Awaits
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-lg md:text-xl max-w-xl"
          >
            Experience eco-friendly elegance, fine dining, and tranquil retreats.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="mt-6 flex gap-4"
          >
            <Link to="/booking" className="btn-primary">Book Now</Link>
            <Link to="/rooms" className="btn-primary bg-white text-green-dark hover:bg-green-dark hover:text-white">View Rooms</Link>
          </motion.div>
        </div>
      </section>

     
      <section className="max-w-7xl mx-auto py-20 grid md:grid-cols-3 gap-8 px-6">
        {highlights.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <img 
              src={item.img} 
              alt={item.title} 
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="font-serif text-xl mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </section>


      <section className="relative bg-green-dark text-white py-20 px-6">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-10">What Our Guests Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white text-green-dark rounded-xl p-6 shadow-lg"
              >
                <p className="italic mb-4">"{item.feedback}"</p>
                <h4 className="font-semibold">{item.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <section className="bg-green-light text-green-dark py-20 px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-serif mb-6"
        >
          Ready for Your Stay?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl mb-8"
        >
          Book your eco-luxury experience today and indulge in comfort and nature.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex justify-center gap-4"
        >
          <Link to="/booking" className="btn-primary">Book Now</Link>
          <Link to="/rooms" className="btn-primary bg-white text-green-dark hover:bg-green-dark hover:text-white">View Rooms</Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
