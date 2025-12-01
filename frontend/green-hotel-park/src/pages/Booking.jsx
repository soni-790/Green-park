import React, { useState } from "react";
import { motion } from "framer-motion";

const Booking = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    checkin: "",
    checkout: "",
    guests: 1,
    room: "Deluxe Room",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${form.name}! Your booking request has been received. (Demo only)`);
  };

  return (
    <>
      {/* Booking Section */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="font-serif text-3xl mb-6 text-center">Make a Booking</h2>
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-6 grid gap-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border p-3 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border p-3 rounded"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <input
              type="date"
              required
              value={form.checkin}
              onChange={(e) => setForm({ ...form, checkin: e.target.value })}
              className="border p-3 rounded"
            />
            <input
              type="date"
              required
              value={form.checkout}
              onChange={(e) => setForm({ ...form, checkout: e.target.value })}
              className="border p-3 rounded"
            />
            <input
              type="number"
              min={1}
              placeholder="Guests"
              value={form.guests}
              onChange={(e) => setForm({ ...form, guests: e.target.value })}
              className="border p-3 rounded"
            />
          </div>

          <select
            value={form.room}
            onChange={(e) => setForm({ ...form, room: e.target.value })}
            className="border p-3 rounded"
          >
            <option>Deluxe Room</option>
            <option>Suite</option>
            <option>Family Room</option>
            <option>Executive</option>
            <option>Presidential Suite</option>
          </select>

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition w-full mt-2"
          >
            Request Booking
          </button>
        </form>
      </section>

      {/* Customer Reviews Section */}
      <section className="bg-gray-100 py-20 px-6">
        <h2 className="font-serif text-3xl mb-8 text-center">
          What Our Guests Say
        </h2>
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Ananya Sharma",
              review:
                "Amazing stay! The rooms were spotless and the staff was very polite.",
            },
            {
              name: "Rohan Mehta",
              review:
                "The food was delicious and the environment was peaceful. Highly recommended!",
            },
            {
              name: "Priya Singh",
              review:
                "Loved the pool and spa facilities! Will definitely visit again.",
            },
          ].map((r, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow-md"
            >
              <p className="text-gray-700 mb-3">“{r.review}”</p>
              <h4 className="font-semibold text-green-700">— {r.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="font-serif text-3xl mb-6">Contact Us</h2>
        <p className="text-gray-700 mb-4">
          Have questions or special requests? Feel free to reach out to us.
        </p>
        <div className="space-y-3 text-lg text-gray-600">
          <p>📍 Green Park Hotel, MG Road, Bengaluru, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ info@greenparkhotel.com</p>
        </div>

        <div className="mt-6">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
            Send Message
          </button>
        </div>
      </section>
    </>
  );
};

export default Booking;
