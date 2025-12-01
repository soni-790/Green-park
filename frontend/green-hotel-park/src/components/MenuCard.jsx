import React from "react";

export default function MenuCard({ dish }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-soft flex gap-4 items-center">
      <div className="w-24 h-16 bg-gray-200 rounded overflow-hidden">
        <img
          src={`https://picsum.photos/seed/${dish.name.split(" ").join("")}/300/200`}
          alt={dish.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold">{dish.name}</h4>
        <p className="text-sm text-gray-600">{dish.desc}</p>
      </div>
      <div className="text-right">
        <div className="font-semibold">₹{dish.price}</div>
        <button className="mt-2 btn-primary bg-green-700 text-white rounded-full">Order</button>
      </div>
    </div>
  );
}
