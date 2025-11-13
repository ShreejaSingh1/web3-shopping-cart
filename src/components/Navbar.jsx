import React from "react";

const Navbar = ({ searchTerm, setSearchTerm }) => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-semibold text-gray-800">
          🛍️ Web3 Shopping Cart
        </h1>

        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-black transition"
        />
      </div>
    </nav>
  );
};

export default Navbar;
