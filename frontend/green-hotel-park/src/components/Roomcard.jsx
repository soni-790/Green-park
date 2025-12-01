import React from "react";
import { motion } from "framer-motion";

export default function RoomCard({ room }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-2xl overflow-hidden shadow-soft"
    >
      <div className="relative">
        <img src={room.img} alt={room.title} className="h-44 w-full object-cover" />
        <div className="absolute top-3 left-3 bg-white/80 text-sm px-3 py-1 rounded">
          ₹{room.price}/night
        </div>
      </div>
      <div className="p-4">
        <h4 className="font-semibold">{room.title}</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {room.features.map(f => (
            <span key={f} className="text-xs bg-gray-100 px-2 py-1 rounded">{f}</span>
          ))}
        </div>
        <div className="mt-4 flex gap-3">
          <button className="btn-primary bg-green-700 text-white">Details</button>
          <button className="btn-primary bg-white border border-gray-200 text-black">Book Room</button>
        </div>
      </div>
    </motion.div>
  );
}
