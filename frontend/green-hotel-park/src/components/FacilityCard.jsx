import React from "react";
import { motion } from "framer-motion";

export default function FacilityCard({ facility, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-2xl p-5 shadow-soft cursor-pointer"
      onClick={() => onClick(facility.img)}
    >
      <div className="flex items-center gap-4">
        <div className="text-3xl text-green-700">{facility.icon}</div>
        <div>
          <h4 className="font-semibold">{facility.title}</h4>
          <p className="text-sm text-gray-600 mt-1">Premium service and modern equipment.</p>
        </div>
      </div>
    </motion.div>
  );
}
