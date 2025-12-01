import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

const Contact = () => {
  const [msg, setMsg] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! (Demo only)");
  };

  return (
    <>
      {/* Contact Form + Info Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-6"
        >
          <h2 className="font-serif text-2xl mb-4">Contact Us</h2>
          <input
            type="text"
            placeholder="Name"
            required
            value={msg.name}
            onChange={(e) => setMsg({ ...msg, name: e.target.value })}
            className="border p-3 rounded w-full mb-4"
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={msg.email}
            onChange={(e) => setMsg({ ...msg, email: e.target.value })}
            className="border p-3 rounded w-full mb-4"
          />
          <textarea
            placeholder="Message"
            required
            value={msg.message}
            onChange={(e) => setMsg({ ...msg, message: e.target.value })}
            className="border p-3 rounded w-full mb-4 h-32"
          />
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition w-full"
          >
            Send Message
          </button>
        </form>

        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="font-semibold mb-2 text-lg">Reach Us</h3>
          <p className="text-gray-600">NIBM road, near Debuka Hospital, lalpur, Ranchi 834001</p>
          <p className="flex items-center gap-2 mt-2">
            <FaPhone /> +91 7991172277

  </p>
          <p className="flex items-center gap-2 mt-1">
            <FaEnvelope /> reservations@greenparkhotel.example
          </p>
          <div className="mt-4">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=New+Delhi&output=embed"
              className="w-full h-48 rounded"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-100 py-20 px-6">
        <h2 className="font-serif text-3xl mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {[
            {
              q: "What is the check-in and check-out time?",
              a: "Check-in starts at 12:00 PM and check-out is before 11:00 AM.",
            },
            {
              q: "Do you offer airport pickup services?",
              a: "Yes, airport transfers are available upon request at an additional charge.",
            },
            {
              q: "Is Wi-Fi available at the hotel?",
              a: "Yes, complimentary high-speed Wi-Fi is available throughout the property.",
            },
            {
              q: "Can I cancel or modify my booking?",
              a: "Yes, you can modify or cancel your booking 24 hours before check-in without any charges.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <h4 className="font-semibold text-green-700 mb-2">{item.q}</h4>
              <p className="text-gray-700">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Follow Us Section */}
      <section className="py-16 text-center bg-white">
        <h2 className="font-serif text-3xl mb-4">Follow Us</h2>
        <p className="text-gray-600 mb-6">
          Stay connected for updates, offers, and travel inspiration.
        </p>
        <div className="flex justify-center gap-6 text-3xl text-green-700">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition"
          >
            <FaFacebook />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-500 transition"
          >
            <FaTwitter />
          </a>
        </div>
      </section>
    </>
  );
};

export default Contact;
