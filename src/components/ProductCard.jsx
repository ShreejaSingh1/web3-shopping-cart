import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white h-full flex flex-col justify-between p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="flex justify-center items-center h-72 bg-white">
        <img
          src={product.image}
          alt={product.title}
          className="h-64 object-contain hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow justify-between">
        <h3 className="text-lg font-semibold text-gray-800 text-center mb-2 line-clamp-2">
          {product.title}
        </h3>

        <p className="text-gray-600 text-center text-lg mb-4">
          ${product.price}
        </p>

        <button className="bg-black text-white py-3 rounded-md hover:bg-gray-800 transition">
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
